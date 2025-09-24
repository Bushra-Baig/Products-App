import React from 'react';
import ProductList from './ProductList';

// Simple wrapper so AdminProducts can compose the table below the form
export default function ProductsTable() {
  return <ProductList />;
}
