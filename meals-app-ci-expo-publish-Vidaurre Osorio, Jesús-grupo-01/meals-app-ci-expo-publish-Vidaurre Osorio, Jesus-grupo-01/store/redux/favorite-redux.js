import { configureStore, createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
  name: "favorites",
  initialState: {
    ids: [],
  },
  reducers: {
    addFavorite: (state, action) => {
      state.ids.push(action.payload.id);
    },
    removeFavorite: (state, action) => {
      state.ids = state.ids.filter((id) => id !== action.payload.id);
    },
    isFavorite: (state, action) => {
      console.log("state:", state);
      return state.ids.includes(action.payload.id);
    },
  },
});

export const store = configureStore({
  reducer: {
    favorites: favoriteSlice.reducer,
  },
});

export const { addFavorite, removeFavorite, isFavorite } =
  favoriteSlice.actions;