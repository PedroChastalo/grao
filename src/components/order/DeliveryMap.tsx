import { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import MapView, { LatLng, Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';

import { AppText } from '@/components/ui';
import { useStores } from '@/hooks/stores';
import { useTheme } from '@/hooks/useTheme';

type Props = {
  progress: number;
  destinationAddress?: string;
  height?: number;
};

type RouteResponse = {
  code: string;
  routes?: Array<{
    distance: number;
    duration: number;
    geometry: { coordinates: Array<[number, number]> };
  }>;
};

const FALLBACK_STORE: LatLng = { latitude: -24.8616, longitude: -54.3311 };


const SANTA_HELENA_VIEWBOX = '-54.4553756,-24.6951647,-54.1453309,-25.0412734';

async function geocodeInSantaHelena(address: string): Promise<LatLng | null> {
  const url =
    'https://nominatim.openstreetmap.org/search' +
    `?format=json&limit=1&countrycodes=br&viewbox=${SANTA_HELENA_VIEWBOX}&bounded=1` +
    `&q=${encodeURIComponent(address)}`;
  const response = await fetch(url, {
    headers: { 'User-Agent': 'GraoApp/1.0 (TCC demo)' },
  });
  if (!response.ok) return null;
  const results = (await response.json()) as Array<{ lat: string; lon: string }>;
  if (!results[0]) return null;
  return { latitude: parseFloat(results[0].lat), longitude: parseFloat(results[0].lon) };
}

function jitterNear(point: LatLng): LatLng {
  const jitter = () => (Math.random() - 0.5) * 0.012;
  return { latitude: point.latitude + jitter(), longitude: point.longitude + jitter() };
}

function distanceBetween(a: LatLng, b: LatLng): number {
  const lat = (a.latitude + b.latitude) * 0.5 * (Math.PI / 180);
  const x = (b.longitude - a.longitude) * Math.cos(lat);
  const y = b.latitude - a.latitude;
  return Math.sqrt(x * x + y * y);
}

function pointAlongRoute(points: LatLng[], progress: number): LatLng {
  if (points.length < 2) return points[0] ?? FALLBACK_STORE;

  const segments = points.slice(1).map((point, index) => distanceBetween(points[index], point));
  const total = segments.reduce((sum, length) => sum + length, 0);
  let remaining = total * Math.min(1, Math.max(0, progress));

  for (let index = 0; index < segments.length; index += 1) {
    if (remaining <= segments[index]) {
      const start = points[index];
      const end = points[index + 1];
      const ratio = segments[index] === 0 ? 0 : remaining / segments[index];
      return {
        latitude: start.latitude + (end.latitude - start.latitude) * ratio,
        longitude: start.longitude + (end.longitude - start.longitude) * ratio,
      };
    }
    remaining -= segments[index];
  }

  return points[points.length - 1];
}

export function DeliveryMap({ progress, destinationAddress, height = 240 }: Props) {
  const theme = useTheme();
  const stores = useStores();
  const mapRef = useRef<MapView>(null);
  const [destination, setDestination] = useState<LatLng | null>(null);
  const [route, setRoute] = useState<LatLng[]>([]);
  const [routeInfo, setRouteInfo] = useState<{ distance: number; duration: number } | null>(null);
  const [message, setMessage] = useState('Localizando destino…');
  const [mapReady, setMapReady] = useState(false);

  const store = useMemo<LatLng | null>(() => {
    if (!destination) return null;
    const candidates = stores
      .filter(
        (item) => item.active && item.latitude != null && item.longitude != null,
      )
      .map((item) => ({ latitude: item.latitude!, longitude: item.longitude! }));

    if (candidates.length === 0) return FALLBACK_STORE;
    return candidates.reduce((nearest, candidate) =>
      distanceBetween(candidate, destination) < distanceBetween(nearest, destination)
        ? candidate
        : nearest,
    );
  }, [destination, stores]);

  useEffect(() => {
    let mounted = true;

    async function resolveDestination() {
      if (destinationAddress?.trim()) {
        try {
          const point = await geocodeInSantaHelena(destinationAddress);
          if (point && mounted) {
            setDestination(point);
            return;
          }
        } catch {
        }
      }

      if (mounted) {
        setDestination(jitterNear(FALLBACK_STORE));
      }
    }

    resolveDestination();
    return () => {
      mounted = false;
    };
  }, [destinationAddress]);

  useEffect(() => {
    if (!store || !destination) return;
    const controller = new AbortController();

    async function loadRoute() {
      setMessage('Calculando rota…');
      try {
        const coordinates = `${store!.longitude},${store!.latitude};${destination!.longitude},${destination!.latitude}`;
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error('Falha ao calcular rota');
        const result = (await response.json()) as RouteResponse;
        const firstRoute = result.routes?.[0];
        if (result.code !== 'Ok' || !firstRoute) throw new Error('Rota indisponível');

        setRoute(
          firstRoute.geometry.coordinates.map(([longitude, latitude]) => ({
            latitude,
            longitude,
          })),
        );
        setRouteInfo({ distance: firstRoute.distance, duration: firstRoute.duration });
        setMessage('');
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
        setRoute([store!, destination!]);
        setRouteInfo(null);
        setMessage('Rota viária indisponível; exibindo trajeto direto.');
      }
    }

    loadRoute();
    return () => controller.abort();
  }, [destination, store]);

  useEffect(() => {
    if (!mapReady || route.length < 2) return;
    mapRef.current?.fitToCoordinates(route, {
      edgePadding: { top: 55, right: 45, bottom: 55, left: 45 },
      animated: true,
    });
  }, [mapReady, route]);

  if (!destination || !store || route.length < 2) {
    return (
      <View style={[styles.placeholder, { height, backgroundColor: theme.colors.surfaceMuted }]}>
        <AppText muted center>
          {message}
        </AppText>
      </View>
    );
  }

  const courier = pointAlongRoute(route, progress);

  return (
    <View style={[styles.container, { height }]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        initialRegion={{
          latitude: (store.latitude + destination.latitude) / 2,
          longitude: (store.longitude + destination.longitude) / 2,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        userInterfaceStyle={theme.mode}
        onMapReady={() => setMapReady(true)}
      >
        <Marker coordinate={store} title="Unidade Grão" pinColor={theme.colors.primary} />
        <Marker coordinate={destination} title="Endereço de entrega" />
        <Marker coordinate={courier} title="Entregador">
          <View style={[styles.courier, { backgroundColor: theme.colors.primary }]}>
            <AppText color={theme.colors.onPrimary}>🛵</AppText>
          </View>
        </Marker>
        <Polyline coordinates={route} strokeColor={theme.colors.primary} strokeWidth={5} />
      </MapView>

      {routeInfo && (
        <View style={[styles.routeInfo, { backgroundColor: theme.colors.surface }]}>
          <AppText variant="caption" weight="bold">
            {(routeInfo.distance / 1000).toFixed(1)} km · {Math.max(1, Math.round(routeInfo.duration / 60))} min
          </AppText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', borderRadius: 20, overflow: 'hidden' },
  map: { width: '100%', height: '100%' },
  placeholder: {
    width: '100%',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  courier: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeInfo: {
    position: 'absolute',
    top: 12,
    left: 12,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },
});
