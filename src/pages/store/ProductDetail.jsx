import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { getProductById } = useProducts();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto">
        <p className="text-gray-600">Product not found.</p>
        <Link to="/" className="text-blue-600 hover:underline">Go back</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="bg-gray-100">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="p-6">
          <h1 className="text-2xl font-semibold text-gray-900">{product.name}</h1>
          <p className="mt-2 text-blue-700 font-semibold text-xl">PKR {Number(product.price)}</p>
          <p className="mt-1 text-sm text-gray-600">Stock: {product.stock}</p>
          <div className="mt-4 prose max-w-none" dangerouslySetInnerHTML={{ __html: product.description }} />
          <div className="mt-6">
            <Link to="/" className="px-4 py-2 rounded border hover:bg-gray-50">Back to products</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
