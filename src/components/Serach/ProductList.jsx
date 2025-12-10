// src/components/Search/ProductList.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

const ProductList = ({ products }) => {
  const navigate = useNavigate();

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="w-16 h-16 mx-auto text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-gray-900">No hotels found</h3>
        <p className="mt-1 text-gray-500">Try adjusting your filters or search term.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((hotel) => (
        <div
          key={hotel._id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
          onClick={() => navigate(`/product/${hotel.slug}`)}
        >
          <div className="h-48 overflow-hidden">
            <img
              src={hotel.images[0]}
              alt={hotel.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-800 line-clamp-1">
                {hotel.title}
              </h3>
              <div className="flex items-center text-yellow-500">
                <FaStar className="text-sm" />
                <span className="text-sm font-medium ml-1">
                  {hotel.rating || 4.5}
                </span>
              </div>
            </div>
            
            <div className="flex items-center text-gray-600 text-sm mb-2">
              <FaMapMarkerAlt className="mr-2 text-xs" />
              <span className="line-clamp-1">{hotel.hotelLocation}</span>
            </div>
            
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {hotel.description}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="text-gray-800 font-bold">
                ${hotel.price}
                <span className="text-gray-500 text-sm font-normal">/night</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/product/${hotel.slug}`);
                }}
                className="bg-blue-50 text-blue-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-100 transition"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;