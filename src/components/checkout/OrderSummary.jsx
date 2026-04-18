import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import './OrderSummary.css';

export function OrderSummary() {
  const { items, subtotal } = useCart();

  return (
    <div className="order-summary">
      <h3 className="order-summary__title">Order Summary</h3>
      <div className="order-summary__items">
        {items.map((item) => (
          <div key={item.id} className="order-summary__item">
            <div className="order-summary__item-img-wrap">
              <img src={item.image} alt={item.name} />
              <span className="order-summary__qty-badge">{item.quantity}</span>
            </div>
            <div className="order-summary__item-info">
              <p className="order-summary__item-name">{item.name}</p>
              <p className="order-summary__item-cat">{item.category}</p>
            </div>
            <span className="order-summary__item-price">{formatCurrency(item.price * item.quantity)}</span>
          </div>
        ))}
      </div>
      <div className="order-summary__lines">
        <div className="order-summary__line">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="order-summary__line">
          <span>Shipping</span>
          <span className="order-summary__free">Free</span>
        </div>
        <div className="order-summary__line order-summary__line--total">
          <span>Total</span>
          <span className="order-summary__total">{formatCurrency(subtotal)}</span>
        </div>
      </div>
      <div className="order-summary__secure">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
        </svg>
        Secure Checkout — 256-bit SSL
      </div>
    </div>
  );
}
