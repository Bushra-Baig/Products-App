import React from 'react';

export default function Pagination({ totalItems, pageSize = 10, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalItems / pageSize);
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between mt-4">
      <p className="text-sm text-gray-600">
        Page {currentPage} of {totalPages}
      </p>
      <div className="inline-flex rounded-md shadow-sm" role="group">
        <button
          type="button"
          className="px-3 py-2 text-sm font-medium border rounded-l-md bg-white text-gray-700 hover:bg-gray-50"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            className={`px-3 py-2 text-sm font-medium border-t border-b bg-white ${
              p === currentPage ? 'text-white bg-blue-600' : 'text-gray-700 hover:bg-gray-50'
            }`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          className="px-3 py-2 text-sm font-medium border rounded-r-md bg-white text-gray-700 hover:bg-gray-50"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
