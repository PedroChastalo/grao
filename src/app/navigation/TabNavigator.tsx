import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/useTheme';
import { DiscoverScreen } from '@/scenes/discover/DiscoverScreen';
import { FavoritesScreen } from '@/scenes/favorites/FavoritesScreen';
import { HomeScreen } from '@/scenes/home/HomeScreen';
import { ProfileScreen } from '@/scenes/profile/ProfileScreen';

import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const ICONS: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
  Home: 'home',
  Discover: 'map',
  Favorites: 'heart',
  Profile: 'person',
};

export function TabNavigator() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopWidth: 0,
          height: 72,
          paddingBottom: 10,
          paddingTop: 10,
          shadowColor: '#313131',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.05,
          shadowRadius: 14,
          elevation: 8,
        },
        tabBarIcon: ({ color, focused }) => (
          <View style={styles.tabIcon}>
            <Ionicons name={ICONS[route.name]} size={23} color={color} />
            <View
              style={[
                styles.activeDot,
                { backgroundColor: focused ? theme.colors.primary : 'transparent' },
              ]}
            />
          </View>
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{ title: 'Lojas' }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'Favoritos' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Perfil' }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabIcon: { alignItems: 'center', justifyContent: 'center', gap: 5 },
  activeDot: { width: 5, height: 5, borderRadius: 999 },
});
