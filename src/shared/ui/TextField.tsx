import { TextInput, View, type KeyboardTypeOptions } from 'react-native';
import { Txt } from './Txt';
import { useTheme, radius, spacing, fontSize } from '@/shared/theme';

interface Props {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

/** Themed labeled text input. */
export function TextField({ label, ...input }: Props) {
  const { colors } = useTheme();
  return (
    <View style={{ gap: spacing.xs, alignItems: 'flex-start' }}>
      {label ? (
        <Txt variant="caption" tone="muted">
          {label}
        </Txt>
      ) : null}
      <TextInput
        {...input}
        placeholderTextColor={colors.textFaint}
        style={{
          width: '100%',
          backgroundColor: colors.card,
          borderRadius: radius.md,
          padding: spacing.md,
          fontSize: fontSize.body,
          color: colors.text,
          borderWidth: 1,
          borderColor: colors.border,
        }}
      />
    </View>
  );
}
