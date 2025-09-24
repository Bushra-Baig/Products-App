import React from 'react';
import { useProducts } from '../../context/ProductContext';
import ProductCard from '../../components/product/ProductCard';

export default function StoreFront() {
  const { products } = useProducts();

  return (
<div className="max-w-7xl mx-auto px-4 py-8  min-h-screen">
  <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">All Products</h1>

  {products.length === 0 ? (
    <p className="text-gray-600 text-center text-lg">
      No products yet. Visit the <span className="font-semibold">Admin</span> tab to add some.
    </p>
  ) : (
    <div className="flex flex-wrap justify-center gap-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )}
</div>

  );
}