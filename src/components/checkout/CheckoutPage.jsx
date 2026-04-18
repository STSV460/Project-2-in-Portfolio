import { CheckoutForm } from './CheckoutForm';
import { OrderSummary } from './OrderSummary';
import './CheckoutPage.css';

export function CheckoutPage({ onBack, onConfirm }) {
  return (
    <div className="checkout-page">
      <div className="checkout-page__header container">
        <button className="checkout-page__back" onClick={onBack} aria-label="Back to shop">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          Back to Shop
        </button>
        <div className="checkout-page__breadcrumb">
          <span className="checkout-page__crumb checkout-page__crumb--done">Cart</span>
          <span className="checkout-page__crumb-sep">›</span>
          <span className="checkout-page__crumb checkout-page__crumb--active">Checkout</span>
          <span className="checkout-page__crumb-sep">›</span>
          <span className="checkout-page__crumb">Confirmation</span>
        </div>
      </div>

      <div className="checkout-page__body container">
        <div className="checkout-page__main">
          <h1 className="checkout-page__title">Checkout</h1>
          <CheckoutForm onConfirm={onConfirm} />
        </div>
        <div className="checkout-page__sidebar">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
