import axios from "axios";
import {firebaseConfig} from "../config/firebase";

const API_BASE_URL = firebaseConfig.databaseURL;

export const addFavoriteMeal = async (meal) => {
  await axios.post(`${API_BASE_URL}/favorites.json`, meal);
};

export const updateFavoriteMeal = async (mealId, updatedMeal) => {
  await axios.put(`${API_BASE_URL}/favorites/${mealId}.json`, updatedMeal);
};

export const removeFavoriteMeal = async (mealId) => {
  await axios.delete(`${API_BASE_URL}/favorites/${mealId}.json`);
};

export const fetchFavoriteMeals = async () => {
  const response = await axios.get(`${API_BASE_URL}/favorites.json`);
  const mealsData = response.data;
  const favoriteMeals = [];

  for (const key in mealsData) {
    const meal = mealsData[key];
    favoriteMeals.push({
      id: key,
      ...meal,
    });
  }
  return favoriteMeals;
};

export const fetchMeals = async () => {
  const response = await axios.get(`${API_BASE_URL}/meals.json`);
  const mealsData = response.data;
  const allMeals = [];

  for (const key in mealsData) {
    const meal = mealsData[key];
    allMeals.push({
      id: key,
      ...meal,
    });
  }
  return allMeals;
};

export const fetchCategories = async () => {
  const response = await axios.get(`${API_BASE_URL}/categories.json`);
  const mealsData = response.data;
  const allMeals = [];

  for (const key in mealsData) {
    const meal = mealsData[key];
    allMeals.push({
      id: key,
      ...meal,
    });
  }
  return allMeals;
};

