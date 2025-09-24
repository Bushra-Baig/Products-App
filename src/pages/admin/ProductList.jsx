import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import Pagination from '../../components/common/Pagination';

export default function ProductList() {
  const { products, deleteProduct } = useProducts();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const totalItems = products.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));

  const paged = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return products.slice(start, start + pageSize);
  }, [products, currentPage]);

  const onDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-4 sm:mb-0">
            Products
          </h1>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    Image
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-4 py-4 text-right text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paged.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 py-4">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="h-12 w-12 object-cover rounded-lg shadow-sm"
                        loading="lazy"
                      />
                    </td>
                    <td className="px-4 py-4 text-gray-900 font-medium">{p.name}</td>
                    <td className="px-4 py-4 font-semibold text-gray-900">
                      PKR {Number(p.price)}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          p.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {p.stock}
                      </span>
                    </td>
                 <td className="px-4 py-4">
  <div className="flex flex-col sm:flex-row justify-end items-end gap-2 sm:gap-3">
    <button
      className="px-4 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg 
        hover:bg-indigo-100 transition-colors duration-200 w-full sm:w-auto"
      onClick={() => navigate(`/admin/products/edit/${p.id}`)}
    >
      Edit
    </button>
    <button
      className="px-4 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg 
        hover:bg-red-100 transition-colors duration-200 w-full sm:w-auto"
      onClick={() => onDelete(p.id)}
    >
      Delete
    </button>
  </div>
</td>

                  </tr>
                ))}
                {paged.length === 0 && (
                  <tr>
                    <td className="px-4 py-8 text-center text-gray-500 font-medium" colSpan="5">
                      No products found.{' '}
                     
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-6">
          <Pagination
            totalItems={totalItems}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}