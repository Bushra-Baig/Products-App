import React from 'react';
import ProductForm from './ProductForm';
import ProductsTable from './ProductsTable';

export default function AdminProducts() {
  return (
    <div className="space-y-6">
      <ProductForm />
      <ProductsTable />
    </div>
  );
}
