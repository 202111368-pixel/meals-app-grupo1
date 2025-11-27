import { useContext } from "react";
import { MEALS } from "../data/dummy-data";
import MealsList from "../components/MealsList/MealsList";
import { StyleSheet, View, Text } from "react-native";
import MealItem from "../components/MealsList/MealItem";
import { useTheme } from "../store/context/theme-context";

// React Context API
import { FavoriteContext } from "../store/context/favorite-context";

// Redux Toolkit
//import { useSelector } from "react-redux";

const FavoritesScreen = ({ navigation }) => {
  const { theme } = useTheme();

  // React Context API
  const favoriteCtx = useContext(FavoriteContext);
  const favoritesIds = favoriteCtx.ids;

  // Redux Toolkit
  //const favoritesIds = useSelector((state) => state.favorites.ids);

  const mealItemPressHandler = (mealId) => {
    navigation.navigate("MealsCategories", {
      screen: "MealDetail",
      params: {
        mealId: mealId,
        previousScreen: "Favorites",
      },
    });
  };

  let favoriteMeals = [];
  if (favoritesIds) {
    favoriteMeals = MEALS.filter((meal) => favoritesIds.includes(meal.id));
  }

  if (favoriteMeals.length === 0) {
    return (
      <View style={styles.fallbackContainer} testID="favorites-fallback-container">
        <Text style={[styles.fallbackText, { color: theme.textGray }]}>
          No tienes comidas favoritas aún. ¡Empieza a agregar algunas!
        </Text>
      </View>
    );
  }

  const renderMealItem = (itemData) => {
    return (
      <MealItem
        meal={itemData.item}
        onPress={() => mealItemPressHandler(itemData.item.id)}
      />
    );
  };

  return <MealsList items={favoriteMeals} renderItem={renderMealItem} />;
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  fallbackContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  fallbackText: {
    fontSize: 18,
    textAlign: "center",
  },
});
