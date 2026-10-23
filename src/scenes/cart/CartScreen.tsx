import { View } from 'react-native';

import { AppText, Screen } from '@/components/ui';

export function CartScreen() {
  return (
    <Screen>
      <View style={{ gap: 8 }}>
        <AppText variant="heading" weight="bold">
          Carrinho
        </AppText>
        <AppText variant="body" muted>
          Itens, entrega/retirada e resumo do pedido entram na fase do checkout.
        </AppText>
      </View>
    </Screen>
  );
}
