import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MdOutlineDashboard } from 'react-icons/md';
import { FaUserFriends } from 'react-icons/fa';
import { BsBriefcase, BsClipboardCheck } from 'react-icons/bs';
import { PiTicketLight } from 'react-icons/pi';

const Sidebar = ({ mobileOpen, onMobileClose }) => {
  const location = useLocation();

  const navItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: <MdOutlineDashboard />,
      bgColor: '#6f42c1'
    },
    {
      path: '/leads',
      label: 'Leads',
      icon: <FaUserFriends />,
      bgColor: '#e9ecef'
    },
    {
      path: '/companies',
      label: 'Companies',
      icon: <BsBriefcase />,
      bgColor: '#e9ecef'
    },
    {
      path: '/deals',
      label: 'Deals',
      icon: <BsClipboardCheck />,
      bgColor: '#e9ecef'
    },
    {
      path: '/tickets',
      label: 'Tickets',
      icon: <PiTicketLight />,
      bgColor: '#e9ecef'
    }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="bg-white border-end vh-100 position-fixed top-0 start-0 d-none d-md-flex flex-column align-items-center pt-4"
        style={{ width: 120, zIndex: 10, marginTop: '80px', transition: 'width 0.2s' }}
      >
        <nav className="nav flex-column w-100 align-items-center">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link d-flex flex-column align-items-center py-3 px-2 w-100 ${isActive ? 'active text-primary' : 'text-secondary'}`}
                style={{ fontWeight: 500 }}
              >
                <span
                  className={`rounded-circle d-flex align-items-center justify-content-center mb-2 border ${isActive ? 'bg-primary border-primary' : 'bg-white border-tertiary'}`}
                  style={{
                    width: 50,
                    height: 50,
                    fontSize: 24,
                    transition: 'all 0.3s'
                  }}
                >
                  <span className={isActive ? 'text-white' : 'text-secondary'}>
                    {item.icon}
                  </span>
                </span>
                <span className="small text-center text-secondary" style={{ lineHeight: 1.2 }}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Offcanvas Sidebar */}
      <div className={`offcanvas offcanvas-start d-md-none ${mobileOpen ? 'show' : ''}`} tabIndex="-1" style={{ visibility: mobileOpen ? 'visible' : 'hidden', width: 150, zIndex: 2000 }}>
        <div className="offcanvas-header">
          <button type="button" className="btn-close text-reset" aria-label="Close" onClick={onMobileClose}></button>
        </div>
        <div className="offcanvas-body p-0 d-flex flex-column align-items-center">
          <nav className="nav flex-column w-100 align-items-center">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link d-flex flex-column align-items-center py-3 px-2 w-100 ${isActive ? 'active text-primary' : 'text-secondary'}`}
                  style={{ fontWeight: 'bold' }}
                  onClick={onMobileClose}
                >
                  <span
                    className={`rounded-circle d-flex align-items-center justify-content-center mb-2 border ${isActive ? 'bg-primary border-primary' : 'bg-white border-tertiary'}`}
                    style={{
                      width: 40,
                      height: 40,
                      fontSize: 24,
                      transition: 'all 0.3s'
                    }}
                  >
                    <span className={isActive ? 'text-white' : 'text-secondary'}>
                      {item.icon}
                    </span>
                  </span>
                  <span className="small text-center text-secondary" style={{ lineHeight: 1.2 }}>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      {/* Backdrop for offcanvas */}
      {mobileOpen && <div className="offcanvas-backdrop fade show d-md-none" onClick={onMobileClose} style={{ zIndex: 1999 }}></div>}
    </>
  );
};

export default Sidebar; 