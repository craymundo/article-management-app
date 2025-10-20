import { createSlice } from '@reduxjs/toolkit';

interface FavoritesState {
  favoriteArticleIds: string[];
}

const initialState: FavoritesState = {
  favoriteArticleIds: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      if (!state.favoriteArticleIds.includes(action.payload)) {
        state.favoriteArticleIds.push(action.payload);
      }
    },
    removeFromFavorites: (state, action) => {
      state.favoriteArticleIds = state.favoriteArticleIds.filter(
        id => id !== action.payload
      );
    },
    toggleFavorite: (state, action) => {
      const articleId = action.payload;
      const index = state.favoriteArticleIds.indexOf(articleId);
      if (index > -1) {
        state.favoriteArticleIds.splice(index, 1);
      } else {
        state.favoriteArticleIds.push(articleId);
      }
    },
    setFavorites: (state, action) => {
      state.favoriteArticleIds = action.payload;
    },
  },
});

export const { addToFavorites, removeFromFavorites, toggleFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
