import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { 
  FiCalendar, 
  FiHome, 
  FiUser, 
  FiDollarSign, 
  FiEye, 
  FiTrash2, 
  FiCheck, 
  FiX,
  FiRefreshCw,
  FiMail,
  FiPhone
} from "react-icons/fi";

const AllOrders = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState({});
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const auth = JSON.parse(localStorage.getItem("auth"));
      const token = auth?.token;

      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/api/bookings/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      if (response.data.success) {
        setBookings(response.data.bookings);
        
        // Initialize status selections
        const statusSelections = {};
        response.data.bookings.forEach(booking => {
          statusSelections[booking._id] = booking.status;
        });
        setSelectedStatus(statusSelections);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
      toast.error(error.response?.data?.message || "Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (bookingId) => {
    try {
      const auth = JSON.parse(localStorage.getItem("auth"));
      const token = auth?.token;

      await axios.put(
        `${import.meta.env.VITE_BASE_URL}/api/bookings/${bookingId}/status`,
        { status: selectedStatus[bookingId] },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Booking status updated successfully");
      fetchBookings();
    } catch (error) {
      console.error("Error updating booking status:", error);
      toast.error("Failed to update booking status");
    }
  };

  const deleteBooking = async (bookingId) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        const auth = JSON.parse(localStorage.getItem("auth"));
        const token = auth?.token;

        await axios.delete(
          `${import.meta.env.VITE_BASE_URL}/api/bookings/${bookingId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.success("Booking deleted successfully");
        fetchBookings();
        if (selectedBooking?._id === bookingId) {
          setSelectedBooking(null);
          setIsModalOpen(false);
        }
      } catch (error) {
        console.error("Error deleting booking:", error);
        toast.error("Failed to delete booking");
      }
    }
  };

  const openBookingModal = (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmed":
        return <FiCheck className="text-green-600" />;
      case "pending":
        return <FiRefreshCw className="text-yellow-600" />;
      case "cancelled":
        return <FiX className="text-red-600" />;
      default:
        return <FiCalendar className="text-gray-600" />;
    }
  };

  const calculateNights = (checkIn, checkOut) => {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const timeDiff = checkOutDate - checkInDate;
    return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="flex ml-16 mt-8">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex ml-16 mt-8">
      <Navbar />
      <div className="flex flex-col w-[92%] p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">All Bookings</h1>
            <p className="text-gray-600 mt-1">
              Manage and track all hotel bookings from all users
            </p>
          </div>
          <button
            onClick={fetchBookings}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center"
          >
            <FiRefreshCw className="mr-2" />
            Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg mr-4">
                <FiCalendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                <p className="text-2xl font-bold text-gray-800">{bookings.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg mr-4">
                <FiCheck className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Confirmed</p>
                <p className="text-2xl font-bold text-gray-800">
                  {bookings.filter(b => b.status === "confirmed").length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg mr-4">
                <FiRefreshCw className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-800">
                  {bookings.filter(b => b.status === "pending").length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 rounded-lg mr-4">
                <FiX className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Cancelled</p>
                <p className="text-2xl font-bold text-gray-800">
                  {bookings.filter(b => b.status === "cancelled").length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Booking Details
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hotel
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stay Details
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {bookings.map((booking) => {
                  const nights = calculateNights(booking.checkInDate, booking.checkOutDate);
                  return (
                    <tr key={booking._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          #{booking._id.substring(0, 8)}...
                        </div>
                        <div className="text-sm text-gray-500">
                          {new Date(booking.createdAt).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {booking.transactionId}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {booking.customerDetails?.name}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <FiMail className="h-3 w-3 mr-1" />
                          {booking.customerDetails?.email}
                        </div>
                        {booking.customerDetails?.phone && (
                          <div className="text-sm text-gray-500 flex items-center">
                            <FiPhone className="h-3 w-3 mr-1" />
                            {booking.customerDetails.phone}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {booking.post?.title || "Hotel Booking"}
                        </div>
                        <div className="text-sm text-gray-500">
                          {booking.post?.hotelLocation || "Location not specified"}
                        </div>
                        <div className="text-xs text-gray-400">
                          {booking.post?.country || ""}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {nights} night{nights > 1 ? 's' : ''}
                        </div>
                        <div className="text-sm text-gray-500">
                          {booking.checkInDate && new Date(booking.checkInDate).toLocaleDateString()} 
                          {" to "}
                          {booking.checkOutDate && new Date(booking.checkOutDate).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-400">
                          {booking.guests} guest{booking.guests > 1 ? 's' : ''}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          ${booking.totalAmount}
                        </div>
                        <div className={`text-xs px-2 inline-flex rounded-full ${
                          booking.paymentStatus === "paid" 
                            ? "bg-green-100 text-green-800" 
                            : "bg-yellow-100 text-yellow-800"
                        }`}>
                          {booking.paymentStatus}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
                          value={selectedStatus[booking._id] || booking.status}
                          onChange={(e) => {
                            setSelectedStatus({
                              ...selectedStatus,
                              [booking._id]: e.target.value
                            });
                          }}
                          className="block w-full pl-3 pr-10 py-2 text-sm border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md bg-white"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button
                          onClick={() => updateBookingStatus(booking._id)}
                          className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50"
                          title="Update Status"
                        >
                          <FiCheck className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => openBookingModal(booking)}
                          className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50"
                          title="View Details"
                        >
                          <FiEye className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => deleteBooking(booking._id)}
                          className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50"
                          title="Delete"
                        >
                          <FiTrash2 className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {bookings.length === 0 && (
            <div className="text-center py-12">
              <FiCalendar className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No bookings found</h3>
              <p className="mt-1 text-sm text-gray-500">
                There are no bookings in the system yet.
              </p>
            </div>
          )}
        </div>

        {/* Booking Details Modal */}
        {isModalOpen && selectedBooking && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Booking Details</h2>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-lg mr-4">
                      <FiCalendar className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Booking ID</p>
                      <p className="text-lg font-semibold">{selectedBooking._id}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(selectedBooking.createdAt).toLocaleString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-lg mr-4">
                      <FiHome className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Hotel Information</p>
                      <p className="text-lg font-semibold">
                        {selectedBooking.post?.title || "Hotel Booking"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {selectedBooking.post?.hotelLocation || "Location not specified"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {selectedBooking.post?.country || ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-lg mr-4">
                      <FiUser className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Guest Information</p>
                      <p className="text-lg font-semibold">{selectedBooking.customerDetails?.name}</p>
                      <p className="text-sm text-gray-500 flex items-center">
                        <FiMail className="mr-1" /> {selectedBooking.customerDetails?.email}
                      </p>
                      {selectedBooking.customerDetails?.phone && (
                        <p className="text-sm text-gray-500 flex items-center">
                          <FiPhone className="mr-1" /> {selectedBooking.customerDetails.phone}
                        </p>
                      )}
                      {selectedBooking.customerDetails?.address && (
                        <p className="text-sm text-gray-500">
                          {selectedBooking.customerDetails.address.line1}, {selectedBooking.customerDetails.address.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-lg mr-4">
                      <FiDollarSign className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Booking Details</p>
                      <p className="text-lg font-semibold">${selectedBooking.totalAmount}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(selectedBooking.status)}`}>
                          {getStatusIcon(selectedBooking.status)}
                          <span className="ml-1">{selectedBooking.status}</span>
                        </span>
                        <span className="text-sm text-gray-500">
                          {selectedBooking.guests} guest{selectedBooking.guests > 1 ? 's' : ''}
                        </span>
                        <span className="text-sm text-gray-500">
                          {calculateNights(selectedBooking.checkInDate, selectedBooking.checkOutDate)} night(s)
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        {selectedBooking.checkInDate && new Date(selectedBooking.checkInDate).toLocaleDateString()} - {selectedBooking.checkOutDate && new Date(selectedBooking.checkOutDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Transaction ID: {selectedBooking.transactionId}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <select
                    value={selectedStatus[selectedBooking._id] || selectedBooking.status}
                    onChange={(e) => {
                      setSelectedStatus({
                        ...selectedStatus,
                        [selectedBooking._id]: e.target.value
                      });
                    }}
                    className="block pl-3 pr-10 py-2 text-sm border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md bg-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <button
                    onClick={() => {
                      updateBookingStatus(selectedBooking._id);
                      setIsModalOpen(false);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
                  >
                    <FiCheck className="mr-2" />
                    Update Status
                  </button>
                  <button
                    onClick={() => deleteBooking(selectedBooking._id)}
                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center"
                  >
                    <FiTrash2 className="mr-2" />
                    Delete Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllOrders;