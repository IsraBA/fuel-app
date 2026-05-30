import { SegmentedControl } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import type { Metric } from '@/features/stats/calculations';

/** Switches the chart metric: efficiency / spending / price per liter. */
export function MetricToggle({
  value,
  onChange,
}: {
  value: Metric;
  onChange: (metric: Metric) => void;
}) {
  const { t } = useI18n();
  const options: { value: Metric; label: string }[] = [
    { value: 'efficiency', label: t('stats.efficiency') },
    { value: 'spending', label: t('stats.spending') },
    { value: 'pricePerLiter', label: t('stats.pricePerLiter') },
  ];
  return <SegmentedControl options={options} value={value} onChange={onChange} />;
}
