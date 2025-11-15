import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const PremiumContext = createContext(null);

export const PremiumProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [premiumStatus, setPremiumStatus] = useState({
    isPremium: false,
    subscription: null,
    loading: true
  });

  useEffect(() => {
    if (isAuthenticated) {
      loadPremiumStatus();
    } else {
      setPremiumStatus({ isPremium: false, subscription: null, loading: false });
    }
  }, [isAuthenticated]);

  const loadPremiumStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/premium/status`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      
      setPremiumStatus({
        isPremium: response.data.isPremium,
        subscription: response.data.subscription,
        premiumExpiry: response.data.premiumExpiry,
        loading: false
      });
    } catch (error) {
      console.error('Load premium status error:', error);
      setPremiumStatus({ isPremium: false, subscription: null, loading: false });
    }
  };

  const value = {
    ...premiumStatus,
    refreshPremiumStatus: loadPremiumStatus
  };

  return <PremiumContext.Provider value={value}>{children}</PremiumContext.Provider>;
};

export const usePremium = () => {
  const context = useContext(PremiumContext);
  if (!context) {
    throw new Error('usePremium must be used within PremiumProvider');
  }
  return context;
};