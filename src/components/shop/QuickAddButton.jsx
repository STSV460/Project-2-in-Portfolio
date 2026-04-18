import './QuickAddButton.css';

export function QuickAddButton({ isAdding, onClick }) {
  return (
    <button
      className={`quick-add${isAdding ? ' quick-add--adding' : ''}`}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      aria-label="Add to cart"
      disabled={isAdding}
    >
      <span className="quick-add__idle">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        Add to Cart
      </span>
      <span className="quick-add__adding">
        <svg className="quick-add__spinner" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/>
        </svg>
        Adding…
      </span>
      <span className="quick-add__done">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        Added
      </span>
    </button>
  );
}
