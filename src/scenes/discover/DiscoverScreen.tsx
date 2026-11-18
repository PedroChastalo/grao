import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, View } from 'react-native';
import MapView, { LatLng, Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';

import { AppText, Screen } from '@/components/ui';
import type { Store } from '@/database';
import { useStores } from '@/hooks/stores';
import { useTheme } from '@/hooks/useTheme';

const SANTA_HELENA_REGION: Region = {
  latitude: -24.8616,
  longitude: -54.3311,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

type MappedStore = Store & { latitude: number; longitude: number };

export function DiscoverScreen() {
  const theme = useTheme();
  const stores = useStores();
  const mapRef = useRef<MapView>(null);
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [locationMessage, setLocationMessage] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const mappedStores = useMemo(
    () =>
      stores.filter(
        (store): store is MappedStore =>
          store.active && store.latitude != null && store.longitude != null,
      ),
    [stores],
  );

  useEffect(() => {
    let mounted = true;

    async function loadLocation() {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          if (mounted) setLocationMessage('Ative a localização para ver sua posição no mapa.');
          return;
        }
        const position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        if (!mounted) return;
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      } catch {
        if (mounted) setLocationMessage('Não foi possível obter sua localização agora.');
      }
    }

    loadLocation();
    return () => {
      mounted = false;
    };
  }, []);

  function focusLocation(point: LatLng, delta = 0.025) {
    mapRef.current?.animateToRegion(
      {
        ...point,
        latitudeDelta: delta,
        longitudeDelta: delta,
      },
      500,
    );
  }

  function focusAllStores() {
    if (mappedStores.length === 0) return;
    mapRef.current?.fitToCoordinates(
      mappedStores.map((store) => ({
        latitude: store.latitude,
        longitude: store.longitude,
      })),
      { edgePadding: { top: 70, right: 50, bottom: 70, left: 50 }, animated: true },
    );
  }

  useEffect(() => {
    if (mapReady) focusAllStores();
  }, [mapReady, mappedStores]);

  return (
    <Screen padded={false} edges={['top']}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <AppText variant="heading" weight="bold">
            Lojas próximas
          </AppText>
          <AppText variant="small" muted style={styles.subtitle}>
            Encontre uma unidade Grão no mapa.
          </AppText>
        </View>
        <Pressable
          accessibilityLabel="Mostrar todas as lojas"
          onPress={focusAllStores}
          style={[styles.headerButton, { backgroundColor: theme.colors.primarySoft }]}
        >
          <Ionicons name="map-outline" size={21} color={theme.colors.primaryDark} />
        </Pressable>
      </View>

      <View style={styles.mapArea}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          initialRegion={SANTA_HELENA_REGION}
          showsUserLocation={userLocation != null}
          showsMyLocationButton={false}
          userInterfaceStyle={theme.mode}
          toolbarEnabled={false}
          onMapReady={() => setMapReady(true)}
        >
          {mappedStores.map((store) => (
            <Marker
              key={store.id}
              coordinate={{ latitude: store.latitude, longitude: store.longitude }}
              title={store.name}
              description={store.address}
              pinColor={theme.colors.primary}
            />
          ))}
        </MapView>

        <Pressable
          accessibilityLabel="Centralizar na minha localização"
          onPress={() => userLocation && focusLocation(userLocation)}
          disabled={!userLocation}
          style={[
            styles.locationButton,
            {
              backgroundColor: theme.colors.surface,
              opacity: userLocation ? 1 : 0.55,
            },
          ]}
        >
          <Ionicons name="locate" size={22} color={theme.colors.primary} />
        </Pressable>

        {locationMessage && (
          <View style={[styles.message, { backgroundColor: theme.colors.surface }]}>
            <Ionicons name="information-circle" size={16} color={theme.colors.primary} />
            <AppText variant="caption" style={{ flex: 1 }}>
              {locationMessage}
            </AppText>
          </View>
        )}
      </View>

      <FlatList
        data={mappedStores}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.storeList}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              focusLocation({ latitude: item.latitude, longitude: item.longitude }, 0.018)
            }
            style={[
              styles.storeCard,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
            ]}
          >
            <View style={[styles.storeIcon, { backgroundColor: theme.colors.primarySoft }]}>
              <Ionicons name="cafe" size={20} color={theme.colors.primaryDark} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="small" weight="bold" numberOfLines={1}>
                {item.name}
              </AppText>
              <AppText variant="caption" muted numberOfLines={2} style={styles.address}>
                {item.address}
              </AppText>
              {!!item.hours && (
                <AppText variant="caption" color={theme.colors.primaryDark} numberOfLines={1}>
                  {item.hours}
                </AppText>
              )}
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <AppText muted>Nenhuma loja com coordenadas cadastradas.</AppText>
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  subtitle: { marginTop: 3 },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapArea: { flex: 1, minHeight: 320, marginHorizontal: 20, overflow: 'hidden', borderRadius: 22 },
  map: { width: '100%', height: '100%' },
  locationButton: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 4,
  },
  message: {
    position: 'absolute',
    top: 12,
    right: 12,
    left: 12,
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  storeList: { paddingHorizontal: 20, paddingVertical: 16, gap: 12 },
  storeCard: {
    width: 300,
    minHeight: 112,
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
  },
  storeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  address: { marginTop: 4, marginBottom: 5, lineHeight: 17 },
  empty: { width: 320, paddingVertical: 24 },
});
