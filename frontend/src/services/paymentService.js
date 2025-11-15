import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const paymentService = {
  // Tạo Stripe Checkout Session
  createCheckoutSession: async (plan) => {
    try {
      const response = await axios.post(
        `${API_URL}/payment/create-checkout`,
        { plan },
        { headers: getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Tạo Portal Session
  createPortalSession: async () => {
    try {
      const response = await axios.post(
        `${API_URL}/payment/create-portal`,
        {},
        { headers: getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy lịch sử thanh toán
  getPaymentHistory: async () => {
    try {
      const response = await axios.get(
        `${API_URL}/payment/history`,
        { headers: getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};