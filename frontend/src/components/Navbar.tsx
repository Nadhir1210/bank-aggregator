import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';

export const Navbar: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/dashboard', label: '📊 Dashboard' },
    { path: '/transactions', label: '💳 Transactions' },
    { path: '/categories', label: '📁 Categories' },
    { path: '/statistics', label: '📈 Statistics' },
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div 
            onClick={() => navigate('/dashboard')}
            className="text-2xl font-bold cursor-pointer hover:opacity-80"
          >
            🏦 Bank Aggregator
          </div>
          
          <div className="flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`px-3 py-2 rounded transition ${
                  isActive(link.path)
                    ? 'bg-white text-blue-600 font-semibold'
                    : 'text-white hover:bg-blue-700'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {user && (
              <>
                <button
                  onClick={() => navigate('/profile')}
                  className={`px-3 py-2 rounded transition ${
                    isActive('/profile')
                      ? 'bg-white text-blue-600 font-semibold'
                      : 'text-white hover:bg-blue-700'
                  }`}
                >
                  👤 {user.firstName}
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition font-medium"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
