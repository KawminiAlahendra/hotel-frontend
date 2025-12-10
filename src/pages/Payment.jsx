import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useBook } from "../context/Booking";
import { useAuth } from "../context/UserContext";
import { toast } from "react-toastify";
import { FiUser, FiMail, FiPhone } from "react-icons/fi"; // Removed unused icons

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [book, setBook] = useBook();
  const [auth] = useAuth();
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0);
  const [title, setTitle] = useState("");
  const [postId, setPostId] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerAddress: {
      line1: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    }
  });

  useEffect(() => {
    if (location?.state) {
      setAmount(location.state.price || 0);
      setTitle(location.state.product || "Product");
      setPostId(location.state.postId || "");
      setCheckInDate(location.state.checkInDate || "");
      setCheckOutDate(location.state.checkOutDate || "");
      setGuests(location.state.guests || 1);
      if (auth.user?.name) {
        setFormData(prev => ({
          ...prev,
          customerName: auth.user.name,
          customerEmail: auth.user.email
        }));
      }
    }
  }, [location, auth.user]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.customerName.trim()) newErrors.customerName = "Required";
    if (!formData.customerEmail.trim()) newErrors.customerEmail = "Required";
    if (!formData.customerPhone.trim()) newErrors.customerPhone = "Required";
    if (!formData.customerAddress.line1.trim()) newErrors.line1 = "Required";
    if (!formData.customerAddress.city.trim()) newErrors.city = "Required";
    if (!formData.customerAddress.country.trim()) newErrors.country = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const bookingData = {
        postId: postId,
        checkInDate: checkInDate,
        checkOutDate: checkOutDate,
        totalAmount: amount,
        guests: guests,
        customerDetails: {
          name: formData.customerName,
          email: formData.customerEmail,
          phone: formData.customerPhone,
          address: formData.customerAddress
        }
      };

      console.log("Sending booking data:", bookingData);

      const bookingResponse = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/bookings`,
        bookingData,
        { 
          headers: { 
            Authorization: `Bearer ${auth.token}`,
            'Content-Type': 'application/json'
          } 
        }
      );
      
      if (bookingResponse.data.success) {
        const updatedBooking = [
          ...book,
          { 
            title, 
            amount, 
            customerName: formData.customerName,
            customerEmail: formData.customerEmail,
            postId: postId,
            checkInDate: checkInDate,
            checkOutDate: checkOutDate,
            guests: guests,
            transactionId: bookingResponse.data.booking.transactionId,
            bookingDate: new Date().toISOString()
          },
        ];
        setBook(updatedBooking);
        localStorage.setItem("booking", JSON.stringify(updatedBooking));
        toast.success("Booking completed successfully!"); // No email reference
        navigate("/user/your-order");
      }
    } catch (error) {
      console.error("Booking error:", error);
      const errorMessage = error.response?.data?.message || 
        (error.response?.status === 401 ? "Session expired. Please login again." : 
         error.response?.status === 404 ? "Hotel not found." : 
         "An error occurred. Please try again.");
      toast.error(errorMessage);
      if (error.response?.status === 401) navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-5 text-white">
          <h1 className="text-xl font-bold">Complete Booking</h1>
          <p className="text-sm opacity-90">Secure booking confirmation</p>
        </div>

        <div className="p-5 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-medium text-gray-800">{title}</h3>
              <p className="text-xs text-gray-500">Hotel booking</p>
              <p className="text-xs text-gray-500 mt-1">
                {checkInDate} to {checkOutDate} • {guests} Guest{guests > 1 ? 's' : ''}
              </p>
            </div>
            <div className="text-lg font-semibold text-blue-600">
              ${amount}
            </div>
          </div>
        </div>

        <form onSubmit={handlePayment} className="p-5">
          <div className="mb-6">
            <h2 className="text-md font-semibold text-gray-800 mb-3 flex items-center">
              <FiUser className="mr-2 text-blue-500" /> Personal Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              <div>
                <label htmlFor="customerName" className="block text-xs font-medium text-gray-600 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    id="customerName"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    className={`w-full pl-9 pr-3 py-2 text-sm rounded border bg-white ${errors.customerName ? 'border-red-300' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500`}
                    placeholder="John Doe"
                  />
                </div>
                {errors.customerName && <p className="mt-1 text-xs text-red-500">{errors.customerName}</p>}
              </div>
              
              <div>
                <label htmlFor="customerEmail" className="block text-xs font-medium text-gray-600 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    id="customerEmail"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleInputChange}
                    className={`w-full pl-9 pr-3 py-2 text-sm rounded border bg-white ${errors.customerEmail ? 'border-red-300' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500`}
                    placeholder="john@example.com"
                  />
                </div>
                {errors.customerEmail && <p className="mt-1 text-xs text-red-500">{errors.customerEmail}</p>}
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="customerPhone" className="block text-xs font-medium text-gray-600 mb-1">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FiPhone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="tel"
                  id="customerPhone"
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleInputChange}
                  className={`w-full pl-9 pr-3 py-2 text-sm rounded border bg-white ${errors.customerPhone ? 'border-red-300' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="+1 234 567 8900"
                />
              </div>
              {errors.customerPhone && <p className="mt-1 text-xs text-red-500">{errors.customerPhone}</p>}
            </div>
            
            <div className="mb-3">
              <label htmlFor="line1" className="block text-xs font-medium text-gray-600 mb-1">
                Street Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="line1"
                name="customerAddress.line1"
                value={formData.customerAddress.line1}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 text-sm rounded border bg-white ${errors.line1 ? 'border-red-300' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500`}
                placeholder="123 Main St"
              />
              {errors.line1 && <p className="mt-1 text-xs text-red-500">{errors.line1}</p>}
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label htmlFor="city" className="block text-xs font-medium text-gray-600 mb-1">
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="city"
                  name="customerAddress.city"
                  value={formData.customerAddress.city}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 text-sm rounded border bg-white ${errors.city ? 'border-red-300' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="New York"
                />
                {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city}</p>}
              </div>
              
              <div>
                <label htmlFor="state" className="block text-xs font-medium text-gray-600 mb-1">
                  State/Province
                </label>
                <input
                  type="text"
                  id="state"
                  name="customerAddress.state"
                  value={formData.customerAddress.state}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-sm rounded border border-gray-300 bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Western Province"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="postalCode" className="block text-xs font-medium text-gray-600 mb-1">
                  ZIP/Postal Code
                </label>
                <input
                  type="text"
                  id="postalCode"
                  name="customerAddress.postalCode"
                  value={formData.customerAddress.postalCode}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 text-sm rounded border border-gray-300 bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="10001"
                />
              </div>
              
              <div>
                <label htmlFor="country" className="block text-xs font-medium text-gray-600 mb-1">
                  Country <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="country"
                  name="customerAddress.country"
                  value={formData.customerAddress.country}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 text-sm rounded border bg-white ${errors.country ? 'border-red-300' : 'border-gray-300'} focus:ring-1 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Sri Lanka"
                />
                {errors.country && <p className="mt-1 text-xs text-red-500">{errors.country}</p>}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 px-4 rounded font-medium text-white transition-colors flex items-center justify-center ${
              loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              `Confirm Booking - $${amount}`
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Payment;