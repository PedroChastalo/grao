import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useTheme } from '@/hooks/useTheme';
import { AdminCategoriesScreen } from '@/scenes/admin/AdminCategoriesScreen';
import { AdminCategoryFormScreen } from '@/scenes/admin/AdminCategoryFormScreen';
import { AdminHomeScreen } from '@/scenes/admin/AdminHomeScreen';
import { AdminProductFormScreen } from '@/scenes/admin/AdminProductFormScreen';
import { AdminProductsScreen } from '@/scenes/admin/AdminProductsScreen';
import { AdminStoreFormScreen } from '@/scenes/admin/AdminStoreFormScreen';
import { AdminStoresScreen } from '@/scenes/admin/AdminStoresScreen';
import { LoginScreen } from '@/scenes/auth/LoginScreen';
import { RegisterScreen } from '@/scenes/auth/RegisterScreen';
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
        name="Register"
        component={RegisterScreen}
        options={{ title: 'Criar conta' }}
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
      <Stack.Screen
        name="AdminHome"
        component={AdminHomeScreen}
        options={{ title: 'Administração' }}
      />
      <Stack.Screen
        name="AdminProducts"
        component={AdminProductsScreen}
        options={{ title: 'Produtos' }}
      />
      <Stack.Screen name="AdminProductForm" component={AdminProductFormScreen} />
      <Stack.Screen
        name="AdminCategories"
        component={AdminCategoriesScreen}
        options={{ title: 'Categorias' }}
      />
      <Stack.Screen name="AdminCategoryForm" component={AdminCategoryFormScreen} />
      <Stack.Screen
        name="AdminStores"
        component={AdminStoresScreen}
        options={{ title: 'Lojas' }}
      />
      <Stack.Screen name="AdminStoreForm" component={AdminStoreFormScreen} />
    </Stack.Navigator>
  );
}
