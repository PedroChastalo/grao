import { Text, TextProps, TextStyle } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

type Variant = 'caption' | 'small' | 'body' | 'subtitle' | 'title' | 'heading' | 'display';
type Weight = 'regular' | 'medium' | 'bold';

type Props = TextProps & {
  variant?: Variant;
  weight?: Weight;
  color?: string;
  muted?: boolean;
  center?: boolean;
};

export function AppText({
  variant = 'body',
  weight = 'regular',
  color,
  muted,
  center,
  style,
  ...rest
}: Props) {
  const theme = useTheme();

  const textStyle: TextStyle = {
    fontSize: theme.fontSize[variant],
    fontWeight: theme.fontWeight[weight] as TextStyle['fontWeight'],
    color: color ?? (muted ? theme.colors.textMuted : theme.colors.text),
    textAlign: center ? 'center' : 'auto',
  };

  return <Text style={[textStyle, style]} {...rest} />;
}
