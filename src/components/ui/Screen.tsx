import { StatusBar } from 'expo-status-bar';
import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/useTheme';

type Props = {
  children: ReactNode;
  padded?: boolean;
  edges?: Edge[];
  backgroundColor?: string;
  style?: ViewStyle;
};

// Container padrao das telas: aplica safe area, cor de fundo do tema e padding opcional.
export function Screen({
  children,
  padded = true,
  edges = ['top', 'bottom'],
  backgroundColor,
  style,
}: Props) {
  const theme = useTheme();
  const bg = backgroundColor ?? theme.colors.background;

  return (
    <SafeAreaView edges={edges} style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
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
