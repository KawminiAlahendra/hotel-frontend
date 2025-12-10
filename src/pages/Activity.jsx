import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiSearch, FiFilter, FiChevronDown, FiChevronUp, FiStar, FiClock, FiCalendar, FiUsers, FiDollarSign, FiHeart, FiShare2 } from 'react-icons/fi';

const ActivityPage = () => {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState({});
  const [filters, setFilters] = useState({
    category: [],
    country: [],
    duration: [],
    difficulty: [],
    priceRange: [0, 2000],
    rating: 0,
    popular: false
  });
  const [showFilters, setShowFilters] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const allActivities = [
    // Sri Lanka Activities
    {
      id: 1,
      title: "Sigiriya Rock Fortress Climb",
      category: "Adventure",
      country: "Sri Lanka",
      description: "Climb the ancient rock fortress with panoramic views",
      duration: "Half day",
      difficulty: "Moderate",
      price: 75,
      rating: 4.8,
      popular: true,
      image: "sigiriya"
    },
    {
      id: 2,
      title: "Yala National Park Safari",
      category: "Wildlife",
      country: "Sri Lanka",
      description: "Spot leopards and elephants in open-top jeeps",
      duration: "Full day",
      difficulty: "Easy",
      price: 95,
      rating: 4.7,
      popular: true,
      image: "yala"
    },
    {
      id: 3,
      title: "Galle Fort Walking Tour",
      category: "Cultural",
      country: "Sri Lanka",
      description: "Explore Dutch colonial architecture with historians",
      duration: "2-3 hours",
      difficulty: "Easy",
      price: 45,
      rating: 4.5,
      image: "galle"
    },
    {
      id: 4,
      title: "Adam's Peak Sunrise Hike",
      category: "Adventure",
      country: "Sri Lanka",
      description: "Pilgrimage hike to sacred mountain summit",
      duration: "Overnight",
      difficulty: "Challenging",
      price: 85,
      rating: 4.6,
      image: "adams-peak"
    },
    {
      id: 5,
      title: "Kandy Temple & Dance Show",
      category: "Cultural",
      country: "Sri Lanka",
      description: "Visit Temple of the Tooth and cultural performance",
      duration: "Half day",
      difficulty: "Easy",
      price: 60,
      rating: 4.4,
      image: "kandy"
    },

    // Japan Activities
    {
      id: 6,
      title: "Tokyo Food Tour",
      category: "Food",
      country: "Japan",
      description: "Sample authentic sushi, ramen and street food",
      duration: "3 hours",
      difficulty: "Easy",
      price: 120,
      rating: 4.9,
      popular: true,
      image: "tokyo-food"
    },
    {
      id: 7,
      title: "Kyoto Temple Cycling",
      category: "Cultural",
      country: "Japan",
      description: "Bike tour of Kyoto's famous temples",
      duration: "Half day",
      difficulty: "Moderate",
      price: 80,
      rating: 4.7,
      popular: true,
      image: "kyoto"
    },
    {
      id: 8,
      title: "Mount Fuji Climbing Tour",
      category: "Adventure",
      country: "Japan",
      description: "Guided ascent of Japan's iconic mountain",
      duration: "2 days",
      difficulty: "Challenging",
      price: 350,
      rating: 4.8,
      image: "fuji"
    },
    {
      id: 9,
      title: "Osaka Castle & Market Tour",
      category: "Cultural",
      country: "Japan",
      description: "Explore historic castle and food markets",
      duration: "4 hours",
      difficulty: "Easy",
      price: 65,
      rating: 4.5,
      image: "osaka"
    },

    // Australia Activities
    {
      id: 10,
      title: "Great Barrier Reef Snorkeling",
      category: "Adventure",
      country: "Australia",
      description: "Explore vibrant coral reefs and marine life",
      duration: "Full day",
      difficulty: "Easy",
      price: 180,
      rating: 4.9,
      popular: true,
      image: "reef"
    },
    {
      id: 11,
      title: "Sydney Harbour Bridge Climb",
      category: "Adventure",
      country: "Australia",
      description: "Climb Sydney's iconic bridge for panoramic views",
      duration: "3 hours",
      difficulty: "Moderate",
      price: 250,
      rating: 4.8,
      popular: true,
      image: "sydney"
    },
    {
      id: 12,
      title: "Uluru Sunset Tour",
      category: "Cultural",
      country: "Australia",
      description: "Visit sacred monolith with Aboriginal guides",
      duration: "Half day",
      difficulty: "Easy",
      price: 150,
      rating: 4.7,
      image: "uluru"
    },
    {
      id: 13,
      title: "Melbourne Food & Wine Tour",
      category: "Food",
      country: "Australia",
      description: "Sample gourmet food and local wines",
      duration: "4 hours",
      difficulty: "Easy",
      price: 110,
      rating: 4.6,
      image: "melbourne"
    },

    // New Zealand Activities
    {
      id: 14,
      title: "Milford Sound Cruise",
      category: "Nature",
      country: "New Zealand",
      description: "Scenic fjord cruise with waterfalls",
      duration: "Half day",
      difficulty: "Easy",
      price: 120,
      rating: 4.9,
      popular: true,
      image: "milford"
    },
    {
      id: 15,
      title: "Queenstown Bungee Jumping",
      category: "Adventure",
      country: "New Zealand",
      description: "Thrilling jump from historic Kawarau Bridge",
      duration: "2 hours",
      difficulty: "Moderate",
      price: 200,
      rating: 4.8,
      popular: true,
      image: "bungee"
    },
    {
      id: 16,
      title: "Rotorua Maori Cultural Experience",
      category: "Cultural",
      country: "New Zealand",
      description: "Traditional hangi feast and performance",
      duration: "Evening",
      difficulty: "Easy",
      price: 95,
      rating: 4.7,
      image: "maori"
    },
    {
      id: 17,
      title: "Tongariro Alpine Crossing",
      category: "Adventure",
      country: "New Zealand",
      description: "Hike through volcanic landscapes",
      duration: "Full day",
      difficulty: "Challenging",
      price: 130,
      rating: 4.8,
      image: "tongariro"
    },

    // Indonesia Activities
    {
      id: 18,
      title: "Bali Rice Terrace Cycling",
      category: "Adventure",
      country: "Indonesia",
      description: "Bike through scenic rice fields and villages",
      duration: "Half day",
      difficulty: "Easy",
      price: 55,
      rating: 4.7,
      popular: true,
      image: "bali-cycle"
    },
    {
      id: 19,
      title: "Borobudur Sunrise Tour",
      category: "Cultural",
      country: "Indonesia",
      description: "Visit ancient Buddhist temple at sunrise",
      duration: "Early morning",
      difficulty: "Easy",
      price: 75,
      rating: 4.8,
      popular: true,
      image: "borobudur"
    },
    {
      id: 20,
      title: "Komodo Dragon Island Tour",
      category: "Wildlife",
      country: "Indonesia",
      description: "See Komodo dragons in their natural habitat",
      duration: "Full day",
      difficulty: "Moderate",
      price: 180,
      rating: 4.7,
      image: "komodo"
    },
    {
      id: 21,
      title: "Ubud Yoga Retreat",
      category: "Wellness",
      country: "Indonesia",
      description: "Daily yoga sessions in peaceful setting",
      duration: "Multi-day",
      difficulty: "Easy",
      price: 300,
      rating: 4.9,
      image: "ubud"
    },

    // France Activities
    {
      id: 22,
      title: "Eiffel Tower Skip-the-Line",
      category: "Cultural",
      country: "France",
      description: "Priority access to Paris' iconic landmark",
      duration: "2 hours",
      difficulty: "Easy",
      price: 65,
      rating: 4.6,
      popular: true,
      image: "eiffel"
    },
    {
      id: 23,
      title: "Loire Valley Castle Tour",
      category: "Cultural",
      country: "France",
      description: "Visit magnificent chateaux with wine tasting",
      duration: "Full day",
      difficulty: "Easy",
      price: 150,
      rating: 4.8,
      popular: true,
      image: "loire"
    },
    {
      id: 24,
      title: "Provence Lavender Fields Tour",
      category: "Nature",
      country: "France",
      description: "Scenic drive through fragrant lavender fields",
      duration: "Half day",
      difficulty: "Easy",
      price: 90,
      rating: 4.7,
      image: "lavender"
    },
    {
      id: 25,
      title: "French Cooking Class in Paris",
      category: "Food",
      country: "France",
      description: "Learn to make classic French dishes",
      duration: "4 hours",
      difficulty: "Easy",
      price: 120,
      rating: 4.9,
      image: "cooking"
    },

    // Maldives Activities
    {
      id: 26,
      title: "Overwater Villa Stay",
      category: "Luxury",
      country: "Maldives",
      description: "Private villa with direct lagoon access",
      duration: "Multi-day",
      difficulty: "Easy",
      price: 1200,
      rating: 4.9,
      popular: true,
      image: "villa"
    },
    {
      id: 27,
      title: "Manta Ray Snorkeling",
      category: "Adventure",
      country: "Maldives",
      description: "Swim with majestic manta rays",
      duration: "Half day",
      difficulty: "Easy",
      price: 150,
      rating: 4.8,
      popular: true,
      image: "manta"
    },
    {
      id: 28,
      title: "Sunset Dolphin Cruise",
      category: "Nature",
      country: "Maldives",
      description: "Evening boat trip to spot dolphins",
      duration: "2 hours",
      difficulty: "Easy",
      price: 80,
      rating: 4.7,
      image: "dolphin"
    },
    {
      id: 29,
      title: "Private Sandbank Picnic",
      category: "Romantic",
      country: "Maldives",
      description: "Exclusive picnic on secluded sandbank",
      duration: "Half day",
      difficulty: "Easy",
      price: 250,
      rating: 4.9,
      image: "sandbank"
    },

    // Switzerland Activities
    {
      id: 30,
      title: "Jungfraujoch Railway Tour",
      category: "Adventure",
      country: "Switzerland",
      description: "Scenic train to 'Top of Europe'",
      duration: "Full day",
      difficulty: "Easy",
      price: 220,
      rating: 4.8,
      popular: true,
      image: "jungfrau"
    },
    {
      id: 31,
      title: "Zermatt Matterhorn Hike",
      category: "Adventure",
      country: "Switzerland",
      description: "Guided hike with iconic mountain views",
      duration: "Full day",
      difficulty: "Moderate",
      price: 180,
      rating: 4.7,
      popular: true,
      image: "matterhorn"
    },
    {
      id: 32,
      title: "Lucerne Lake Cruise",
      category: "Scenic",
      country: "Switzerland",
      description: "Panoramic views of Swiss Alps",
      duration: "2 hours",
      difficulty: "Easy",
      price: 65,
      rating: 4.6,
      image: "lucerne"
    },
    {
      id: 33,
      title: "Chocolate Factory Tour",
      category: "Food",
      country: "Switzerland",
      description: "See Swiss chocolate making process",
      duration: "3 hours",
      difficulty: "Easy",
      price: 55,
      rating: 4.9,
      image: "chocolate"
    },

    // Thailand Activities
    {
      id: 34,
      title: "Bangkok Street Food Tour",
      category: "Food",
      country: "Thailand",
      description: "Sample authentic Thai street food",
      duration: "3 hours",
      difficulty: "Easy",
      price: 75,
      rating: 4.9,
      popular: true,
      image: "bangkok-food"
    },
    {
      id: 35,
      title: "Chiang Mai Elephant Sanctuary",
      category: "Wildlife",
      country: "Thailand",
      description: "Ethical elephant interaction",
      duration: "Half day",
      difficulty: "Easy",
      price: 95,
      rating: 4.8,
      popular: true,
      image: "elephant"
    },
    {
      id: 36,
      title: "Phang Nga Bay Kayaking",
      category: "Adventure",
      country: "Thailand",
      description: "Paddle through limestone caves",
      duration: "Full day",
      difficulty: "Moderate",
      price: 110,
      rating: 4.7,
      image: "kayak"
    },
    {
      id: 37,
      title: "Ayutthaya Historical Park",
      category: "Cultural",
      country: "Thailand",
      description: "Explore ancient temple ruins",
      duration: "Half day",
      difficulty: "Easy",
      price: 65,
      rating: 4.6,
      image: "ayutthaya"
    }
  ];

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFilters = () => setShowFilters(!showFilters);

  const handleFilterChange = (filterType, value) => {
    if (Array.isArray(filters[filterType])) {
      setFilters(prev => ({
        ...prev,
        [filterType]: prev[filterType].includes(value)
          ? prev[filterType].filter(item => item !== value)
          : [...prev[filterType], value]
      }));
    } else {
      setFilters(prev => ({ ...prev, [filterType]: value }));
    }
  };

  const resetFilters = () => {
    setFilters({
      category: [],
      country: [],
      duration: [],
      difficulty: [],
      priceRange: [0, 2000],
      rating: 0,
      popular: false
    });
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const filteredActivities = allActivities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(search.toLowerCase()) || 
                         activity.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filters.category.length === 0 || filters.category.includes(activity.category);
    const matchesCountry = filters.country.length === 0 || filters.country.includes(activity.country);
    const matchesDuration = filters.duration.length === 0 || filters.duration.includes(activity.duration);
    const matchesDifficulty = filters.difficulty.length === 0 || filters.difficulty.includes(activity.difficulty);
    const matchesPrice = activity.price >= filters.priceRange[0] && activity.price <= filters.priceRange[1];
    const matchesRating = activity.rating >= filters.rating;
    const matchesPopular = !filters.popular || activity.popular;

    return matchesSearch && matchesCategory && matchesCountry && matchesDuration && 
           matchesDifficulty && matchesPrice && matchesRating && matchesPopular;
  });

  const getCountryActivities = (country) => {
    return allActivities.filter(activity => activity.country === country);
  };

  const viewActivityDetails = (activity) => {
    setSelectedActivity(activity);
  };

  const closeDetails = () => {
    setSelectedActivity(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Discover Experiences</h1>
          <p className="mt-3 text-xl text-gray-500">
            Find activities that match your travel style
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search activities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={toggleFilters}
            className="inline-flex items-center px-4 py-3 border border-gray-300 shadow-sm text-sm font-medium rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <FiFilter className="mr-2" />
            Filters
          </button>
        </div>

        {showFilters && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Categories</h3>
                <div className="space-y-2">
                  {[...new Set(allActivities.map(a => a.category))].map(category => (
                    <label key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.category.includes(category)}
                        onChange={() => handleFilterChange('category', category)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Countries</h3>
                <div className="space-y-2">
                  {[...new Set(allActivities.map(a => a.country))].map(country => (
                    <label key={country} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.country.includes(country)}
                        onChange={() => handleFilterChange('country', country)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{country}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Duration</h3>
                <div className="space-y-2">
                  {[...new Set(allActivities.map(a => a.duration))].map(duration => (
                    <label key={duration} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.duration.includes(duration)}
                        onChange={() => handleFilterChange('duration', duration)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{duration}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Price Range</h3>
                <div className="mb-4">
                  <span className="text-sm text-gray-600">${filters.priceRange[0]} - ${filters.priceRange[1]}</span>
                </div>
                <div className="px-2">
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    step="50"
                    value={filters.priceRange[0]}
                    onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [parseInt(e.target.value), prev.priceRange[1]] }))}
                    className="w-full mb-2"
                  />
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    step="50"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], parseInt(e.target.value)] }))}
                    className="w-full"
                  />
                </div>

                <div className="mt-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.popular}
                      onChange={() => setFilters(prev => ({ ...prev, popular: !prev.popular }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Popular Only</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6 space-x-3">
              <button
                onClick={resetFilters}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Reset
              </button>
              <button
                onClick={toggleFilters}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Apply
              </button>
            </div>
          </motion.div>
        )}

        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Featured Countries</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[...new Set(allActivities.map(a => a.country))].slice(0, 10).map(country => (
              <motion.div 
                key={country}
                whileHover={{ y: -4 }}
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 cursor-pointer"
                onClick={() => {
                  setFilters(prev => ({ ...prev, country: [country] }));
                  setShowFilters(true);
                }}
              >
                <div className="p-4 text-center">
                  <div className="mx-auto h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-2">
                    <FiMapPin className="h-6 w-6" />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900">{country}</h3>
                  <p className="text-xs text-gray-500">{getCountryActivities(country).length} activities</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {filteredActivities.length > 0 ? (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">All Activities</h2>
              <p className="text-sm text-gray-500">{filteredActivities.length} results</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredActivities.map(activity => (
                <motion.div
                  key={activity.id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200"
                >
                  <div className="p-5">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{activity.title}</h3>
                        <div className="flex items-center mt-1 text-sm text-gray-500">
                          <FiMapPin className="mr-1" />
                          <span>{activity.country}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleFavorite(activity.id)}
                        className={`p-2 rounded-full ${favorites.includes(activity.id) ? 'text-red-500' : 'text-gray-400'}`}
                      >
                        <FiHeart className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="flex items-center mt-3">
                      <div className="flex items-center text-yellow-400">
                        <FiStar className="h-4 w-4 fill-current" />
                        <span className="ml-1 text-sm font-medium text-gray-700">{activity.rating}</span>
                      </div>
                      <span className="mx-2 text-gray-300">•</span>
                      <span className="text-sm text-gray-500">{activity.duration}</span>
                      <span className="mx-2 text-gray-300">•</span>
                      <span className="text-sm text-gray-500">{activity.difficulty}</span>
                    </div>

                    <p className="mt-3 text-sm text-gray-600">
                      {expanded[activity.id] ? activity.description : `${activity.description.substring(0, 80)}...`}
                    </p>

                    {expanded[activity.id] && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Highlights</h4>
                        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                          {activity.points && activity.points.slice(0, 3).map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-4 flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">${activity.price}</span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => toggleExpand(activity.id)}
                          className="text-sm font-medium text-blue-600 hover:text-blue-800"
                        >
                          {expanded[activity.id] ? 'Show Less' : 'Show More'}
                        </button>
                        <button
                          onClick={() => viewActivityDetails(activity)}
                          className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900">No activities found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filters</p>
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedActivity && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div className="fixed inset-0 transition-opacity" onClick={closeDetails}>
                <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
              </div>

              <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg leading-6 font-medium text-gray-900">
                            {selectedActivity.title}
                          </h3>
                          <div className="mt-1 flex items-center text-sm text-gray-500">
                            <FiMapPin className="mr-1" />
                            <span>{selectedActivity.country}</span>
                          </div>
                        </div>
                        <button
                          onClick={closeDetails}
                          className="text-gray-400 hover:text-gray-500"
                        >
                          <span className="sr-only">Close</span>
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center">
                          <div className="flex items-center text-yellow-400">
                            <FiStar className="h-5 w-5 fill-current" />
                            <span className="ml-1 text-gray-700">{selectedActivity.rating}</span>
                          </div>
                          <span className="mx-2 text-gray-300">•</span>
                          <span className="text-gray-500">{selectedActivity.duration}</span>
                          <span className="mx-2 text-gray-300">•</span>
                          <span className="text-gray-500">{selectedActivity.difficulty}</span>
                        </div>

                        <div className="mt-4">
                          <h4 className="text-sm font-medium text-gray-900">Description</h4>
                          <p className="mt-1 text-sm text-gray-600">
                            {selectedActivity.description}
                          </p>
                        </div>

                        <div className="mt-4">
                          <h4 className="text-sm font-medium text-gray-900">Details</h4>
                          <div className="mt-2 grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-gray-500">Price</p>
                              <p className="text-sm font-medium text-gray-900">${selectedActivity.price}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Duration</p>
                              <p className="text-sm font-medium text-gray-900">{selectedActivity.duration}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Difficulty</p>
                              <p className="text-sm font-medium text-gray-900">{selectedActivity.difficulty}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Rating</p>
                              <p className="text-sm font-medium text-gray-900">{selectedActivity.rating}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    Book Now
                  </button>
                  <button
                    type="button"
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={closeDetails}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ActivityPage;