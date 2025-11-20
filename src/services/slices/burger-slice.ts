import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TIngredient, TConstructorIngredient } from '../../utils/types';

type TBurgerState = {
  bun: TIngredient | null;
  ingredients: TConstructorIngredient[];
  nextId: number;
};

const initialState: TBurgerState = {
  bun: null,
  ingredients: [],
  nextId: 0
};

export const burgerSlice = createSlice({
  name: 'burger',
  initialState,
  reducers: {
    setBun: (state, action: PayloadAction<TIngredient>) => {
      state.bun = action.payload;
    },

    addIngredient: (state, action: PayloadAction<TIngredient>) => {
      const constructorIngredient: TConstructorIngredient = {
        ...action.payload,
        id: '' + state.nextId
      };
      state.ingredients.push(constructorIngredient);
      state.nextId++;
    },

    removeIngredient: (state, action: PayloadAction<string>) => {
      state.ingredients = state.ingredients.filter(
        (ingredient) => ingredient.id !== action.payload
      );
    },

    moveIngredient: (
      state,
      action: PayloadAction<{ from: number; to: number }>
    ) => {
      const { from, to } = action.payload;
      const [movedItem] = state.ingredients.splice(from, 1);
      state.ingredients.splice(to, 0, movedItem);
    },

    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    }
  },
  selectors: {
    burgerConstructorSelector: (state) => state,

    bunSelector: (state) => state.bun,
    ingredientsSelector: (state) => state.ingredients,

    totalSelector: (state) => {
      const bunPrice = state.bun ? state.bun.price * 2 : 0;
      const ingredientsPrice = state.ingredients.reduce(
        (total, ing) => total + ing.price,
        0
      );
      return bunPrice + ingredientsPrice;
    }
  }
});

export const {
  setBun,
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor
} = burgerSlice.actions;

export const {
  burgerConstructorSelector,
  bunSelector,
  ingredientsSelector,
  totalSelector
} = burgerSlice.selectors;
