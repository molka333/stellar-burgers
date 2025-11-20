import { burgerSlice } from './burger-slice';

const { reducer, actions } = burgerSlice;
const {
  addIngredient,
  removeIngredient,
  moveIngredient,
  setBun,
  clearConstructor
} = actions;

const mockBun = {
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
};

const mockMain = {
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
};

describe('burgerSlice', () => {
  const initialState = { bun: null, ingredients: [], nextId: 0 };

  describe('addIngredient', () => {
    it('добавляет ингредиент с уникальным id', () => {
      const result = reducer(initialState, addIngredient(mockMain));

      expect(result.ingredients).toHaveLength(1);
      expect(result.ingredients[0]).toEqual({
        ...mockMain,
        id: '0'
      });
      expect(result.nextId).toBe(1);
    });

    it('увеличивает nextId после каждого добавления', () => {
      let state = reducer(initialState, addIngredient(mockMain));
      state = reducer(state, addIngredient(mockMain));

      expect(state.ingredients[0].id).toBe('0');
      expect(state.ingredients[1].id).toBe('1');
      expect(state.nextId).toBe(2);
    });
  });

  describe('removeIngredient', () => {
    it('удаляет ингредиент по id', () => {
      let state = reducer(initialState, addIngredient(mockMain));
      const ingredientId = state.ingredients[0].id;

      state = reducer(state, removeIngredient(ingredientId));

      expect(state.ingredients).toHaveLength(0);
    });

    it('не изменяет state при удалении несуществующего id', () => {
      const stateWithIngredient = reducer(
        initialState,
        addIngredient(mockMain)
      );
      const originalState = { ...stateWithIngredient };

      const result = reducer(
        stateWithIngredient,
        removeIngredient('non-existent-id')
      );

      expect(result).toEqual(originalState);
    });
  });

  describe('moveIngredient', () => {
    it('корректно меняет порядок ингредиентов', () => {
      let state = reducer(
        initialState,
        addIngredient({ ...mockMain, name: 'First' })
      );
      state = reducer(state, addIngredient({ ...mockMain, name: 'Second' }));
      state = reducer(state, addIngredient({ ...mockMain, name: 'Third' }));

      const [first, second, third] = state.ingredients;

      const result = reducer(state, moveIngredient({ from: 0, to: 2 }));

      expect(result.ingredients).toEqual([second, third, first]);
    });

    it('корректно работает при перемещении на ту же позицию', () => {
      let state = reducer(initialState, addIngredient(mockMain));
      state = reducer(state, addIngredient(mockMain));

      const originalOrder = [...state.ingredients];
      const result = reducer(state, moveIngredient({ from: 0, to: 0 }));

      expect(result.ingredients).toEqual(originalOrder);
    });
  });

  describe('setBun', () => {
    it('устанавливает новую булку', () => {
      const result = reducer(initialState, setBun(mockBun));

      expect(result.bun).toEqual(mockBun);
    });
  });

  describe('clearConstructor', () => {
    it('полностью очищает конструктор', () => {
      let state = reducer(initialState, setBun(mockBun));
      state = reducer(state, addIngredient(mockMain));

      const result = reducer(state, clearConstructor());

      expect(result.bun).toBeNull();
      expect(result.ingredients).toHaveLength(0);

      expect(result.nextId).toBe(1);
    });
  });
});
