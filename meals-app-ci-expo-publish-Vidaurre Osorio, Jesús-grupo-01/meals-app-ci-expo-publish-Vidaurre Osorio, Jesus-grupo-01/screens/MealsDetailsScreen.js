import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Animated,
  Dimensions,
} from "react-native";
import React, { useLayoutEffect, useRef, useEffect } from "react";
import { MEALS } from "../data/dummy-data";
import MealDetails from "../components/MealDetail/MealDetails";
import IngredientsSection from "../components/MealDetail/IngredientsSection";
import StepsSection from "../components/MealDetail/StepsSection";
import IconButton from "../components/IconButton";
import Colors from "../constants/Colors";
import { useTheme } from "../store/context/theme-context";
//import { addFavoriteMeal, removeFavoriteMeal } from "../util/http";

// React Context API
import { FavoriteContext } from "../store/context/favorite-context";

// Redux Toolkit
//import { useDispatch, useSelector } from "react-redux";
//import {
//  addFavorite,
//  removeFavorite,
//} from "../store/redux/favorite-redux";

const { width } = Dimensions.get("window");

function MealsDetailsScreen({ route, navigation }) {
  const { theme } = useTheme();
  const mealId = route.params.mealId;
  const selectedMeal = MEALS.find((meal) => meal.id === mealId);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  // React Context API
  const favoriteCtx = React.useContext(FavoriteContext);
  const mealIsFavorite = favoriteCtx.isFavorite(mealId);

  // Redux Toolkit
  //const dispatch = useDispatch();
  //const favoritesIds = useSelector((state) => state.favorites.ids);
  //const mealIsFavorite = favoritesIds.includes(mealId);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  function changeFavoriteStatusHandler() {
    if (mealIsFavorite) {
      // React Context API
      favoriteCtx.removeFavorite(mealId);

      // Redux Toolkit
      //dispatch(removeFavorite({ id: mealId }));

      // Firebase removal
      //await removeFavoriteMeal(mealId);
    } else {
      // React Context API
      favoriteCtx.addFavorite(mealId);

      // Redux Toolkit
      //dispatch(addFavorite({ id: mealId }));

      // Firebase addition
      //await addFavoriteMeal(selectedMeal);
    }
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: selectedMeal ? selectedMeal.title : "Cargando...",
      headerRight: () => {
        return (
          <IconButton
            icon={mealIsFavorite ? "star" : "star-outline"}
            color="white"
            onPress={changeFavoriteStatusHandler}
          />
        );
      },
    });
  }, [navigation, selectedMeal, mealIsFavorite]);

  if (!selectedMeal) {
    return (
      <View style={[styles.fallbackContainer, { backgroundColor: theme.backgroundLight }]}>
        <Text style={[styles.fallbackText, { color: theme.textGray }]}>
          Detalles de la comida no encontrados.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.rootContainer, { backgroundColor: theme.backgroundLight }]}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View
        style={{
          opacity: scaleAnim,
          transform: [{ scale: scaleAnim }],
        }}
      >
        <Image
          style={styles.image}
          source={{ uri: selectedMeal.imageUrl }}
          resizeMode="cover"
        />
        <View style={styles.imageOverlay} />
      </Animated.View>

      <Animated.View
        style={[
          styles.contentContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            backgroundColor: theme.backgroundLight,
          },
        ]}
      >
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: theme.textDark }]}>{selectedMeal.title}</Text>
        </View>

        <MealDetails
          duration={selectedMeal.duration}
          complexity={selectedMeal.complexity}
          affordability={selectedMeal.affordability}
        />

        <IngredientsSection ingredients={selectedMeal.ingredients} />

        <StepsSection steps={selectedMeal.steps} />

        <View style={styles.bottomSpacing} />
      </Animated.View>
    </ScrollView>
  );
}

export default MealsDetailsScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
  },
  image: {
    width: width,
    height: 280,
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 60,
    backgroundColor: "transparent",
  },
  contentContainer: {
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 20,
  },
  titleContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  bottomSpacing: {
    height: 40,
  },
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
