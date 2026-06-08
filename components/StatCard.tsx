import { View, StyleSheet, ViewStyle, Text } from 'react-native';
import ProgressBar from './ProgressBar';

export interface StatCardProps {
  title: string;
  value: string | number;
  icon?: string;
  subtitle?: string;
  progress?: number;
  color?: string;
  style?: ViewStyle;
}

export default function StatCard({ title, value, icon, subtitle, progress, color = '#00ff88', style }: StatCardProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.value}>{value}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {progress !== undefined && progress > 0 && (
        <View style={styles.progressContainer}>
          <ProgressBar progress={progress} color={color} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    fontSize: 24,
    marginRight: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999999',
  },
  content: {
    alignItems: 'center',
    marginBottom: 16,
  },
  value: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 12,
    color: '#666666',
  },
  progressContainer: {
    marginTop: 8,
  },
});
