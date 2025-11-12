import {
  createSlice,
  PayloadAction,
  createAsyncThunk,
  createSelector
} from '@reduxjs/toolkit';

import { TIngredient } from '../../utils/types';
import { getIngredientsApi } from '../../utils/burger-api';

type TIngredientsState = {
  items: TIngredient[];
  loading: boolean;
  error: string | null;
};

const initialState: TIngredientsState = {
  items: [],
  loading: false,
  error: null
};

export const fetchIngredients = createAsyncThunk(
  'ingredients/fetchIngredients',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getIngredientsApi();
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка сервера'
      );
    }
  }
);

export const ingredientsSlice = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  selectors: {
    ingredientsSelector: (state) => state.items,
    ingredientsBunsSelector: (state) =>
      state.items?.filter((ingredient) => ingredient.type === 'bun') || [],
    ingredientsMainsSelector: (state) =>
      state.items?.filter((ingredient) => ingredient.type === 'main') || [],
    ingredientsSaucesSelector: (state) =>
      state.items?.filter((ingredient) => ingredient.type === 'sauce') || [],
    ingredientsLoadingSelector: (state) => state.loading,
    ingredientsErrorSelector: (state) => state.error
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { clearError } = ingredientsSlice.actions;
export const {
  ingredientsSelector,
  ingredientsBunsSelector,
  ingredientsMainsSelector,
  ingredientsSaucesSelector,
  ingredientsLoadingSelector,
  ingredientsErrorSelector
} = ingredientsSlice.selectors;

export const getIngredientById = createSelector(
  ingredientsSelector,
  (state, id: string) => id,
  (ingredients: TIngredient[], id) =>
    ingredients.find((ingredient) => ingredient._id === id)
);
