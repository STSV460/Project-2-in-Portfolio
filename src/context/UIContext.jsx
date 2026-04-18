import { createContext, useState, useEffect } from 'react';

export const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [modalProductId, setModalProductId] = useState(null);

  useEffect(() => {
    const anyOpen = cartOpen || modalProductId !== null;
    document.body.classList.toggle('modal-open', anyOpen);
    return () => document.body.classList.remove('modal-open');
  }, [cartOpen, modalProductId]);

  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);
  const openModal = (id) => setModalProductId(id);
  const closeModal = () => setModalProductId(null);

  return (
    <UIContext.Provider value={{ cartOpen, modalProductId, openCart, closeCart, openModal, closeModal }}>
      {children}
    </UIContext.Provider>
  );
}
