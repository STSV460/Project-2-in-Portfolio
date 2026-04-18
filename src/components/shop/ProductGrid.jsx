import { useMemo, useState } from 'react';
import { products } from '../../data/products';
import { FilterBar } from './FilterBar';
import { ProductCard } from './ProductCard';
import './ProductGrid.css';

export function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = useMemo(
    () => (activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory)),
    [activeCategory]
  );

  return (
    <section className="product-grid-section" aria-label="Product catalog">
      {/* Hero strip */}
      <div className="shop-hero">
        <div className="shop-hero__inner container">
          <h1 className="shop-hero__title">
            Premium <span className="gradient-text">Everyday Carry</span>
          </h1>
          <p className="shop-hero__sub">Tools built to the standard your work deserves.</p>
        </div>
      </div>

      <div className="container">
        <div className="product-grid__header">
          <FilterBar active={activeCategory} onSelect={setActiveCategory} />
          <span className="product-grid__count">{filtered.length} products</span>
        </div>

        <div className="product-grid" key={activeCategory}>
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
