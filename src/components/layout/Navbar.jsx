import { useEffect, useRef, useState } from 'react';
import { useCart } from '../../hooks/useCart';
import { useUI } from '../../hooks/useUI';
import './Navbar.css';

export function Navbar({ onLogoClick }) {
  const { itemCount } = useCart();
  const { openCart } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const prevCount = useRef(itemCount);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (itemCount > prevCount.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 450);
      return () => clearTimeout(t);
    }
    prevCount.current = itemCount;
  }, [itemCount]);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <button className="navbar__logo" onClick={onLogoClick} aria-label="Go to shop">
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M10 8 L10 22 L22 22" stroke="url(#nl)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <defs>
              <linearGradient id="nl" x1="10" y1="8" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#a855f7"/>
                <stop offset="1" stopColor="#38bdf8"/>
              </linearGradient>
            </defs>
          </svg>
          <span>LUMINARY</span>
        </button>

        <nav className="navbar__nav" aria-label="Main navigation">
          <span className="navbar__tagline">Carry What Matters</span>
        </nav>

        <button
          className="navbar__cart-btn"
          onClick={openCart}
          aria-label={`Open cart, ${itemCount} items`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {itemCount > 0 && (
            <span className={`navbar__badge${bump ? ' navbar__badge--bump' : ''}`} aria-live="polite">
              {itemCount > 9 ? '9+' : itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
