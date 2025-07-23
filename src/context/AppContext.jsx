import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  cart: [],
  wishlist: [],
  orders: [],
  recentlyViewed: [],
  appliedCoupon: null,
  user: null,
  filters: {
    category: '',
    priceRange: [0, 500],
    rating: 0,
    search: '',
    sort: 'name_asc'
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOAD_STATE':
      return { ...state, ...action.payload };

    case 'ADD_TO_CART':
      const existingItem = state.cart.find(
        item => item.id === action.payload.id && 
                item.selectedSize === action.payload.selectedSize && 
                item.selectedColor === action.payload.selectedColor
      );
      
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id && 
            item.selectedSize === action.payload.selectedSize && 
            item.selectedColor === action.payload.selectedColor
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        };
      }
      
      return {
        ...state,
        cart: [...state.cart, action.payload]
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.cartId !== action.payload)
      };

    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.cartId === action.payload.cartId
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };

    case 'CLEAR_CART':
      return {
        ...state,
        cart: []
      };

    case 'ADD_TO_WISHLIST':
      if (state.wishlist.find(item => item.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        wishlist: [...state.wishlist, action.payload]
      };

    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.id !== action.payload)
      };

    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload]
      };

    case 'UPDATE_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };

    case 'RESET_FILTERS':
      return {
        ...state,
        filters: initialState.filters
      };

    case 'ADD_TO_RECENTLY_VIEWED':
      const existingIndex = state.recentlyViewed.findIndex(item => item.id === action.payload.id);
      let updatedRecentlyViewed;
      
      if (existingIndex !== -1) {
        // Move to front if already exists
        updatedRecentlyViewed = [
          action.payload,
          ...state.recentlyViewed.filter(item => item.id !== action.payload.id)
        ];
      } else {
        // Add to front, keep only last 10 items
        updatedRecentlyViewed = [action.payload, ...state.recentlyViewed].slice(0, 10);
      }
      
      return {
        ...state,
        recentlyViewed: updatedRecentlyViewed
      };

    case 'APPLY_COUPON':
      return {
        ...state,
        appliedCoupon: action.payload
      };

    case 'REMOVE_COUPON':
      return {
        ...state,
        appliedCoupon: null
      };

    case 'SET_USER':
      return {
        ...state,
        user: action.payload
      };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('ecommerce-state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsedState });
      } catch (error) {
        console.error('Error loading saved state:', error);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('ecommerce-state', JSON.stringify({
      cart: state.cart,
      wishlist: state.wishlist,
      orders: state.orders,
      recentlyViewed: state.recentlyViewed,
      appliedCoupon: state.appliedCoupon,
      user: state.user
    }));
  }, [state.cart, state.wishlist, state.orders, state.recentlyViewed, state.appliedCoupon, state.user]);

  const cartItemsCount = state.cart.reduce((total, item) => total + item.quantity, 0);
  
  const cartSubtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  
  const calculateDiscount = () => {
    if (!state.appliedCoupon) return 0;
    
    const coupon = state.appliedCoupon;
    if (cartSubtotal < coupon.minAmount) return 0;
    
    if (coupon.type === 'percentage') {
      return (cartSubtotal * coupon.discount) / 100;
    } else if (coupon.type === 'fixed') {
      return coupon.discount;
    }
    return 0;
  };
  
  const discount = calculateDiscount();
  const cartTotal = cartSubtotal - discount;

  return (
    <AppContext.Provider value={{
      state,
      dispatch,
      cartItemsCount,
      cartTotal,
      cartSubtotal,
      discount
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}