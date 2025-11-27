import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function IconButton({ icon, color, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      testID="icon-button"
    >
      <Ionicons name={icon} size={24} color={color} testID="icon-component" />
    </Pressable>
  );
}

export default IconButton;

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 30,
  },
});
