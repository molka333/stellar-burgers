import { getUser, authSlice } from './auth-slice';

const { reducer } = authSlice;

const mockUser = {
  email: 'bob@gmail.con',
  name: 'bob'
};

describe('ingredientsSlice', () => {
  const initialState = {
    user: null,
    isAuth: false,
    loading: false,
    error: null,
    isTokenUpdated: false
  };

  describe('fetchIngredients', () => {
    it('установка loading в true после pending', () => {
      const result = reducer(initialState, getUser.pending(''));
      expect(result.loading).toBe(true);
    });

    it('записывает данные и устанавливает loading в false после fulfilled', () => {
      const loadingState = { ...initialState, loading: true };
      const result = reducer(loadingState, getUser.fulfilled(mockUser, ''));

      expect(result.user).toEqual(mockUser);
      expect(result.loading).toBe(false);
    });

    it('записывает ошибку и устанавливает loading в false после fulfilled', () => {
      const loadingState = { ...initialState, loading: true };
      const result = reducer(
        loadingState,
        getUser.rejected(new Error(), '', undefined, 'Ошибка')
      );

      expect(result.error).toBe('Ошибка');
      expect(result.loading).toBe(false);
    });
  });
});
