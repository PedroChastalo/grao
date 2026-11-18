import { StatusBar } from 'expo-status-bar';
import type { StatusBarStyle } from 'expo-status-bar';
import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/useTheme';

type Props = {
  children: ReactNode;
  padded?: boolean;
  edges?: Edge[];
  backgroundColor?: string;
  statusBarStyle?: StatusBarStyle;
  style?: ViewStyle;
};

export function Screen({
  children,
  padded = true,
  edges = ['top', 'bottom'],
  backgroundColor,
  statusBarStyle,
  style,
}: Props) {
  const theme = useTheme();
  const bg = backgroundColor ?? theme.colors.background;

  return (
    <SafeAreaView edges={edges} style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar style={statusBarStyle ?? (theme.mode === 'dark' ? 'light' : 'dark')} />
      <View style={[styles.content, padded && { padding: theme.spacing.xl }, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1 },
});
