import { Image, ImageSourcePropType, StyleSheet, View, ViewStyle } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

type Props = {
  height?: number;
  rounded?: number;
  kind?: string;
  style?: ViewStyle;
};

const COFFEE_IMAGES: Record<'hot' | 'ice' | 'both', ImageSourcePropType> = {
  hot: require('../../../assets/products/coffee-latte.jpg'),
  ice: require('../../../assets/products/coffee-iced.jpg'),
  both: require('../../../assets/products/coffee-latte.jpg'),
};

export function ProductThumb({
  height = 120,
  rounded = 16,
  kind = 'hot',
  style,
}: Props) {
  const theme = useTheme();
  const image = kind === 'ice' ? COFFEE_IMAGES.ice : COFFEE_IMAGES.hot;
  return (
    <View
      style={[
        styles.box,
        {
          height,
          borderRadius: rounded,
          backgroundColor: theme.colors.surfaceMuted,
        },
        style,
      ]}
    >
      <Image source={image} style={styles.image} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: '100%', overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
});
