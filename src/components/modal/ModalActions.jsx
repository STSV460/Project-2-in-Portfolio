import { useState } from 'react';
import { useCart } from '../../hooks/useCart';
import { useUI } from '../../hooks/useUI';
import { formatCurrency } from '../../utils/formatCurrency';
import './ModalActions.css';

export function ModalActions({ product }) {
  const [qty, setQty] = useState(1);
  const { dispatch } = useCart();
  const { closeModal } = useUI();

  function handleAdd() {
    for (let i = 0; i < qty; i++) {
      dispatch({ type: 'CART_ADD', payload: product });
    }
    setTimeout(closeModal, 350);
  }

  return (
    <div className="modal-actions">
      <div className="modal-actions__row">
        <div className="modal-actions__qty">
          <button
            className="modal-actions__qty-btn"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >−</button>
          <span className="modal-actions__qty-val">{qty}</span>
          <button
            className="modal-actions__qty-btn"
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            aria-label="Increase quantity"
          >+</button>
        </div>
        <span className="modal-actions__total">{formatCurrency(product.price * qty)}</span>
      </div>
      <button className="modal-actions__add-btn" onClick={handleAdd}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        Add {qty > 1 ? `${qty} ` : ''}to Cart
      </button>
    </div>
  );
}
