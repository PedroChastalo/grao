import { View } from 'react-native';

import { AppText, Screen } from '@/components/ui';

export function DiscoverScreen() {
  return (
    <Screen>
      <View style={{ gap: 8 }}>
        <AppText variant="heading" weight="bold">
          Descobrir
        </AppText>
        <AppText variant="body" muted>
          Esta aba vai consumir uma API externa de cafés (React Query + axios), com
          estados de carregamento e erro.
        </AppText>
      </View>
    </Screen>
  );
}
