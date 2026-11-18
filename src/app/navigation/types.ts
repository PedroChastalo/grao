import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Home: undefined;
  Discover: undefined;
  Favorites: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
  ProductDetail: { productId: string };
  Cart: undefined;
  OrderTracking: { orderId: string };
  OrderHistory: undefined;
  QRScanner: undefined;
  AdminHome: undefined;
  AdminProducts: undefined;
  AdminProductForm: { productId?: string };
  AdminCategories: undefined;
  AdminCategoryForm: { categoryId?: string };
  AdminStores: undefined;
  AdminStoreForm: { storeId?: string };
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
