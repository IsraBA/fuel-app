import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Txt } from '@/shared/ui';
import { useTheme, spacing } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';

/** Title + a back button; the arrow direction follows the language. */
export function CaptureHeader({ title, onBack }: { title: string; onBack: () => void }) {
  const { colors } = useTheme();
  const { isRTL } = useI18n();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
      <Pressable onPress={onBack} hitSlop={10}>
        <Ionicons name={isRTL ? 'arrow-forward' : 'arrow-back'} size={26} color={colors.text} />
      </Pressable>
      <Txt variant="title" bold>
        {title}
      </Txt>
    </View>
  );
}
