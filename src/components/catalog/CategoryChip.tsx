import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';

type Props = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export function CategoryChip({ label, active, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: active ? theme.colors.primary : 'transparent',
          borderColor: active ? theme.colors.primary : 'transparent',
          borderRadius: theme.radius.sm,
        },
      ]}
    >
      <AppText
        variant="caption"
        weight={active ? 'bold' : 'medium'}
        color={active ? theme.colors.onPrimary : theme.colors.text}
        numberOfLines={1}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    marginRight: 8,
  },
});
