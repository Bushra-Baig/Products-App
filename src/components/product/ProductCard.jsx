import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const discountedPrice = Number(product.price);

  return (
    <Link to={`/products/${product.id}`} className="group block bg-white rounded-lg shadow-md hover:shadow-lg transition-all overflow-hidden w-full sm:w-[180px] md:w-[200px] lg:w-[220px]">
      <div className="relative w-full h-0 pb-[100%] bg-gray-100">
        <img src={product.imageUrl} alt={product.name} className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="text-gray-900 font-medium text-sm sm:text-base line-clamp-2">{product.name}</h3>
        <div className="mt-1 flex items-center gap-2">
          <p className="text-red-600 font-semibold text-sm sm:text-base">PKR {discountedPrice}</p>
        </div>
      </div>
    </Link>
  );
}