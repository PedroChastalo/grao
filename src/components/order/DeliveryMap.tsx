import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import MapView, { LatLng, Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';

import { AppText } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';

type Props = {
  // Progresso da entrega de 0 (loja) a 1 (destino).
  progress: number;
  height?: number;
};

// Interpola um ponto entre dois (loja -> destino) conforme o progresso.
function interpolate(a: LatLng, b: LatLng, t: number): LatLng {
  return {
    latitude: a.latitude + (b.latitude - a.latitude) * t,
    longitude: a.longitude + (b.longitude - a.longitude) * t,
  };
}

export function DeliveryMap({ progress, height = 240 }: Props) {
  const theme = useTheme();
  const [destination, setDestination] = useState<LatLng | null>(null);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        if (mounted) setDenied(true);
        return;
      }
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      if (mounted) {
        setDestination({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (!destination) {
    return (
      <View
        style={[
          styles.placeholder,
          { height, backgroundColor: theme.colors.surfaceMuted },
        ]}
      >
        <AppText muted>
          {denied ? 'Permissão de localização negada.' : 'Carregando mapa…'}
        </AppText>
      </View>
    );
  }

  // A loja fica a um pequeno deslocamento do destino (simulação).
  const store: LatLng = {
    latitude: destination.latitude + 0.008,
    longitude: destination.longitude + 0.006,
  };
  const courier = interpolate(store, destination, Math.min(1, Math.max(0, progress)));

  return (
    <MapView
      style={[styles.map, { height }]}
      provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
      initialRegion={{
        latitude: (store.latitude + destination.latitude) / 2,
        longitude: (store.longitude + destination.longitude) / 2,
        latitudeDelta: 0.03,
        longitudeDelta: 0.03,
      }}
    >
      <Marker coordinate={store} title="Grão Café" pinColor={theme.colors.primary} />
      <Marker coordinate={destination} title="Seu endereço" />
      <Marker coordinate={courier} title="Entregador">
        <View style={[styles.courier, { backgroundColor: theme.colors.primary }]}>
          <AppText color={theme.colors.onPrimary}>🛵</AppText>
        </View>
      </Marker>
      <Polyline
        coordinates={[store, destination]}
        strokeColor={theme.colors.primary}
        strokeWidth={4}
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { width: '100%', borderRadius: 20 },
  placeholder: {
    width: '100%',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courier: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
