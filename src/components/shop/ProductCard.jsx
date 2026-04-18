import { useState } from 'react';
import { useCart } from '../../hooks/useCart';
import { useUI } from '../../hooks/useUI';
import { formatCurrency } from '../../utils/formatCurrency';
import { QuickAddButton } from './QuickAddButton';
import './ProductCard.css';

const BADGE_COLORS = {
  'Best Seller': 'amber',
  'New': 'blue',
  'Sale': 'green',
};

export function ProductCard({ product, index }) {
  const { dispatch } = useCart();
  const { openModal } = useUI();
  const [isAdding, setIsAdding] = useState(false);

  function handleAdd() {
    dispatch({ type: 'CART_ADD', payload: product });
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 800);
  }

  return (
    <article
      className="product-card"
      style={{ '--index': index }}
      onClick={() => openModal(product.id)}
      role="button"
      tabIndex={0}
      aria-label={`View ${product.name} details`}
      onKeyDown={(e) => e.key === 'Enter' && openModal(product.id)}
    >
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
        {product.badge && (
          <span className={`product-card__badge product-card__badge--${BADGE_COLORS[product.badge] ?? 'purple'}`}>
            {product.badge}
          </span>
        )}
        <div className="product-card__quick-add">
          <QuickAddButton isAdding={isAdding} onClick={handleAdd} />
        </div>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.shortDesc}</p>
        <span className="product-card__price">{formatCurrency(product.price)}</span>
      </div>
    </article>
  );
}
