import React, { useState, useEffect } from "react";
import FilterSidebar from "../components/Serach/FilterSidebar";
import ProductList from "../components/Serach/ProductList";
import { useNavigate } from "react-router-dom";
import hotels from "../data/hotels";

const SearchPage = () => {
  const [filteredResults, setFilteredResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Initialize with all hotels
  useEffect(() => {
    setFilteredResults(hotels);
  }, []);

  const applyFilters = (filters) => {
    let filtered = [...hotels];

    // Country filter
    if (filters.country) {
      filtered = filtered.filter(hotel => 
        hotel.country.toLowerCase().includes(filters.country.toLowerCase())
      );
    }

    // Price filter
    if (filters.minPrice || filters.maxPrice) {
      filtered = filtered.filter(hotel => {
        if (filters.minPrice && hotel.price < parseInt(filters.minPrice)) return false;
        if (filters.maxPrice && hotel.price > parseInt(filters.maxPrice)) return false;
        return true;
      });
    }

    // Guests filter
    if (filters.guests) {
      filtered = filtered.filter(hotel => hotel.guest >= filters.guests);
    }

    setFilteredResults(filtered);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (!term) {
      setFilteredResults(hotels);
      return;
    }

    const filtered = hotels.filter(hotel =>
      hotel.title.toLowerCase().includes(term.toLowerCase()) ||
      hotel.hotelLocation.toLowerCase().includes(term.toLowerCase()) ||
      hotel.country.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredResults(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">
            Find Your Perfect Stay
          </h1>
          <p className="text-gray-600 text-center mb-6">
            Discover amazing hotels around the world
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search hotels by name, location, or country..."
                className="w-full p-4 pl-12 pr-4 border border-gray-300 rounded-lg shadow-sm 
                          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                          text-black bg-white"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
              />
              <svg
                className="absolute left-4 top-4 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <FilterSidebar applyFilters={applyFilters} />
          </div>

          {/* Hotels Grid */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                {filteredResults.length} Hotels Available
              </h2>
              <button
                onClick={() => {
                  setFilteredResults(hotels);
                  setSearchTerm("");
                }}
                className="text-blue-600 hover:text-blue-800"
              >
                Clear Filters
              </button>
            </div>

            <ProductList products={filteredResults} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;