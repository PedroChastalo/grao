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
          backgroundColor: active ? theme.colors.primary : theme.colors.surface,
          borderColor: active ? theme.colors.primary : theme.colors.border,
          borderRadius: theme.radius.md,
        },
      ]}
    >
      <AppText
        variant="small"
        weight={active ? 'bold' : 'medium'}
        color={active ? theme.colors.onPrimary : theme.colors.text}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    marginRight: 8,
  },
});
