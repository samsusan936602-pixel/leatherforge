export interface PricedItem {
  price: number;
}

export interface PriceRange {
  min: number;
  max: number;
}

export function getInitialPriceRange(products: readonly PricedItem[]): PriceRange {
  if (products.length === 0) return { min: 0, max: 0 };

  const highestPrice = products.reduce(
    (highest, product) => Math.max(highest, product.price),
    0,
  );

  return {
    min: 0,
    max: Math.ceil(highestPrice),
  };
}
