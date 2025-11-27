import { createContext, useState } from "react";

export const FavoriteContext = createContext({
  ids: [],
  addFavorite: (id) => {},
  removeFavorite: (id) => {},
  isFavorite: (id) => {},
});

const FavoriteContextProvider = ({ children }) => {
  const [favoriteMealsIds, setFavoriteMealsIds] = useState([]);
  
  const addFavorite = (id) => {
    setFavoriteMealsIds((currentFavIds) => [...currentFavIds, id]);
    // logic to save to storage / sqlite / api rest
  }

  const removeFavorite = (id) => {
    setFavoriteMealsIds((currentFavIds) => currentFavIds.filter(mealId => mealId !== id));
  }

  const isFavorite = (id) => {
    return favoriteMealsIds.includes(id);
  }

  const value = {
    ids: favoriteMealsIds,
    addFavorite: addFavorite,
    removeFavorite: removeFavorite,
    isFavorite: isFavorite,
  };

  return (
    <FavoriteContext.Provider value={value}>
      {children}
    </FavoriteContext.Provider>
  )
}
export default FavoriteContextProvider;