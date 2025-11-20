import { createOrder, orderSlice } from './order-slice';

const { reducer } = orderSlice;

const mockORder = {
  _id: '123',
  status: 'stat',
  name: 'ima',
  createdAt: '',
  updatedAt: '',
  number: 31,
  ingredients: []
};

const aa = {
  order: mockORder,
  success: true,
  name: 'aa'
};

describe('orderSlice', () => {
  const initialState = {
    currentOrder: null,
    orderNumber: null,

    userOrders: [],
    userOrdersLoading: false,
    userOrdersError: null,

    feedOrders: [],
    feedTotal: 0,
    feedTotalToday: 0,
    feedLoading: false,
    feedError: null,

    orderLoading: false,
    orderError: null,

    orderDetails: null,
    orderDetailsLoading: false,
    orderDetailsError: null
  };

  describe('createOrder', () => {
    it('утсановка orderLoading в true после pending', () => {
      const result = reducer(initialState, createOrder.pending('', [], ''));
      expect(result.orderLoading).toBe(true);
    });

    it('утсановка orderLoading в false после fulfilled', () => {
      const loadingState = { ...initialState, orderLoading: true };
      const result = reducer(loadingState, createOrder.fulfilled(aa, '', []));

      expect(result.currentOrder).toEqual(mockORder);
      expect(result.orderLoading).toBe(false);
    });

    it('записывет ошибку и устанавливает orderLoading в false после fulfilled', () => {
      const loadingState = { ...initialState, orderLoading: true };
      const result = reducer(
        loadingState,
        createOrder.rejected(new Error(), '', [], 'Ошибка')
      );

      expect(result.orderError).toBe('Ошибка');
      expect(result.orderLoading).toBe(false);
    });
  });
});
