import { View, StyleSheet, ViewStyle } from 'react-native';

export interface ProgressBarProps {
  progress: number;
  style?: ViewStyle;
  color?: string;
  height?: number;
}

export default function ProgressBar({ progress, style, color = '#00ff88', height = 4 }: ProgressBarProps) {
  const safeProgress = Math.max(0, Math.min(100, progress));

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.progressFill, { width: `${safeProgress}%`, backgroundColor: color, height }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 4,
    backgroundColor: '#1a1a1a',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
});
