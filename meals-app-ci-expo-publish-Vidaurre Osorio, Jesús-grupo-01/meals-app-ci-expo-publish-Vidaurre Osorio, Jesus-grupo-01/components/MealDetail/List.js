import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';

function List({ data, type = 'ingredients' }) {
  const isSteps = type === 'steps';

  return data.map((dataPoint, index) => (
    <View key={dataPoint} style={styles.listItem}>
      <View
        style={[
          styles.bulletContainer,
          isSteps ? styles.stepBullet : styles.ingredientBullet,
        ]}
      >
        {isSteps ? (
          <Text style={styles.bulletNumber}>{index + 1}</Text>
        ) : (
          <Ionicons name="checkmark" size={14} color={Colors.white} />
        )}
      </View>
      <Text style={styles.itemText}>{dataPoint}</Text>
    </View>
  ));
}

export default List;

const styles = StyleSheet.create({
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginVertical: 6,
    marginHorizontal: 4,
    shadowColor: Colors.shadowBlack,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  bulletContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  ingredientBullet: {
    backgroundColor: Colors.primaryLight,
  },
  stepBullet: {
    backgroundColor: Colors.primaryMedium,
  },
  bulletNumber: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  itemText: {
    flex: 1,
    color: Colors.textVeryDark,
    fontSize: 15,
    lineHeight: 22,
  },
});
