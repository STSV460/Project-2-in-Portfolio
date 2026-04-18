import { useCart } from '../../hooks/useCart';
import { useUI } from '../../hooks/useUI';
import { formatCurrency } from '../../utils/formatCurrency';
import './CartSummary.css';

export function CartSummary({ onCheckout }) {
  const { subtotal } = useCart();
  const { closeCart } = useUI();

  function handleCheckout() {
    closeCart();
    onCheckout();
  }

  return (
    <div className="cart-summary">
      <div className="cart-summary__lines">
        <div className="cart-summary__line">
          <span>Subtotal</span>
          <span className="cart-summary__val">{formatCurrency(subtotal)}</span>
        </div>
        <div className="cart-summary__line">
          <span>Shipping</span>
          <span className="cart-summary__free">Free</span>
        </div>
        <div className="cart-summary__line cart-summary__line--total">
          <span>Total</span>
          <span className="cart-summary__total-val">{formatCurrency(subtotal)}</span>
        </div>
      </div>
      <button className="cart-summary__checkout-btn" onClick={handleCheckout}>
        Proceed to Checkout
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
        </svg>
      </button>
    </div>
  );
}
