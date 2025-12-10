import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import RelatedProduct from "./RelatedProduct";
import Spinner from "../Spinner";
import { useCart } from "../../context/Cart";
import { toast } from "react-toastify";
import { useAuth } from "../../context/UserContext";
import { useBook } from "../../context/Booking";
import hotels from "../../data/hotels"; 

const Product = () => {
  const params = useParams();
  const [postDetails, setPostDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [cart, setCart] = useCart();
  const navigate = useNavigate();
  const [auth] = useAuth();
  const [booking, setBooking] = useBook();
  const [bookingDates, setBookingDates] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1
  });

  const handleCheckIn = () => {
    if (!auth?.token) {
      toast.error("Authentication required to proceed!");
      return navigate("/login");
    }

    if (!bookingDates.checkIn || !bookingDates.checkOut) {
      toast.error("Please select check-in and check-out dates");
      return;
    }

    navigate("/payment", {
      state: {
        price: calculateTotal(),
        product: postDetails?.title,
        postId: postDetails?._id,
        checkInDate: bookingDates.checkIn,
        checkOutDate: bookingDates.checkOut,
        guests: bookingDates.guests
      },
    });
  };

  useEffect(() => {
    if (params?.slug) getPostBySlug();
  }, [params?.slug]);

  const getPostBySlug = async () => {
    try {
      // Find the hotel from imported hotels data
      const product = hotels.find(hotel => hotel.slug === params.slug);
      if (product) {
        setPostDetails(product);
        
        // Get related hotels (same country, different hotel)
        const related = hotels.filter(
          hotel => hotel.country === product.country && hotel.slug !== product.slug
        ).slice(0, 3);
        setRelatedProducts(related);
      } else {
        console.error("Hotel not found");
        toast.error("Hotel not found");
      }
    } catch (error) {
      console.error("Error fetching post details:", error.message);
      toast.error("Error loading hotel details");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    setCart([...cart, postDetails]);
    localStorage.setItem("cart", JSON.stringify([...cart, postDetails]));
    toast.success("Item Added to wishlist");
  };

  const getNights = () => {
    if (!bookingDates.checkIn || !bookingDates.checkOut) return 1;
    const checkIn = new Date(bookingDates.checkIn);
    const checkOut = new Date(bookingDates.checkOut);
    return Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    if (!postDetails) return 0;
    
    const nights = getNights();
    const basePrice = postDetails.price || 0;
    const guestCharge = Math.max(0, bookingDates.guests - 2) * 15; // $15 per extra guest beyond 2
    
    const subtotal = (basePrice + guestCharge) * nights;
    return subtotal;
  };

  const calculateBaseAmount = () => {
    if (!postDetails) return 0;
    const nights = getNights();
    return (postDetails.price || 0) * nights;
  };

  const calculateGuestSurcharge = () => {
    const nights = getNights();
    const guestSurcharge = Math.max(0, bookingDates.guests - 2) * 15; // $15 per extra guest
    return guestSurcharge * nights;
  };

  // Get tomorrow's date for minimum check-out
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Handle date changes
  const handleCheckInChange = (e) => {
    const newCheckIn = e.target.value;
    setBookingDates({
      ...bookingDates,
      checkIn: newCheckIn,
      // If check-out is before new check-in, reset check-out
      checkOut: bookingDates.checkOut && new Date(bookingDates.checkOut) <= new Date(newCheckIn) ? "" : bookingDates.checkOut
    });
  };

  const handleCheckOutChange = (e) => {
    setBookingDates({
      ...bookingDates,
      checkOut: e.target.value
    });
  };

  const handleGuestsChange = (e) => {
    setBookingDates({
      ...bookingDates,
      guests: parseInt(e.target.value, 10)
    });
  };

  if (loading) {
    return (
      <div className="p-8">
        <Spinner />
      </div>
    );
  }

  if (!postDetails) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Hotel not found</h2>
        <button 
          onClick={() => navigate("/search")}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Browse Hotels
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Images Section */}
          <div className="lg:w-1/2">
            <div className="flex flex-col space-y-4">
              {postDetails.images?.length > 0 && (
                <>
                  <div className="relative overflow-hidden rounded-xl shadow-lg">
                    <img
                      src={postDetails.images[0]}
                      alt="Main Image"
                      className="w-full h-64 md:h-80 lg:h-96 object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {postDetails.images.slice(1).map((img, idx) => (
                      <div key={idx} className="relative overflow-hidden rounded-lg shadow-md">
                        <img
                          src={img}
                          alt={`Additional Image ${idx + 1}`}
                          className="w-full h-32 md:h-40 object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-xl shadow-lg p-5 md:p-6">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                {postDetails.title}
              </h1>
              <div className="flex items-center space-x-2 text-yellow-500 mb-4">
                <FaStar className="text-lg md:text-xl" />
                <span className="text-lg md:text-xl font-semibold">{postDetails.rating || 4.5}</span>
                <span className="text-sm md:text-base text-gray-500">({postDetails.rating ? Math.round(postDetails.rating * 200) : 1200} Reviews)</span>
              </div>
              <div className="flex items-center text-gray-600 mb-4">
                <MdLocationOn className="text-lg md:text-xl mr-2" />
                <span className="text-sm md:text-base">{postDetails.hotelLocation}</span>
              </div>
              <div className="mb-6">
                <span className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm font-medium">
                  {postDetails.country}
                </span>
              </div>

              {/* Booking Form */}
              <div className="bg-gradient-to-br from-gray-50 to-white p-5 md:p-6 rounded-xl mb-6 border border-gray-100 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Book Your Stay</h3>
                
                {/* Date Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Check-in Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={bookingDates.checkIn}
                        onChange={handleCheckInChange}
                        className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all cursor-pointer hover:border-blue-400"
                        min={new Date().toISOString().split('T')[0]}
                        style={{ colorScheme: 'light' }}
                      />
                      <div className="absolute right-3 top-3 text-gray-400 pointer-events-none">
                        📅
                      </div>
                    </div>
                    {bookingDates.checkIn && (
                      <p className="text-xs text-gray-500">
                        Selected: {new Date(bookingDates.checkIn).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Check-out Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={bookingDates.checkOut}
                        onChange={handleCheckOutChange}
                        className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all cursor-pointer hover:border-blue-400"
                        min={bookingDates.checkIn || getTomorrowDate()}
                        style={{ colorScheme: 'light' }}
                      />
                      <div className="absolute right-3 top-3 text-gray-400 pointer-events-none">
                        📅
                      </div>
                    </div>
                    {bookingDates.checkOut && (
                      <p className="text-xs text-gray-500">
                        Selected: {new Date(bookingDates.checkOut).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </p>
                    )}
                  </div>
                </div>

                {/* Guests Selection */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Guests
                  </label>
                  <div className="relative">
                    <select
                      value={bookingDates.guests}
                      onChange={handleGuestsChange}
                      className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none appearance-none cursor-pointer hover:border-blue-400"
                    >
                      {[1,2,3,4,5,6].map(num => (
                        <option key={num} value={num} className="text-gray-900 bg-white">
                          {num} Guest{num > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-3 text-gray-400 pointer-events-none">
                      👥
                    </div>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="bg-white p-4 md:p-5 rounded-xl border border-gray-200 mb-5 shadow-sm">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">
                        ${postDetails.price} x {getNights()} night{getNights() !== 1 ? 's' : ''}
                      </span>
                      <span className="font-semibold text-gray-800">${calculateBaseAmount()}</span>
                    </div>
                    
                    {bookingDates.guests > 2 && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">
                          Extra guest charge ({Math.max(0, bookingDates.guests - 2)} guest{Math.max(0, bookingDates.guests - 2) !== 1 ? 's' : ''} x $15 x {getNights()} night{getNights() !== 1 ? 's' : ''})
                        </span>
                        <span className="font-semibold text-gray-800">+${calculateGuestSurcharge()}</span>
                      </div>
                    )}
                    
                    <div className="border-t border-gray-200 pt-3 mt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-800">Total:</span>
                        <span className="text-xl font-bold text-blue-600">${calculateTotal()}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Includes all taxes and fees
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3.5 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2"
                    onClick={handleCheckIn}
                  >
                    <span>Book Now</span>
                    <span>→</span>
                  </button>
                  <button
                    className="px-6 py-3.5 bg-white text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all border border-gray-300 shadow-sm hover:shadow flex items-center justify-center gap-2"
                    onClick={handleAddToCart}
                  >
                    <span>❤️</span>
                    <span>Wishlist</span>
                  </button>
                </div>
              </div>

              {/* Hotel Description */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Overview</h2>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">{postDetails.description}</p>
              </div>

              {/* Facilities & Nearby Areas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">Facilities</h2>
                  <ul className="space-y-2.5">
                    {postDetails.facilities?.map((facility, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></span>
                        <span className="text-sm md:text-base">{facility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">Nearby Areas</h2>
                  <ul className="space-y-2.5">
                    {postDetails.nearArea?.map((area, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></span>
                        <span className="text-sm md:text-base">{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Hotels */}
        {relatedProducts.length > 0 && (
          <div className="mt-10 md:mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">You may also like:</h2>
            <RelatedProduct relatedProducts={relatedProducts} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;