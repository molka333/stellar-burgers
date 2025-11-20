import { fetchIngredients, ingredientsSlice } from './ingredients-slice';

const { reducer } = ingredientsSlice;

const mockIngredients = [
  {
    _id: '643d69a5c3f7b9001cfa093c',
    name: 'Краторная булка N-200i',
    type: 'bun',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420,
    price: 1255,
    image: 'https://code.s3.yandex.net/react/code/bun-02.png',
    image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
    image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
    __v: 0
  },
  {
    _id: '643d69a5c3f7b9001cfa0941',
    name: 'Биокотлета из марсианской Магнолии',
    type: 'main',
    proteins: 420,
    fat: 142,
    carbohydrates: 242,
    calories: 4242,
    price: 424,
    image: 'https://code.s3.yandex.net/react/code/meat-01.png',
    image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
    image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
    __v: 0
  }
];

describe('ingredientsSlice', () => {
  const initialState = {
    items: [],
    loading: false,
    error: null
  };

  describe('fetchIngredients', () => {
    it('установка loading в true после pending', () => {
      const result = reducer(initialState, fetchIngredients.pending(''));
      expect(result.loading).toBe(true);
    });

    it('записывает данные и устанавливает loading в false после fulfilled', () => {
      const loadingState = { ...initialState, loading: true };
      const result = reducer(
        loadingState,
        fetchIngredients.fulfilled(mockIngredients, '')
      );

      expect(result.items).toEqual(mockIngredients);
      expect(result.loading).toBe(false);
    });

    it('записывает ошибку и устанавливает loading в false после fulfilled', () => {
      const loadingState = { ...initialState, loading: true };
      const result = reducer(
        loadingState,
        fetchIngredients.rejected(new Error(), '', undefined, 'Ошибка')
      );

      expect(result.error).toBe('Ошибка');
      expect(result.loading).toBe(false);
    });
  });
});
