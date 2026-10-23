import { View } from 'react-native';

import { AppText, Screen } from '@/components/ui';

export function HomeScreen() {
  return (
    <Screen>
      <View style={{ gap: 8 }}>
        <AppText variant="small" muted>
          Boa tarde
        </AppText>
        <AppText variant="heading" weight="bold">
          Grão ☕
        </AppText>
        <AppText variant="body" muted>
          O catálogo de cafés entra aqui na próxima fase (lista do banco local).
        </AppText>
      </View>
    </Screen>
  );
}
