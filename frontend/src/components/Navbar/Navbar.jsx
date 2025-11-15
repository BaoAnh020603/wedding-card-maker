import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Heart, LogOut, Home, LayoutTemplate, FolderHeart } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          <Heart size={28} fill="#d4af37" color="#d4af37" />
          <span>Wedding Cards</span>
        </Link>

        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              <Link to="/templates" className="nav-link">
                <LayoutTemplate size={20} />
                Mẫu thiệp
              </Link>
              <Link to="/my-cards" className="nav-link">
                <FolderHeart size={20} />
                Thiệp của tôi
              </Link>
              <div className="navbar-user">
                <span className="user-name">{user?.name}</span>
                <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                  <LogOut size={18} />
                  Đăng xuất
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Đăng nhập
              </Link>
              <Link to="/register" className="btn btn-primary">
                Đăng ký
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;