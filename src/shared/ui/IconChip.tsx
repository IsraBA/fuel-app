import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, radius } from '@/shared/theme';

interface Props {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  tint?: string; // optional custom circle background
  fg?: string; // explicit icon color (use when the tint isn't theme-aware)
}

/** A circular chip with a centered icon (dark circle by default). */
export function IconChip({ name, size = 20, tint, fg }: Props) {
  const { colors } = useTheme();
  const dim = size * 2.2;
  const iconColor = fg ?? (tint ? colors.text : colors.iconChipFg);
  return (
    <View
      style={{
        width: dim,
        height: dim,
        borderRadius: radius.pill,
        backgroundColor: tint ?? colors.iconChip,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name={name} size={size} color={iconColor} />
    </View>
  );
}
