import {
  View,
  Pressable,
  Text,
  Image,
  StyleSheet,
  Platform,
} from "react-native";

import MealDetails from "../MealDetail/MealDetails";
import Colors from "../../constants/Colors";

function MealItem({ meal, onPress }) {
  return (
    <View style={styles.mealItem} testID="meal-item-container">
      <Pressable
        android_ripple={{ color: Colors.gray }}
        style={({ pressed }) => (pressed ? styles.buttonPressed : null)}
        onPress={onPress}
        testID="meal-item-pressable"
      >
        <View style={styles.innerContainer} testID="meal-item-inner-container">
          <View>
            <Image source={{ uri: meal.imageUrl }} style={styles.image} testID="meal-item-image" />
            <Text style={styles.title}>{meal.title}</Text>
          </View>
          <MealDetails
            duration={meal.duration}
            affordability={meal.affordability}
            complexity={meal.complexity}
          />
        </View>
      </Pressable>
    </View>
  );
}

export default MealItem;

const styles = StyleSheet.create({
  mealItem: {
    margin: 16,
    borderRadius: 8,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
    backgroundColor: Colors.white,
    elevation: 4,
    shadowColor: Colors.black,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  buttonPressed: {
    opacity: 0.5,
  },
  innerContainer: {
    borderRadius: 8,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 200,
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 18,
    margin: 8,
    color: Colors.black
  },
});