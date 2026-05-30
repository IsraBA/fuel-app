import { View, Text, StyleSheet } from 'react-native';

/**
 * Temporary placeholder home screen so the project boots end-to-end.
 * Replaced by the real Home feature in the UI phase.
 */
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⛽ Fuel</Text>
      <Text style={styles.subtitle}>הבסיס מוכן. בונים מכאן.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontSize: 32, fontWeight: '700' },
  subtitle: { fontSize: 16, color: '#666' },
});
