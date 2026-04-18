import { useEffect, useMemo } from 'react';
import { useCart } from '../../hooks/useCart';
import './ConfirmationScreen.css';

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  tx: `${(Math.random() - 0.5) * 200}px`,
  ty: `${-(Math.random() * 180 + 40)}px`,
  color: ['#a855f7', '#38bdf8', '#f59e0b', '#10b981'][i % 4],
  delay: `${Math.random() * 400}ms`,
  size: `${Math.random() * 8 + 4}px`,
}));

export function ConfirmationScreen({ onContinue }) {
  const { dispatch } = useCart();

  const orderNum = useMemo(
    () => 'LUM-' + Math.random().toString(16).slice(2, 10).toUpperCase(),
    []
  );

  useEffect(() => {
    dispatch({ type: 'CART_CLEAR' });
  }, []);

  return (
    <div className="confirm">
      <div className="confirm__particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="confirm__particle"
            style={{ '--tx': p.tx, '--ty': p.ty, '--color': p.color, '--delay': p.delay, '--size': p.size }}
          />
        ))}
      </div>

      <div className="confirm__icon-wrap">
        <svg className="confirm__check" width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <circle cx="28" cy="28" r="26" stroke="url(#cg)" strokeWidth="2.5" opacity="0.3"/>
          <polyline
            className="confirm__check-line"
            points="18,28 25,35 38,20"
            fill="none"
            stroke="url(#cg)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="cg" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#a855f7"/>
              <stop offset="1" stopColor="#38bdf8"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="confirm__content">
        <h1 className="confirm__title">Order Confirmed!</h1>
        <p className="confirm__subtitle">Your gear is on its way. We'll email you tracking details.</p>
        <p className="confirm__order-num">
          <span className="confirm__order-label">Order</span>
          <span className="confirm__order-val">{orderNum}</span>
        </p>
      </div>

      <div className="confirm__cards">
        {[
          { icon: '📦', label: 'Estimated Delivery', value: '3–5 Business Days' },
          { icon: '📧', label: 'Confirmation', value: 'Email sent to you' },
          { icon: '🔒', label: 'Payment', value: 'Securely processed' },
        ].map((card, i) => (
          <div key={card.label} className="confirm__card" style={{ '--delay': `${400 + i * 120}ms` }}>
            <span className="confirm__card-icon" aria-hidden="true">{card.icon}</span>
            <span className="confirm__card-label">{card.label}</span>
            <span className="confirm__card-value">{card.value}</span>
          </div>
        ))}
      </div>

      <button className="confirm__continue-btn" onClick={onContinue}>
        Continue Shopping
      </button>
    </div>
  );
}
