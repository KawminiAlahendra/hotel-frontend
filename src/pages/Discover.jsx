import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiStar, FiMapPin } from 'react-icons/fi';

// Import existing destination images
import Image1 from "../assets/Post/aus.jpg";
import Image2 from "../assets/Post/japan.jpg";
import Image3 from "../assets/Post/new.jpg";
import Image4 from "../assets/Post/usa.jpg";
import Image5 from "../assets/Post/Rectangle 13.jpg";

// Import additional destination images
import BaliImage from "../assets/discover/bali.jpg";
import ParisImage from "../assets/discover/paris.jpg";
import MaldivesImage from "../assets/discover/maldives.jpg";
import SwitzerlandImage from "../assets/discover/switzerland.jpg";
import ThailandImage from "../assets/discover/thailand.jpg";

const Discover = () => {
  const navigate = useNavigate();
  const [flippedCard, setFlippedCard] = useState(null);

  // Core destinations from DreamVacation
  const coreDestinations = [
    {
      id: 1,
      name: "Sri Lanka",
      image: Image5,
      description: "Tropical paradise with ancient temples, lush tea plantations, and pristine beaches.",
      highlights: ["Sigiriya Rock Fortress", "Yala National Park", "Galle Fort"],
      bestTime: "January to April",
      flipImage: BaliImage
    },
    {
      id: 2,
      name: "Australia",
      image: Image1,
      description: "Land of diverse landscapes from the Outback to the Great Barrier Reef.",
      highlights: ["Sydney Opera House", "Great Ocean Road", "Uluru"],
      bestTime: "September to November",
      flipImage: ParisImage
    },
    {
      id: 3,
      name: "Japan",
      image: Image2,
      description: "Where ancient traditions meet cutting-edge technology in perfect harmony.",
      highlights: ["Mount Fuji", "Kyoto Temples", "Tokyo Skytree"],
      bestTime: "March to May (Cherry Blossoms)",
      flipImage: MaldivesImage
    },
    {
      id: 4,
      name: "New Zealand",
      image: Image3,
      description: "Adventure capital of the world with breathtaking fjords and Maori culture.",
      highlights: ["Milford Sound", "Hobbiton", "Queenstown"],
      bestTime: "December to February",
      flipImage: SwitzerlandImage
    }
  ];

  // Additional destinations to showcase
  const additionalDestinations = [
    {
      id: 5,
      name: "Bali, Indonesia",
      image: BaliImage,
      description: "Island of gods with vibrant culture, stunning beaches, and lush jungles.",
      highlights: ["Ubud Monkey Forest", "Tanah Lot Temple", "Uluwatu Cliff"],
      bestTime: "April to October",
      flipImage: Image5
    },
    {
      id: 6,
      name: "Paris, France",
      image: ParisImage,
      description: "City of love and lights with iconic landmarks and world-class cuisine.",
      highlights: ["Eiffel Tower", "Louvre Museum", "Montmartre"],
      bestTime: "June to August",
      flipImage: Image1
    },
    {
      id: 7,
      name: "Maldives",
      image: MaldivesImage,
      description: "Tropical paradise with overwater bungalows and crystal-clear waters.",
      highlights: ["Male Atoll", "Bioluminescent Beaches", "Coral Reefs"],
      bestTime: "November to April",
      flipImage: Image2
    },
    {
      id: 8,
      name: "Switzerland",
      image: SwitzerlandImage,
      description: "Alpine wonderland with picturesque villages and world-class skiing.",
      highlights: ["Matterhorn", "Jungfraujoch", "Lake Geneva"],
      bestTime: "December to March (Winter), June to August (Summer)",
      flipImage: Image3
    },
    {
      id: 9,
      name: "Thailand",
      image: ThailandImage,
      description: "Land of smiles with vibrant cities, ancient ruins, and tropical islands.",
      highlights: ["Bangkok Temples", "Phi Phi Islands", "Chiang Mai"],
      bestTime: "November to February",
      flipImage: Image4
    }
  ];

  const allDestinations = [...coreDestinations, ...additionalDestinations];

  const toggleFlip = (id) => {
    setFlippedCard(flippedCard === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Hero Section */}
      <div className="relative h-screen max-h-[800px] overflow-hidden">
        {/* Image Grid with Modern Overlay */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2">
          {/* Top Row */}
          <div className="relative col-span-1 row-span-1">
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent"></div>
            <img src={Image1} alt="Australia" className="w-full h-full object-cover" />
          </div>
          <div className="relative col-span-1 row-span-1">
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent"></div>
            <img src={Image2} alt="Japan" className="w-full h-full object-cover" />
          </div>
          <div className="relative col-span-1 row-span-1">
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent"></div>
            <img src={Image3} alt="New Zealand" className="w-full h-full object-cover" />
          </div>
          
          {/* Bottom Row */}
          <div className="relative col-span-2 row-span-1">
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            <img src={Image4} alt="USA" className="w-full h-full object-cover" />
          </div>
          <div className="relative col-span-1 row-span-1">
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            <img src={Image5} alt="Sri Lanka" className="w-full h-full object-cover" />
          </div>
        </div>
        
        {/* Darker Overlay for Text Contrast */}
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Content with Modern Typography */}
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                Discover World's Hidden Gems
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto font-light tracking-wide">
              Immerse yourself in breathtaking destinations and uncover your next unforgettable journey
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-blue-600 rounded-full font-bold text-lg flex items-center mx-auto shadow-lg hover:shadow-xl transition-all"
              onClick={() => {
                const destinationSection = document.getElementById('destinations');
                destinationSection.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Destinations <FiArrowRight className="ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Destination Flip Cards */}
      <div id="destinations" className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Destinations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Click on any card to discover more about these amazing places
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allDestinations.map((destination) => (
            <motion.div
              key={destination.id}
              whileHover={{ y: -5 }}
              className="relative h-96 cursor-pointer"
              onClick={() => toggleFlip(destination.id)}
            >
              {/* Flip Card Container */}
              <div className={`relative w-full h-full transition-transform duration-700 ${flippedCard === destination.id ? 'rotate-y-180' : ''}`}>
                {/* Front of Card */}
                <div className={`absolute inset-0 bg-white rounded-xl shadow-lg overflow-hidden transition-opacity duration-300 ${flippedCard === destination.id ? 'opacity-0' : 'opacity-100'}`}>
                  <div className="relative h-2/3">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent h-20"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold">{destination.name}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 line-clamp-2">{destination.description}</p>
                    <div className="flex items-center mt-3 text-yellow-500">
                      <FiStar className="mr-1" />
                      <span className="text-gray-700">Top Destination</span>
                    </div>
                  </div>
                </div>

                {/* Back of Card */}
                <div className={`absolute inset-0 bg-white rounded-xl shadow-lg overflow-hidden p-6 transition-opacity duration-300 ${flippedCard === destination.id ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="relative h-32 mb-4">
                    <img
                      src={destination.flipImage}
                      alt={destination.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <div className="absolute top-2 right-2 bg-white bg-opacity-80 rounded-full p-1">
                      <FiMapPin className="text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{destination.name}</h3>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-1">Best Time to Visit:</h4>
                    <p className="text-blue-600">{destination.bestTime}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Must-See Highlights:</h4>
                    <ul className="list-disc list-inside text-gray-600">
                      {destination.highlights.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <button 
                    className="mt-4 text-blue-600 hover:underline flex items-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/destination/${destination.name.toLowerCase().replace(/,?\s+/g, '-')}`);
                    }}
                  >
                    View details <FiArrowRight className="ml-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Travel Inspiration Section */}
      <div className="bg-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Travel Inspiration</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover unique experiences and hidden gems in our featured destinations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Cultural Treasures",
                description: "Explore ancient temples, traditional arts, and local customs",
                icon: "🏛️",
                color: "bg-purple-100"
              },
              {
                title: "Nature Wonders",
                description: "Discover breathtaking landscapes and natural phenomena",
                icon: "🌿",
                color: "bg-green-100"
              },
              {
                title: "Urban Adventures",
                description: "Experience vibrant city life and modern attractions",
                icon: "🏙️",
                color: "bg-blue-100"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className={`${item.color} p-6 rounded-xl shadow-md`}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for Your Next Adventure?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Start planning your dream vacation today with our expert recommendations
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-blue-600 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            onClick={() => navigate('/')}
          >
            Explore More Destinations
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Discover;