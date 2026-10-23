import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useTheme } from '@/hooks/useTheme';
import { LoginScreen } from '@/scenes/auth/LoginScreen';
import { CartScreen } from '@/scenes/cart/CartScreen';
import { OnboardingScreen } from '@/scenes/onboarding/OnboardingScreen';
import { OrderHistoryScreen } from '@/scenes/order/OrderHistoryScreen';
import { OrderTrackingScreen } from '@/scenes/order/OrderTrackingScreen';
import { ProductDetailScreen } from '@/scenes/product/ProductDetailScreen';
import { QRScannerScreen } from '@/scenes/scanner/QRScannerScreen';

import { TabNavigator } from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const theme = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.background },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontFamily: theme.fontFamily.bold },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Main"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Detalhe' }}
      />
      <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Carrinho' }} />
      <Stack.Screen
        name="OrderTracking"
        component={OrderTrackingScreen}
        options={{ title: 'Acompanhar pedido', headerBackVisible: false }}
      />
      <Stack.Screen
        name="OrderHistory"
        component={OrderHistoryScreen}
        options={{ title: 'Meus pedidos' }}
      />
      <Stack.Screen
        name="QRScanner"
        component={QRScannerScreen}
        options={{ title: 'Escanear mesa' }}
      />
    </Stack.Navigator>
  );
}
