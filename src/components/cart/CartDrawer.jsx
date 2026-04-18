import { useEffect } from 'react';
import { useCart } from '../../hooks/useCart';
import { useUI } from '../../hooks/useUI';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';
import './CartDrawer.css';

export function CartDrawer({ onCheckout }) {
  const { items, itemCount } = useCart();
  const { cartOpen, closeCart } = useUI();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') closeCart(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [cartOpen, closeCart]);

  return (
    <>
      <div
        className={`cart-backdrop${cartOpen ? ' cart-backdrop--visible' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`cart-drawer${cartOpen ? ' cart-drawer--open' : ''}`}
        role="dialog"
        aria-label="Shopping cart"
        aria-modal="true"
      >
        <div className="cart-drawer__header">
          <div>
            <h2 className="cart-drawer__title">Your Cart</h2>
            {itemCount > 0 && (
              <span className="cart-drawer__count">{itemCount} item{itemCount !== 1 ? 's' : ''}</span>
            )}
          </div>
          <button className="cart-drawer__close" onClick={closeCart} aria-label="Close cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <p className="cart-drawer__empty-title">Your cart is empty</p>
              <p className="cart-drawer__empty-sub">Add something worth carrying.</p>
              <button className="cart-drawer__empty-btn" onClick={closeCart}>Continue Shopping</button>
            </div>
          ) : (
            items.map((item) => <CartItem key={item.id} item={item} />)
          )}
        </div>

        {items.length > 0 && <CartSummary onCheckout={onCheckout} />}
      </aside>
    </>
  );
}
