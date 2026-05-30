import { View, Text } from 'react-native';
import { useTheme, fontSize } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';
import { splitMoney } from '@/shared/utils/format';

interface Props {
  amount: number;
  size?: number;
  color?: string; // override for placement on colored backgrounds
  centsColor?: string;
}

/** Big bold amount with a faint cents portion and the currency symbol. */
export function Money({ amount, size = fontSize.heading, color, centsColor }: Props) {
  const { colors } = useTheme();
  const { t, isRTL } = useI18n();
  const { whole, cents } = splitMoney(amount);
  const main = color ?? colors.text;
  const big = { fontSize: size, fontWeight: '700' as const, color: main };
  const small = { fontSize: size * 0.6, fontWeight: '700' as const };
  // Digits always read LTR; the block hugs the logical start (right in RTL).
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        direction: 'ltr',
        justifyContent: isRTL ? 'flex-end' : 'flex-start',
      }}
    >
      <Text style={[small, { color: main }]}>{t('units.currency')}</Text>
      <Text style={big}>{whole}</Text>
      <Text style={[small, { color: centsColor ?? colors.textFaint }]}>.{cents}</Text>
    </View>
  );
}
