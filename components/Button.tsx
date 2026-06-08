import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface ButtonProps {
  children: React.ReactNode;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

export default function Button({ children, onPress, variant = 'primary', style, textStyle, disabled }: ButtonProps) {
  const baseStyle: ViewStyle = {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
  };

  const variantStyles: Record<string, ViewStyle> = {
    primary: {
      backgroundColor: '#00ff88',
    },
    secondary: {
      backgroundColor: '#1a1a1a',
      borderWidth: 2,
      borderColor: '#00ff88',
    },
  };

  const textStyleBase: TextStyle = {
    fontSize: 16,
    fontWeight: '600',
  };

  const variantTextStyles: Record<string, TextStyle> = {
    primary: {
      color: '#0a0a0a',
    },
    secondary: {
      color: '#00ff88',
    },
  };

  return (
    <TouchableOpacity
      style={[baseStyle, variantStyles[variant], style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={disabled ? 1 : 0.7}
    >
      <Text style={[textStyleBase, variantTextStyles[variant], textStyle]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
