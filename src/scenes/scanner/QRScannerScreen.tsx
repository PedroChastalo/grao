import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { AppText, Button } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { useCartStore } from '@/stores/cart.store';

import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'QRScanner'>;

export function QRScannerScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const setTable = useCartStore((s) => s.setTable);
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  function handleScan(result: BarcodeScanningResult) {
    if (scanned) return;
    setScanned(true);
    const label = result.data?.trim() || 'Mesa 5';
    setTable(label);
    Alert.alert(
      'Mesa identificada',
      `Você abriu o cardápio da ${label}. Seu pedido vai ser atribuído a essa mesa.`,
      [
        { text: 'Escanear de novo', onPress: () => setScanned(false) },
        {
          text: 'Fazer pedido',
          onPress: () => navigation.replace('Main', { screen: 'Home' }),
        },
      ],
    );
  }

  if (!permission) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <AppText muted>Verificando permissão da câmera…</AppText>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <AppText variant="subtitle" weight="bold" center>
          Precisamos da câmera
        </AppText>
        <AppText muted center style={{ marginVertical: 12 }}>
          Para ler o QR da mesa e abrir o cardápio, permita o acesso à câmera.
        </AppText>
        <Button title="Permitir câmera" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <CameraView
        style={styles.flex}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={scanned ? undefined : handleScan}
      />
      <View style={styles.overlay} pointerEvents="none">
        <View style={[styles.frame, { borderColor: theme.colors.onPrimary }]} />
        <AppText color="#FFFFFF" weight="bold" style={styles.hint}>
          Aponte para o QR da mesa
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    width: 240,
    height: 240,
    borderWidth: 3,
    borderRadius: 24,
  },
  hint: { marginTop: 24 },
});
