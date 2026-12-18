import { Pressable, StyleSheet, Text } from 'react-native';

type BotonPersonalizadoProps = {
  label: string;
  onPress: () => void;
  color?: string;
};

export function BotonPersonalizado({
  label,
  onPress,
  color = '#2a7a45',
}: BotonPersonalizadoProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: color },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 7,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  pressed: {
    opacity: 0.75,
  },
  label: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
});
