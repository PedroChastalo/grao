import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { View } from 'react-native';

import { AppText, Screen } from '@/components/ui';

import type { RootStackParamList } from '@/app/navigation/types';

type DetailRoute = RouteProp<RootStackParamList, 'ProductDetail'>;

export function ProductDetailScreen() {
  const route = useRoute<DetailRoute>();

  return (
    <Screen>
      <View style={{ gap: 8 }}>
        <AppText variant="heading" weight="bold">
          Detalhe do produto
        </AppText>
        <AppText variant="body" muted>
          Produto #{route.params.productId}. Tamanho, descrição e "adicionar ao
          carrinho" entram na fase do catálogo.
        </AppText>
      </View>
    </Screen>
  );
}
