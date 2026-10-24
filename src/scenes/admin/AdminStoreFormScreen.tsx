import { Ionicons } from '@expo/vector-icons';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import { AppText, Button, FormField, Screen } from '@/components/ui';
import { createStore, getStoreById, updateStore } from '@/database/actions/stores';
import { useTheme } from '@/hooks/useTheme';

import type { RootStackParamList } from '@/app/navigation/types';

type FormRoute = RouteProp<RootStackParamList, 'AdminStoreForm'>;
type Nav = NativeStackNavigationProp<RootStackParamList, 'AdminStoreForm'>;

export function AdminStoreFormScreen() {
  const theme = useTheme();
  const route = useRoute<FormRoute>();
  const navigation = useNavigation<Nav>();
  const storeId = route.params?.storeId;

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [hours, setHours] = useState('');
  const [active, setActive] = useState(true);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: storeId ? 'Editar loja' : 'Nova loja' });
  }, [navigation, storeId]);

  useEffect(() => {
    if (!storeId) return;
    getStoreById(storeId).then((s) => {
      setName(s.name);
      setAddress(s.address ?? '');
      setPhone(s.phone ?? '');
      setHours(s.hours ?? '');
      setActive(s.active);
      if (s.latitude != null && s.longitude != null) {
        setCoords({ lat: s.latitude, lng: s.longitude });
      }
    });
  }, [storeId]);

  async function captureLocation() {
    try {
      setLocating(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Não foi possível acessar a localização.');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    } finally {
      setLocating(false);
    }
  }

  async function handleSave() {
    if (!name.trim()) return Alert.alert('Atenção', 'Informe o nome da loja.');

    const input = {
      name: name.trim(),
      address: address.trim() || undefined,
      phone: phone.trim() || undefined,
      hours: hours.trim() || undefined,
      latitude: coords?.lat,
      longitude: coords?.lng,
      active,
    };

    try {
      setSaving(true);
      if (storeId) await updateStore(storeId, input);
      else await createStore(input);
      navigation.goBack();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen padded={false} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <FormField label="Nome" value={name} onChangeText={setName} placeholder="Ex: Grão Centro" />
        <FormField
          label="Endereço"
          value={address}
          onChangeText={setAddress}
          placeholder="Rua, número, bairro"
        />
        <FormField
          label="Telefone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="(00) 00000-0000"
        />
        <FormField
          label="Horário"
          value={hours}
          onChangeText={setHours}
          placeholder="Seg a Sáb, 8h às 20h"
        />

        <AppText variant="small" weight="medium" muted style={{ marginBottom: 8 }}>
          Localização
        </AppText>
        <Pressable
          onPress={captureLocation}
          style={[
            styles.locBtn,
            { borderColor: theme.colors.primary, backgroundColor: theme.colors.primarySoft },
          ]}
        >
          <Ionicons name="location" size={18} color={theme.colors.primary} />
          <AppText weight="bold" color={theme.colors.primaryDark}>
            {locating ? 'Obtendo…' : 'Usar minha localização'}
          </AppText>
        </Pressable>
        {coords && (
          <AppText variant="caption" muted style={{ marginTop: 6 }}>
            {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
          </AppText>
        )}

        <View style={styles.switchRow}>
          <AppText weight="medium">Loja ativa</AppText>
          <Switch
            value={active}
            onValueChange={setActive}
            trackColor={{ true: theme.colors.primary }}
          />
        </View>

        <Button
          title={storeId ? 'Salvar alterações' : 'Cadastrar loja'}
          loading={saving}
          style={{ marginTop: 20 }}
          onPress={handleSave}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  locBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
});
