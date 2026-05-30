import { View, Text } from 'react-native';
import { useTheme, fontSize } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';
import { splitMoney } from '@/shared/utils/format';

interface Props {
  amount: number;
  size?: number;
}

/** Big bold amount with a faint cents portion and the currency symbol. */
export function Money({ amount, size = fontSize.heading }: Props) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const { whole, cents } = splitMoney(amount);
  const big = { fontSize: size, fontWeight: '700' as const, color: colors.text };
  const small = { fontSize: size * 0.6, fontWeight: '700' as const };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
      <Text style={[small, { color: colors.text }]}>{t('units.currency')}</Text>
      <Text style={big}>{whole}</Text>
      <Text style={[small, { color: colors.textFaint }]}>.{cents}</Text>
    </View>
  );
}
