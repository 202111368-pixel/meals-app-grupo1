import { Pressable, View, Text, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/Colors';

const getGradientColors = (baseColor) => {
  return [baseColor, `${baseColor}dd`, `${baseColor}bb`];
};

function CategoryGridItem({ title, color, iconName, onPress }) {
  const gradientColors = getGradientColors(color);

  return (
    <View style={styles.gridItem} testID="category-grid-item">
      <Pressable
        android_ripple={{ color: Colors.whiteTransparent }}
        style={({ pressed }) => [
          styles.button,
          pressed ? styles.buttonPressed : null,
        ]}
        onPress={onPress}
        testID="category-pressable"
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          <View style={styles.innerContainer}>
            <Ionicons name={iconName} size={40} color={Colors.white} style={styles.icon} />
            <Text style={styles.title}>{title}</Text>
            <View style={styles.decorativeLine} testID="decorative-line" />
          </View>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

export default CategoryGridItem;

const styles = StyleSheet.create({
  gridItem: {
    flex: 1,
    margin: 16,
    height: 150,
    borderRadius: 16,
    elevation: 8,
    backgroundColor: Colors.white,
    shadowColor: Colors.shadowBlack,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
  },
  button: {
    flex: 1,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  gradient: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    marginBottom: 8,
    textShadowColor: Colors.shadowBlackOpacity,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    color: Colors.white,
    textAlign: 'center',
    textShadowColor: Colors.shadowBlackOpacity,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  decorativeLine: {
    width: 40,
    height: 3,
    backgroundColor: Colors.white,
    marginTop: 8,
    borderRadius: 2,
    opacity: 0.8,
  },
});
