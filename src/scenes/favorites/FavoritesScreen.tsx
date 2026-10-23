import { View } from 'react-native';

import { AppText, Screen } from '@/components/ui';

export function FavoritesScreen() {
  return (
    <Screen>
      <View style={{ gap: 8 }}>
        <AppText variant="heading" weight="bold">
          Favoritos
        </AppText>
        <AppText variant="body" muted>
          Seus cafés favoritos (salvos no banco local) aparecerão aqui.
        </AppText>
      </View>
    </Screen>
  );
}
