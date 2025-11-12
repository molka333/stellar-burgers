import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
  createSelector
} from '@reduxjs/toolkit';
import { TOrder, TOrdersData } from '../../utils/types';
import {
  orderBurgerApi,
  getOrderByNumberApi,
  getOrdersApi,
  getFeedsApi
} from '../../utils/burger-api';

type TOrderState = {
  currentOrder: TOrder | null;
  orderNumber: number | null;

  userOrders: TOrder[];
  userOrdersLoading: boolean;
  userOrdersError: string | null;

  feedOrders: TOrder[];
  feedTotal: number;
  feedTotalToday: number;
  feedLoading: boolean;
  feedError: string | null;

  orderLoading: boolean;
  orderError: string | null;

  orderDetails: TOrder | null;
  orderDetailsLoading: boolean;
  orderDetailsError: string | null;
};

const initialState: TOrderState = {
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

export const createOrder = createAsyncThunk(
  'order/create',
  async (ingredientIds: string[], { rejectWithValue }) => {
    try {
      const response = await orderBurgerApi(ingredientIds);
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка создания заказа'
      );
    }
  }
);

export const fetchUserOrders = createAsyncThunk(
  'order/fetchUserOrders',
  async (_, { rejectWithValue }) => {
    try {
      const orders = await getOrdersApi();
      return orders;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка загрузки заказов'
      );
    }
  }
);

export const fetchFeedOrders = createAsyncThunk(
  'order/fetchFeedOrders',
  async (_, { rejectWithValue }) => {
    try {
      const feedData = await getFeedsApi();
      return feedData;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка загрузки ленты заказов'
      );
    }
  }
);

export const fetchOrderByNumber = createAsyncThunk(
  'order/fetchByNumber',
  async (orderNumber: number, { rejectWithValue }) => {
    try {
      const response = await getOrderByNumberApi(orderNumber);
      return response.orders[0];
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка загрузки заказа'
      );
    }
  }
);

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
      state.orderNumber = null;
      state.orderError = null;
    },

    clearOrderError: (state) => {
      state.orderError = null;
      state.userOrdersError = null;
      state.feedError = null;
      state.orderDetailsError = null;
    },

    clearOrderDetails: (state) => {
      state.orderDetails = null;
      state.orderDetailsError = null;
    },

    addOrderFromFeed: (state, action: PayloadAction<TOrder>) => {
      state.feedOrders.unshift(action.payload);
      state.feedTotal += 1;
      state.feedTotalToday += 1;
    },

    updateOrderStatus: (
      state,
      action: PayloadAction<{ orderId: string; status: string }>
    ) => {
      const { orderId, status } = action.payload;

      const userOrder = state.userOrders.find((order) => order._id === orderId);
      if (userOrder) {
        userOrder.status = status;
      }

      const feedOrder = state.feedOrders.find((order) => order._id === orderId);
      if (feedOrder) {
        feedOrder.status = status;
      }

      if (state.orderDetails?._id === orderId) {
        state.orderDetails.status = status;
      }
    }
  },
  selectors: {
    currentOrderSelector: (state) => state.currentOrder,
    orderNumberSelector: (state) => state.orderNumber,
    orderLoadingSelector: (state) => state.orderLoading,
    orderErrorSelector: (state) => state.orderError,

    userOrdersSelector: (state) => state.userOrders,
    userOrdersLoadingSelector: (state) => state.userOrdersLoading,
    userOrdersErrorSelector: (state) => state.userOrdersError,

    feedOrdersSelector: (state) => state.feedOrders,
    feedTotalSelector: (state) => state.feedTotal,
    feedTotalTodaySelector: (state) => state.feedTotalToday,
    feedLoadingSelector: (state) => state.feedLoading,
    feedErrorSelector: (state) => state.feedError,

    orderDetailsSelector: (state) => state.orderDetails,
    orderDetailsLoadingSelector: (state) => state.orderDetailsLoading,
    orderDetailsErrorSelector: (state) => state.orderDetailsError
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.orderLoading = true;
        state.orderError = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.orderLoading = false;
        state.currentOrder = action.payload.order;
        state.orderNumber = action.payload.order.number;
        state.orderError = null;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.orderLoading = false;
        state.orderError = action.payload as string;
      })

      .addCase(fetchUserOrders.pending, (state) => {
        state.userOrdersLoading = true;
        state.userOrdersError = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.userOrdersLoading = false;
        state.userOrders = action.payload;
        state.userOrdersError = null;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.userOrdersLoading = false;
        state.userOrdersError = action.payload as string;
      })

      .addCase(fetchFeedOrders.pending, (state) => {
        state.feedLoading = true;
        state.feedError = null;
      })
      .addCase(fetchFeedOrders.fulfilled, (state, action) => {
        state.feedLoading = false;
        state.feedOrders = action.payload.orders;
        state.feedTotal = action.payload.total;
        state.feedTotalToday = action.payload.totalToday;
        state.feedError = null;
      })
      .addCase(fetchFeedOrders.rejected, (state, action) => {
        state.feedLoading = false;
        state.feedError = action.payload as string;
      })

      .addCase(fetchOrderByNumber.pending, (state) => {
        state.orderDetailsLoading = true;
        state.orderDetailsError = null;
      })
      .addCase(fetchOrderByNumber.fulfilled, (state, action) => {
        state.orderDetailsLoading = false;
        state.orderDetails = action.payload;
        state.orderDetailsError = null;
      })
      .addCase(fetchOrderByNumber.rejected, (state, action) => {
        state.orderDetailsLoading = false;
        state.orderDetailsError = action.payload as string;
      });
  }
});

export const {
  clearCurrentOrder,
  clearOrderError,
  clearOrderDetails,
  addOrderFromFeed,
  updateOrderStatus
} = orderSlice.actions;

export const {
  currentOrderSelector,
  orderNumberSelector,
  orderLoadingSelector,
  orderErrorSelector,
  userOrdersSelector,
  userOrdersLoadingSelector,
  userOrdersErrorSelector,
  feedOrdersSelector,
  feedTotalSelector,
  feedTotalTodaySelector,
  feedLoadingSelector,
  feedErrorSelector,
  orderDetailsSelector,
  orderDetailsLoadingSelector,
  orderDetailsErrorSelector
} = orderSlice.selectors;

export const getOrderById = createSelector(
  feedOrdersSelector,
  (state, number: string) => number,
  (ingredients: TOrder[], number) =>
    ingredients.find((order) => order.number === number)
);

export default orderSlice.reducer;
