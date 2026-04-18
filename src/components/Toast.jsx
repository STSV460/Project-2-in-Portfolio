import { useState, useEffect, useRef } from 'react';
import { useCart } from '../hooks/useCart';
import './Toast.css';

export function Toast() {
  const { lastAdded } = useCart();
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!lastAdded) return;
    setVisible(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timerRef.current);
  }, [lastAdded]);

  if (!lastAdded) return null;

  return (
    <div className={`toast${visible ? ' toast--visible' : ''}`} role="status" aria-live="polite">
      <div className="toast__icon">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <p className="toast__msg">
        <strong>{lastAdded.name}</strong> added to cart
      </p>
    </div>
  );
}
