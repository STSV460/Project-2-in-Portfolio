export function addItem(items, product) {
  const existing = items.find((i) => i.id === product.id);
  if (existing) {
    return items.map((i) =>
      i.id === product.id ? { ...i, quantity: Math.min(i.quantity + 1, 10) } : i
    );
  }
  return [...items, { ...product, quantity: 1 }];
}

export function removeItem(items, id) {
  return items.filter((i) => i.id !== id);
}

export function updateQty(items, id, qty) {
  if (qty < 1) return removeItem(items, id);
  return items.map((i) => (i.id === id ? { ...i, quantity: Math.min(qty, 10) } : i));
}
