import { Text, type TextProps } from 'react-native';
import { useTheme, fontSize } from '@/shared/theme';

type Variant = 'display' | 'heading' | 'title' | 'label' | 'body' | 'caption';
type Tone = 'default' | 'muted' | 'faint' | 'primary';

interface Props extends TextProps {
  variant?: Variant;
  tone?: Tone;
  bold?: boolean;
}

const SIZES: Record<Variant, number> = {
  display: fontSize.display,
  heading: fontSize.heading,
  title: fontSize.title,
  label: fontSize.label,
  body: fontSize.body,
  caption: fontSize.caption,
};

/** Themed text. The single way to render text — never use raw <Text>. */
export function Txt({ variant = 'body', tone = 'default', bold, style, ...rest }: Props) {
  const { colors } = useTheme();
  const toneColor = {
    default: colors.text,
    muted: colors.textMuted,
    faint: colors.textFaint,
    primary: colors.primary,
  }[tone];
  return (
    <Text
      {...rest}
      style={[{ fontSize: SIZES[variant], color: toneColor, fontWeight: bold ? '700' : '400' }, style]}
    />
  );
}
