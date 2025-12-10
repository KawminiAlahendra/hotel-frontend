import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { FiCalendar, FiHome, FiUser, FiDollarSign, FiEye, FiTrash2, FiCheck, FiRefreshCw } from "react-icons/fi";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState({});
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/api/bookings/all`
      );
      setBookings(response.data.bookings);
      
      // Initialize status selections
      const statusSelections = {};
      response.data.bookings.forEach(booking => {
        statusSelections[booking._id] = booking.status;
      });
      setSelectedStatus(statusSelections);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (bookingId) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_BASE_URL}/api/bookings/${bookingId}/status`,
        { status: selectedStatus[bookingId] }
      );
      toast.success("Booking status updated");
      fetchBookings();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update booking status");
    }
  };

  const deleteBooking = async (bookingId) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_BASE_URL}/api/bookings/${bookingId}`
      );
      toast.success("Booking deleted successfully");
      fetchBookings();
      if (selectedBooking?._id === bookingId) {
        setSelectedBooking(null);
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete booking");
    }
  };

  const openBookingModal = (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="flex ml-16 mt-8">
      <Navbar />
      <div className="flex flex-col w-[92%] p-8 relative bottom-7">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Bookings Management</h1>
          <button 
            onClick={fetchBookings}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
          >
            <FiRefreshCw className="mr-2" /> Refresh
          </button>
        </div>
        
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiCalendar className="mr-2" /> Booking ID
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiHome className="mr-2" /> Property
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiUser className="mr-2" /> Guest
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiDollarSign className="mr-2" /> Amount
                    </div>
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
                {bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div 
                        className="text-sm font-medium text-blue-600 cursor-pointer hover:underline"
                        onClick={() => openBookingModal(booking)}
                      >
                        {booking._id.substring(0, 8)}...
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(booking.bookingDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {booking.post?.title || "Deleted Property"}
                      </div>
                      <div className="text-sm text-gray-500">
                        {booking.post?.hotelLocation || ""}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {booking.user?.name || "Unknown User"}
                      </div>
                      <div className="text-sm text-gray-500">
                        {booking.customerDetails?.name || ""}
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
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button
                        onClick={() => updateBookingStatus(booking._id)}
                        className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50"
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
                ))}
              </tbody>
            </table>
          </div>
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
                        {new Date(selectedBooking.bookingDate).toLocaleString('en-US', {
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
                      <p className="text-sm font-medium text-gray-500">Property</p>
                      <p className="text-lg font-semibold">
                        {selectedBooking.post?.title || "Deleted Property"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {selectedBooking.post?.hotelLocation || ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-lg mr-4">
                      <FiUser className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Guest Information</p>
                      <p className="text-lg">{selectedBooking.customerDetails?.name}</p>
                      <p className="text-sm text-gray-500">
                        {selectedBooking.user?.email || ""}
                      </p>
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
                      <p className="text-sm font-medium text-gray-500">Payment Details</p>
                      <p className="text-lg font-semibold">${selectedBooking.totalAmount}</p>
                      <div className="flex items-center space-x-4">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          selectedBooking.paymentStatus === "paid" 
                            ? "bg-green-100 text-green-800" 
                            : "bg-yellow-100 text-yellow-800"
                        }`}>
                          {selectedBooking.paymentStatus}
                        </span>
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          selectedBooking.status === "completed" 
                            ? "bg-green-100 text-green-800" 
                            : selectedBooking.status === "cancelled"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                        }`}>
                          {selectedBooking.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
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
                    <option value="completed">Completed</option>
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

export default AdminBookings;