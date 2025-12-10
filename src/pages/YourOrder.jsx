import React, { useEffect, useState } from "react";
import { useAuth } from "../context/UserContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./User/Navbar";
import moment from "moment";

const YourOrder = () => {
  const [auth] = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchUserBookings = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/api/bookings/user-bookings`,
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );
      if (data.success) {
        setBookings(data.bookings);
      }
    } catch (error) {
      toast.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (auth?.token) fetchUserBookings();
  }, [auth?.token]);

  const handleCancelBooking = async (bookingId) => {
    try {
      const { data } = await axios.delete(
        `${import.meta.env.VITE_BASE_URL}/api/bookings/${bookingId}`,
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );
      if (data.success) {
        toast.success("Booking cancelled successfully");
        fetchUserBookings();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel booking");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row mt-6">
      <div className="lg:w-1/4 w-full ml-12">
        <Navbar />
      </div>
      <div className="lg:w-3/4 w-full p-4 lg:p-8 bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Bookings</h1>
        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div key={booking._id} className="bg-white shadow-lg rounded-lg p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {booking.post?.title || "Hotel Booking"}
                </h2>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  booking.status === "confirmed" 
                    ? "bg-green-100 text-green-800" 
                    : booking.status === "pending"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-red-100 text-red-800"
                }`}>
                  {booking.status}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-600">
                    <span className="font-medium">Location:</span> {booking.post?.hotelLocation || "Not specified"}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Check-in:</span> {moment(booking.checkInDate).format("MMMM Do YYYY")}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Check-out:</span> {moment(booking.checkOutDate).format("MMMM Do YYYY")}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">
                    <span className="font-medium">Guests:</span> {booking.guests}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Amount:</span> ${booking.totalAmount}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Email:</span> {booking.customerDetails?.email}
                  </p>
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => handleCancelBooking(booking._id)}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-600 text-lg mb-4">You have no bookings yet</p>
            <button
              onClick={() => navigate("/search")}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Browse Hotels
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default YourOrder;