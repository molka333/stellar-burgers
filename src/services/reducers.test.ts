import { rootReducer } from './store';
import { ingredientsSlice } from './slices/ingredients-slice';
import { burgerSlice } from './slices/burger-slice';
import { authSlice } from './slices/auth-slice';
import { orderSlice } from './slices/order-slice';

describe('rootReducer', () => {
  it('должен правильно инициализироваться с начальным состоянием всех слайсов', () => {
    const state = rootReducer(undefined, { type: 'unknown' });

    expect(state).toEqual({
      ingredients: ingredientsSlice.getInitialState(),
      burger: burgerSlice.getInitialState(),
      auth: authSlice.getInitialState(),
      order: orderSlice.getInitialState()
    });
  });
});
