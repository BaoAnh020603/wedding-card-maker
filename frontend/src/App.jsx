import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PremiumProvider } from './context/PremiumContext';
import { StripeProvider } from './context/StripeContext';

// Components
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import TemplateList from './components/Templates/TemplateList';
import CardEditor from './components/Editor/CardEditor';
import MyCards from './components/Dashboard/MyCards';
import PaymentSuccess from './components/Payment/PaymentSuccess';
import PaymentCancel from './components/Payment/PaymentCancel';
import BillingSettings from './components/Settings/BillingSettings';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Public Route Component
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/templates" />;
};

function AppContent() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } 
          />

          {/* Payment Routes */}
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/cancel" element={<PaymentCancel />} />

          {/* Protected Routes */}
          <Route 
            path="/templates" 
            element={
              <ProtectedRoute>
                <TemplateList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/editor/:templateId" 
            element={
              <ProtectedRoute>
                <CardEditor />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/editor/card/:cardId" 
            element={
              <ProtectedRoute>
                <CardEditor />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/my-cards" 
            element={
              <ProtectedRoute>
                <MyCards />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/settings/billing" 
            element={
              <ProtectedRoute>
                <BillingSettings />
              </ProtectedRoute>
            } 
          />

          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <PremiumProvider>
        <StripeProvider>
          <AppContent />
        </StripeProvider>
      </PremiumProvider>
    </AuthProvider>
  );
}

export default App;