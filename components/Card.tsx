import { View, StyleSheet, ViewStyle, TouchableOpacity, Text } from 'react-native';
import Button from './Button';

export interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'outlined';
}

export default function Card({ children, style, variant = 'default' }: CardProps) {
  const baseStyle: ViewStyle = {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    borderWidth: variant === 'outlined' ? 2 : 0,
    borderColor: variant === 'outlined' ? '#00ff88' : 'transparent',
  };

  return <View style={[baseStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
  },
});
