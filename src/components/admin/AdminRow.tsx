import { Ionicons } from '@expo/vector-icons';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';

type Props = {
  title: string;
  subtitle?: string;
  onEdit: () => void;
  onDelete: () => void;
};

export function AdminRow({ title, subtitle, onEdit, onDelete }: Props) {
  const theme = useTheme();

  function confirmDelete() {
    Alert.alert('Excluir', `Deseja excluir "${title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: onDelete },
    ]);
  }

  return (
    <View
      style={[
        styles.row,
        { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
      ]}
    >
      <Pressable style={styles.info} onPress={onEdit}>
        <AppText weight="bold" numberOfLines={1}>
          {title}
        </AppText>
        {!!subtitle && (
          <AppText variant="caption" muted numberOfLines={1}>
            {subtitle}
          </AppText>
        )}
      </Pressable>

      <Pressable onPress={onEdit} hitSlop={8} style={styles.action}>
        <Ionicons name="create-outline" size={20} color={theme.colors.text} />
      </Pressable>
      <Pressable onPress={confirmDelete} hitSlop={8} style={styles.action}>
        <Ionicons name="trash-outline" size={20} color={theme.colors.danger} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  info: { flex: 1 },
  action: { padding: 4 },
});
