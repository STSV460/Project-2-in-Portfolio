import { products } from '../../data/products';
import './FilterBar.css';

const CATEGORIES = ['all', ...new Set(products.map((p) => p.category))];
const LABELS = { all: 'All', audio: 'Audio', workspace: 'Workspace', carry: 'Carry', power: 'Power' };

export function FilterBar({ active, onSelect }) {
  return (
    <div className="filter-bar" role="radiogroup" aria-label="Filter products by category">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          role="radio"
          aria-checked={active === cat}
          className={`filter-bar__pill${active === cat ? ' filter-bar__pill--active' : ''}`}
          onClick={() => onSelect(cat)}
        >
          {LABELS[cat] ?? cat}
        </button>
      ))}
    </div>
  );
}
