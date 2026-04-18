import { createContext, useReducer, useEffect } from 'react';
import { addItem, removeItem, updateQty } from '../utils/cartHelpers';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'CART_ADD':
      return { ...state, items: addItem(state.items, action.payload), lastAdded: action.payload };
    case 'CART_REMOVE':
      return { ...state, items: removeItem(state.items, action.payload) };
    case 'CART_UPDATE_QTY':
      return { ...state, items: updateQty(state.items, action.payload.id, action.payload.qty) };
    case 'CART_CLEAR':
      return { items: [], lastAdded: null };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [savedItems, setSavedItems] = useLocalStorage('luminary-cart', []);
  const [state, dispatch] = useReducer(cartReducer, { items: savedItems, lastAdded: null });

  useEffect(() => {
    setSavedItems(state.items);
  }, [state.items]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
