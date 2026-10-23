import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

type Props = {
  height?: number;
  rounded?: number;
  emoji?: string;
  fontSize?: number;
  style?: ViewStyle;
};

// Placeholder visual do café (sem usar fotos de terceiros — identidade autoral).
export function ProductThumb({
  height = 120,
  rounded = 16,
  emoji = '☕',
  fontSize = 44,
  style,
}: Props) {
  const theme = useTheme();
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
      <Text style={{ fontSize }}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: '100%', alignItems: 'center', justifyContent: 'center' },
});
