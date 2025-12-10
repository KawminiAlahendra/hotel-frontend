const hotels = [
  {
    _id: "1",
    title: "Luxury Beach Resort",
    hotelLocation: "Colombo, Sri Lanka",
    description: "Beautiful beachfront resort with stunning ocean views and premium amenities. Perfect for family vacations and romantic getaways.",
    guest: 4,
    price: 250,
    country: "Sri Lanka",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w-1200",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Swimming Pool", "Spa", "Restaurant", "Free WiFi", "Beach Access", "Fitness Center", "Bar", "Room Service"],
    nearArea: ["Galle Face Green", "Colombo City Center", "Beach", "Shopping Malls"],
    isAvailable: true,
    slug: "luxury-beach-resort",
    rating: 4.8
  },
  {
    _id: "2",
    title: "Mountain View Hotel",
    hotelLocation: "Kandy, Sri Lanka",
    description: "Peaceful mountain retreat with breathtaking views and cozy accommodations. Ideal for nature lovers and peace seekers.",
    guest: 2,
    price: 120,
    country: "Sri Lanka",
    images: [
      "https://www.theplainsgreen.com/wp-content/uploads/2025/06/Mountain-View-Rooms-805x445-1.jpg",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Mountain View", "Restaurant", "Free WiFi", "Parking", "Garden", "Terrace", "Fireplace"],
    nearArea: ["Temple of Tooth", "Kandy Lake", "City Center", "Botanical Gardens"],
    isAvailable: true,
    slug: "mountain-view-hotel",
    rating: 4.5
  },
  {
    _id: "3",
    title: "Tokyo City Hotel",
    hotelLocation: "Tokyo, Japan",
    description: "Modern hotel in the heart of Tokyo with easy access to all major attractions and business districts.",
    guest: 3,
    price: 180,
    country: "Japan",
    images: [
      "https://i0.wp.com/theluxurytravelexpert.com/wp-content/uploads/2016/07/shangri-la-hotel-tokyo.jpg?ssl=1",
      "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200"
    ],
    facilities: ["City View", "Restaurant", "Free WiFi", "Business Center", "Concierge", "Laundry", "Air Conditioning"],
    nearArea: ["Shibuya Crossing", "Tokyo Tower", "Shopping Districts", "Metro Station"],
    isAvailable: true,
    slug: "tokyo-city-hotel",
    rating: 4.7
  },
  {
    _id: "4",
    title: "Sydney Harbor Hotel",
    hotelLocation: "Sydney, Australia",
    description: "Luxurious hotel with spectacular views of Sydney Opera House and Harbor Bridge.",
    guest: 4,
    price: 300,
    country: "Australia",
    images: [
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Harbor View", "Swimming Pool", "Spa", "Fine Dining", "Free WiFi", "Fitness Center", "Valet Parking"],
    nearArea: ["Opera House", "Harbor Bridge", "Royal Botanic Garden", "CBD"],
    isAvailable: true,
    slug: "sydney-harbor-hotel",
    rating: 4.9
  },
  {
    _id: "5",
    title: "Queenstown Adventure Lodge",
    hotelLocation: "Queenstown, New Zealand",
    description: "Perfect base for adventure seekers with easy access to skiing, hiking, and water sports.",
    guest: 2,
    price: 150,
    country: "New Zealand",
    images: [
      "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Mountain View", "Hot Tub", "Free WiFi", "Parking", "Tour Desk", "Restaurant", "Ski Storage"],
    nearArea: ["Lake Wakatipu", "Ski Fields", "Adventure Parks", "Town Center"],
    isAvailable: true,
    slug: "queenstown-adventure-lodge",
    rating: 4.6
  },
  {
    _id: "6",
    title: "Bali Beach Villa",
    hotelLocation: "Seminyak, Bali",
    description: "Private villa with direct beach access, traditional Balinese design, and personal butler service.",
    guest: 6,
    price: 400,
    country: "Indonesia",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Private Pool", "Beach Access", "Butler Service", "Free WiFi", "Kitchen", "Garden", "BBQ Area"],
    nearArea: ["Seminyak Beach", "Beach Clubs", "Restaurants", "Shopping Streets"],
    isAvailable: true,
    slug: "bali-beach-villa",
    rating: 4.8
  },
  {
    _id: "7",
    title: "Paris Luxury Boutique Hotel",
    hotelLocation: "Paris, France",
    description: "Elegant boutique hotel in the heart of Paris with chic decor and exceptional service.",
    guest: 2,
    price: 280,
    country: "France",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200"
    ],
    facilities: ["City View", "Restaurant", "Free WiFi", "Spa", "Concierge", "Bar", "Room Service"],
    nearArea: ["Eiffel Tower", "Champs-Élysées", "Louvre Museum", "Seine River"],
    isAvailable: true,
    slug: "paris-luxury-boutique-hotel",
    rating: 4.7
  },
  {
    _id: "8",
    title: "Dubai Desert Resort",
    hotelLocation: "Dubai, UAE",
    description: "Luxurious desert resort offering traditional Arabian hospitality with modern amenities.",
    guest: 4,
    price: 350,
    country: "UAE",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Desert View", "Swimming Pool", "Spa", "Restaurant", "Camel Rides", "Free WiFi", "Parking"],
    nearArea: ["Dubai Desert", "Shopping Malls", "Heritage Village", "City Center"],
    isAvailable: true,
    slug: "dubai-desert-resort",
    rating: 4.6
  },
  {
    _id: "9",
    title: "New York Skyline Hotel",
    hotelLocation: "New York, USA",
    description: "Modern hotel with breathtaking views of Manhattan skyline and Central Park.",
    guest: 3,
    price: 320,
    country: "USA",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Skyline View", "Restaurant", "Free WiFi", "Fitness Center", "Business Center", "Concierge"],
    nearArea: ["Times Square", "Central Park", "Broadway", "5th Avenue"],
    isAvailable: true,
    slug: "new-york-skyline-hotel",
    rating: 4.8
  },
  {
    _id: "10",
    title: "Rome Historic Palace Hotel",
    hotelLocation: "Rome, Italy",
    description: "Historic palace converted into luxury hotel, blending ancient architecture with modern comfort.",
    guest: 2,
    price: 220,
    country: "Italy",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Historic Building", "Restaurant", "Free WiFi", "Spa", "Courtyard", "Concierge", "Bar"],
    nearArea: ["Colosseum", "Roman Forum", "Trevi Fountain", "Spanish Steps"],
    isAvailable: true,
    slug: "rome-historic-palace-hotel",
    rating: 4.7
  },
  {
    _id: "11",
    title: "Maldives Overwater Bungalow",
    hotelLocation: "Maldives",
    description: "Exclusive overwater bungalow with direct ocean access and private sun deck.",
    guest: 2,
    price: 550,
    country: "Maldives",
    images: [
      "https://images.unsplash.com/photo-1516496636080-14fb876e029d?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Overwater Villa", "Private Pool", "Beach Access", "Free WiFi", "Spa", "Restaurant", "Snorkeling"],
    nearArea: ["Coral Reef", "Private Beach", "Spa Island", "Water Sports Center"],
    isAvailable: true,
    slug: "maldives-overwater-bungalow",
    rating: 4.9
  },
  {
    _id: "12",
    title: "Swiss Alpine Chalet",
    hotelLocation: "Interlaken, Switzerland",
    description: "Traditional Swiss chalet with panoramic mountain views and cozy fireplace.",
    guest: 4,
    price: 280,
    country: "Switzerland",
    images: [
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Mountain View", "Fireplace", "Ski Storage", "Free WiFi", "Kitchen", "Balcony", "Parking"],
    nearArea: ["Jungfrau Mountain", "Lake Thun", "Ski Resorts", "Hiking Trails"],
    isAvailable: true,
    slug: "swiss-alpine-chalet",
    rating: 4.8
  },
  {
    _id: "13",
    title: "Bangkok City Center Hotel",
    hotelLocation: "Bangkok, Thailand",
    description: "Modern high-rise hotel in Bangkok's business district with rooftop infinity pool.",
    guest: 3,
    price: 140,
    country: "Thailand",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200"
    ],
    facilities: ["City View", "Infinity Pool", "Restaurant", "Free WiFi", "Spa", "Fitness Center", "Business Lounge"],
    nearArea: ["Sukhumvit Road", "Shopping Malls", "BTS Station", "Night Markets"],
    isAvailable: true,
    slug: "bangkok-city-center-hotel",
    rating: 4.5
  },
  {
    _id: "14",
    title: "Cape Town Waterfront Hotel",
    hotelLocation: "Cape Town, South Africa",
    description: "Luxury hotel at Victoria & Alfred Waterfront with Table Mountain views.",
    guest: 4,
    price: 240,
    country: "South Africa",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Harbor View", "Swimming Pool", "Restaurant", "Free WiFi", "Spa", "Fitness Center", "Concierge"],
    nearArea: ["V&A Waterfront", "Table Mountain", "Robben Island", "Cape Winelands"],
    isAvailable: true,
    slug: "cape-town-waterfront-hotel",
    rating: 4.7
  },
  {
    _id: "15",
    title: "Singapore Marina Bay Hotel",
    hotelLocation: "Singapore",
    description: "Iconic hotel with stunning views of Marina Bay and world-class amenities.",
    guest: 3,
    price: 380,
    country: "Singapore",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Infinity Pool", "Observation Deck", "Multiple Restaurants", "Free WiFi", "Casino", "Shopping Mall"],
    nearArea: ["Marina Bay Sands", "Gardens by the Bay", "Orchard Road", "Clarke Quay"],
    isAvailable: true,
    slug: "singapore-marina-bay-hotel",
    rating: 4.9
  },
  {
    _id: "16",
    title: "London Heritage Hotel",
    hotelLocation: "London, UK",
    description: "Elegant Victorian-era hotel with modern luxury in central London.",
    guest: 2,
    price: 290,
    country: "UK",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Historic Building", "Afternoon Tea", "Restaurant", "Free WiFi", "Concierge", "Bar", "Room Service"],
    nearArea: ["Buckingham Palace", "Hyde Park", "West End", "Oxford Street"],
    isAvailable: true,
    slug: "london-heritage-hotel",
    rating: 4.6
  },
  {
    _id: "17",
    title: "Rio de Janeiro Beach Hotel",
    hotelLocation: "Rio de Janeiro, Brazil",
    description: "Beachfront hotel with stunning views of Copacabana Beach and Sugarloaf Mountain.",
    guest: 4,
    price: 210,
    country: "Brazil",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Beachfront", "Swimming Pool", "Restaurant", "Free WiFi", "Fitness Center", "Bar", "Beach Service"],
    nearArea: ["Copacabana Beach", "Sugarloaf Mountain", "Christ the Redeemer", "Ipanema"],
    isAvailable: true,
    slug: "rio-de-janeiro-beach-hotel",
    rating: 4.5
  },
  {
    _id: "18",
    title: "Vancouver Mountain Resort",
    hotelLocation: "Vancouver, Canada",
    description: "Year-round mountain resort with access to skiing in winter and hiking in summer.",
    guest: 4,
    price: 260,
    country: "Canada",
    images: [
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Mountain View", "Ski-in/Ski-out", "Hot Tub", "Free WiFi", "Restaurant", "Spa", "Ski Storage"],
    nearArea: ["Whistler Blackcomb", "Grouse Mountain", "Stanley Park", "Capilano Suspension Bridge"],
    isAvailable: true,
    slug: "vancouver-mountain-resort",
    rating: 4.7
  },
  {
    _id: "19",
    title: "Phuket Cliffside Resort",
    hotelLocation: "Phuket, Thailand",
    description: "Luxury resort perched on cliffs overlooking the Andaman Sea with private beaches.",
    guest: 4,
    price: 320,
    country: "Thailand",
    images: [
      "https://images.unsplash.com/photo-1516496636080-14fb876e029d?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Cliffside View", "Private Beach", "Infinity Pool", "Spa", "Multiple Restaurants", "Free WiFi"],
    nearArea: ["Patong Beach", "Phi Phi Islands", "Old Town", "Big Buddha"],
    isAvailable: true,
    slug: "phuket-cliffside-resort",
    rating: 4.8
  },
  {
    _id: "20",
    title: "Venice Canal View Hotel",
    hotelLocation: "Venice, Italy",
    description: "Historic hotel with rooms overlooking Venetian canals and gondola service.",
    guest: 2,
    price: 340,
    country: "Italy",
    images: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Canal View", "Gondola Service", "Restaurant", "Free WiFi", "Courtyard", "Concierge", "Bar"],
    nearArea: ["St. Mark's Square", "Grand Canal", "Rialto Bridge", "Doge's Palace"],
    isAvailable: true,
    slug: "venice-canal-view-hotel",
    rating: 4.6
  },
  {
    _id: "21",
    title: "Marrakech Riad Hotel",
    hotelLocation: "Marrakech, Morocco",
    description: "Traditional Moroccan riad with courtyard garden, fountain, and rooftop terrace.",
    guest: 3,
    price: 180,
    country: "Morocco",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Traditional Riad", "Courtyard Garden", "Rooftop Terrace", "Restaurant", "Free WiFi", "Spa", "Hammam"],
    nearArea: ["Jemaa el-Fnaa", "Medina", "Koutoubia Mosque", "Majorelle Garden"],
    isAvailable: true,
    slug: "marrakech-riad-hotel",
    rating: 4.5
  },
  {
    _id: "22",
    title: "Santorini Cliff Hotel",
    hotelLocation: "Santorini, Greece",
    description: "White-washed hotel on Santorini cliffs with caldera views and infinity pools.",
    guest: 2,
    price: 420,
    country: "Greece",
    images: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Caldera View", "Infinity Pool", "Private Balcony", "Restaurant", "Free WiFi", "Spa", "Sunset Views"],
    nearArea: ["Oia Village", "Fira Town", "Red Beach", "Ancient Thera"],
    isAvailable: true,
    slug: "santorini-cliff-hotel",
    rating: 4.9
  },
  {
    _id: "23",
    title: "Kyoto Ryokan Inn",
    hotelLocation: "Kyoto, Japan",
    description: "Traditional Japanese ryokan with tatami rooms, kaiseki meals, and hot spring baths.",
    guest: 2,
    price: 240,
    country: "Japan",
    images: [
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Tatami Rooms", "Onsen (Hot Spring)", "Kaiseki Dining", "Japanese Garden", "Free WiFi", "Yukata Rental"],
    nearArea: ["Kinkaku-ji Temple", "Gion District", "Arashiyama Bamboo Grove", "Fushimi Inari Shrine"],
    isAvailable: true,
    slug: "kyoto-ryokan-inn",
    rating: 4.8
  },
  {
    _id: "24",
    title: "Hawaii Beachfront Resort",
    hotelLocation: "Maui, Hawaii",
    description: "Tropical paradise resort with private beach, luau shows, and oceanfront villas.",
    guest: 4,
    price: 480,
    country: "USA",
    images: [
      "https://images.unsplash.com/photo-1516496636080-14fb876e029d?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200"
    ],
    facilities: ["Beachfront", "Multiple Pools", "Luau Shows", "Spa", "Golf Course", "Free WiFi", "Kids Club"],
    nearArea: ["Wailea Beach", "Haleakalā National Park", "Road to Hana", "Lahaina Town"],
    isAvailable: true,
    slug: "hawaii-beachfront-resort",
    rating: 4.7
  }
];

export default hotels;