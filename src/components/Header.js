import React, { useState } from 'react';
import { FaSearch, FaRegBell } from 'react-icons/fa';
import { HiOutlineMenu } from "react-icons/hi";
import { useDispatch } from 'react-redux';
import { logout } from '../redux/user-slice';
import { useNavigate } from 'react-router-dom';
// import { FaBell } from 'react-icons/fa';

const Header = ({ onSidebarToggle }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Handle search functionality here
    console.log('Search query:', searchQuery);
  };

  const handleNotificationClick = () => {
    // Handle notification functionality here
    console.log('Notifications clicked');
  };

  const handleUserClick = () => {
    // Handle user profile functionality here
    console.log('User profile clicked');
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="dashboard-header bg-white border-bottom" style={{ minHeight: 64 }}>
      <div className="container-fluid px-3">
        <div className="d-flex align-items-center w-100 justify-content-between" style={{ minHeight: 64 }}>
          {/* Brand or Hamburger on mobile */}
          <div className="d-flex align-items-center flex-shrink-0">
            {/* Hamburger menu for mobile */}
            <button
              className="btn d-md-none me-2 p-0 border-0 bg-transparent"
              type="button"
              aria-label="Open sidebar menu"
              onClick={onSidebarToggle}
              style={{ fontSize: 28, color: '#6c757d' }}
            >
              <HiOutlineMenu />
            </button>
            <span className="fw-bold" style={{ fontSize: 28 }}>
              CRM
            </span>
          </div>

          {/* Desktop: Search bar, bell, avatar, logout (right-aligned) */}
          <form
            onSubmit={handleSearchSubmit}
            className="d-none d-md-block me-3"
            style={{ maxWidth: 250 }}
          >
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3" style={{ color: '#a0a3bd', fontSize: 18 }}>
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control ps-5 border-0"
                placeholder="Search"
                value={searchQuery}
                onChange={handleSearchChange}
                style={{
                  background: '#fafaff',
                  borderRadius: '12px',
                  height: 44,
                  boxShadow: '0 0 0 1px #ececf1',
                  fontSize: 16
                }}
              />
            </div>
          </form>

          {/* Desktop actions */}
          <div className="d-none d-md-flex align-items-center gap-3 flex-shrink-0">
            <button
              className="btn p-0 d-flex align-items-center justify-content-center border-0 bg-transparent"
              style={{ width: 44, height: 44, borderRadius: 12, boxShadow: '0 0 0 1px #ececf1' }}
              onClick={handleNotificationClick}
              aria-label="View notifications"
            >
              <FaRegBell style={{ color: '#6f42c1', fontSize: 20 }} />
            </button>
            <button
              className="btn d-flex align-items-center justify-content-center p-0 border-0"
              style={{ width: 44, height: 44, borderRadius: '50%', background: '#6f42c1' }}
              onClick={handleUserClick}
              aria-label="User profile"
            >
              <span className="fw-bold text-white" style={{ fontSize: 20 }}>A</span>
            </button>
            <button
              className="btn btn-outline-secondary ms-2"
              style={{ borderRadius: 12, fontWeight: 500 }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          {/* Mobile actions: bell, avatar, logout in a row, right-aligned */}
          <div className="d-flex d-md-none align-items-center gap-2 ms-auto">
            <button
              className="btn p-0 d-flex align-items-center justify-content-center border-0 bg-transparent"
              style={{ width: 36, height: 36, borderRadius: 10, boxShadow: '0 0 0 1px #ececf1' }}
              onClick={handleNotificationClick}
              aria-label="View notifications"
            >
              <FaRegBell style={{ color: '#6f42c1', fontSize: 18 }} />
            </button>
            <button
              className="btn d-flex align-items-center justify-content-center p-0 border-0"
              style={{ width: 36, height: 36, borderRadius: '50%', background: '#6f42c1' }}
              onClick={handleUserClick}
              aria-label="User profile"
            >
              <span className="fw-bold text-white" style={{ fontSize: 16 }}>A</span>
            </button>
            <button
              className="btn btn-outline-secondary"
              style={{ borderRadius: 10, fontWeight: 500, padding: '2px 10px', fontSize: 14 }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
        {/* Mobile search bar below header row */}
        <form
          onSubmit={handleSearchSubmit}
          className="d-md-none mt-2"
        >
          <div className="position-relative pb-3">
            <span className="position-absolute top-50 start-0 translate-middle-y ps-3" style={{ color: '#a0a3bd', fontSize: 18 }}>
              <FaSearch />
            </span>
            <input
              type="text"
              className="form-control ps-5 border-0"
              placeholder="Search"
              value={searchQuery}
              onChange={handleSearchChange}
              style={{
                background: '#fafaff',
                borderRadius: '12px',
                height: 44,
                boxShadow: '0 0 0 1px #ececf1',
                fontSize: 16
              }}
            />
          </div>
        </form>
      </div>
    </header>
  );
};

export default Header; 