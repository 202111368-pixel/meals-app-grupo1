import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';

function Subtitle({ children }) {
  const getIcon = () => {
    if (children.toLowerCase().includes('ingrediente')) {
      return 'list-outline';
    } else if (children.toLowerCase().includes('paso')) {
      return 'book-outline';
    }
    return 'information-circle-outline';
  };

  return (
    <View style={styles.subtitleContainer} testID="subtitle-container">
      <View style={styles.iconContainer} testID="subtitle-icon-container">
        <Ionicons name={getIcon()} size={24} color={Colors.primaryMedium} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.subtitle}>{children}</Text>
        <View style={styles.underline} testID="subtitle-underline" />
      </View>
    </View>
  );
}

export default Subtitle;

const styles = StyleSheet.create({
  subtitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.backgroundGreenPale,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  subtitle: {
    color: Colors.primaryDark,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  underline: {
    marginTop: 6,
    height: 3,
    width: 40,
    backgroundColor: Colors.accentGreenUnderline,
    borderRadius: 2,
  },
});
