import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import './CartItem.css';

export function CartItem({ item }) {
  const { dispatch } = useCart();

  const dec = () => dispatch({ type: 'CART_UPDATE_QTY', payload: { id: item.id, qty: item.quantity - 1 } });
  const inc = () => dispatch({ type: 'CART_UPDATE_QTY', payload: { id: item.id, qty: item.quantity + 1 } });
  const remove = () => dispatch({ type: 'CART_REMOVE', payload: item.id });

  return (
    <div className="cart-item">
      <div className="cart-item__img-wrap">
        <img src={item.image} alt={item.name} className="cart-item__img" />
      </div>
      <div className="cart-item__details">
        <div className="cart-item__top">
          <div>
            <span className="cart-item__category">{item.category}</span>
            <p className="cart-item__name">{item.name}</p>
          </div>
          <button className="cart-item__remove" onClick={remove} aria-label={`Remove ${item.name}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="cart-item__bottom">
          <div className="cart-item__qty">
            <button className="cart-item__qty-btn" onClick={dec} aria-label="Decrease">−</button>
            <span className="cart-item__qty-val">{item.quantity}</span>
            <button className="cart-item__qty-btn" onClick={inc} aria-label="Increase">+</button>
          </div>
          <span className="cart-item__price">{formatCurrency(item.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  );
}
