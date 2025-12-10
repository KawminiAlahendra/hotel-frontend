import React, { useState } from "react";
import hotels from "../../data/hotels";

const FilterSidebar = ({ applyFilters }) => {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedGuests, setSelectedGuests] = useState("");

  // Get unique countries from hotels data
  const countries = [...new Set(hotels.map(hotel => hotel.country))];

  const handleApplyFilters = () => {
    const filters = {
      country: selectedCountry,
      minPrice: minPrice,
      maxPrice: maxPrice,
      guests: selectedGuests
    };
    applyFilters(filters);
  };

  const clearFilters = () => {
    setSelectedCountry("");
    setMinPrice("");
    setMaxPrice("");
    setSelectedGuests("");
    applyFilters({
      country: "",
      minPrice: "",
      maxPrice: "",
      guests: ""
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-xl text-gray-800">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Country Filter */}
      <div className="mb-6">
        <h3 className="font-semibold mb-3 text-gray-700">Country</h3>
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">All Countries</option>
          {countries.map(country => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h3 className="font-semibold mb-3 text-gray-700">Price Range ($)</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Minimum Price</label>
            <input
              type="number"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              min="0"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Maximum Price</label>
            <input
              type="number"
              placeholder="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Guest Filter */}
      <div className="mb-8">
        <h3 className="font-semibold mb-3 text-gray-700">Guests</h3>
        <select
          value={selectedGuests}
          onChange={(e) => setSelectedGuests(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Any number</option>
          {[1, 2, 3, 4, 5, 6].map((guest) => (
            <option key={guest} value={guest}>
              {guest} Guest{guest > 1 ? 's' : ''}
            </option>
          ))}
        </select>
      </div>

      {/* Apply Filters Button */}
      <button
        onClick={handleApplyFilters}
        className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold shadow-md"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default FilterSidebar;