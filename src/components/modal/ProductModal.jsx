import { useEffect, useRef } from 'react';
import { useUI } from '../../hooks/useUI';
import { products } from '../../data/products';
import { formatCurrency } from '../../utils/formatCurrency';
import { ModalImages } from './ModalImages';
import { ModalActions } from './ModalActions';
import './ProductModal.css';

export function ProductModal() {
  const { modalProductId, closeModal } = useUI();
  const product = products.find((p) => p.id === modalProductId);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!product) return;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [product, closeModal]);

  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={closeModal} aria-modal="true" role="dialog" aria-label={product.name}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={closeModal} ref={closeRef} aria-label="Close modal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="modal__layout">
          <ModalImages images={product.images} name={product.name} />

          <div className="modal__info">
            <span className="modal__category">{product.category}</span>
            <h2 className="modal__name">{product.name}</h2>
            <p className="modal__price">{formatCurrency(product.price)}</p>
            <p className="modal__description">{product.description}</p>

            <div className="modal__specs">
              {product.specs.map((spec) => (
                <div key={spec.label} className="modal__spec">
                  <span className="modal__spec-label">{spec.label}</span>
                  <span className="modal__spec-value">{spec.value}</span>
                </div>
              ))}
            </div>

            <ModalActions product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
