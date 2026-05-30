import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Txt } from './Txt';
import { Button } from './Button';
import { useTheme, spacing } from '@/shared/theme';

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Friendly empty placeholder with icon, copy, and an optional CTA. */
export function EmptyState({ icon, title, body, actionLabel, onAction }: Props) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxl }}>
      <Ionicons name={icon} size={52} color={colors.textFaint} />
      <Txt variant="title" bold>
        {title}
      </Txt>
      {body ? (
        <Txt tone="muted" style={{ textAlign: 'center' }}>
          {body}
        </Txt>
      ) : null}
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}
