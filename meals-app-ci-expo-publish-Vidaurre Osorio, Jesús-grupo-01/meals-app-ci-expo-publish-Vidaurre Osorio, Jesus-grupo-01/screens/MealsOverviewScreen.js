import { MEALS } from "../data/dummy-data";
import MealsList from "../components/MealsList/MealsList";
import { useNavigation } from "@react-navigation/native";
import MealItem from "../components/MealsList/MealItem";

const MealsOverviewScreen = ({ route }) => {
  const categoryId = route.params.categoryId;
  const displayedMeals = MEALS.filter(
    (mealItem) => mealItem.categoryIds.indexOf(categoryId) >= 0
  );

  const navigation = useNavigation();

  function mealItemPressHandler(mealId) {
    navigation.navigate("MealDetail", {
      mealId: mealId,
    });
  }

  function renderMealItem(itemData) {
    return (
      <MealItem
        meal={itemData.item}
        onPress={() => mealItemPressHandler(itemData.item.id)}
      />
    );
  }

  return <MealsList items={displayedMeals} renderItem={renderMealItem} />;
};

export default MealsOverviewScreen;

