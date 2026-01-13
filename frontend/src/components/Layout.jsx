import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinkClass = (path) => {
    const base = "px-4 py-2 rounded-lg transition-colors";
    return isActive(path)
      ? `${base} bg-blue-600 text-white`
      : `${base} text-gray-700 hover:bg-gray-100`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-gray-800">용돈 관리</h1>
              <div className="flex space-x-2">
                <Link to="/" className={navLinkClass('/')}>
                  대시보드
                </Link>
                <Link to="/transactions" className={navLinkClass('/transactions')}>
                  지출 관리
                </Link>
                {user?.role === 'parent' && (
                  <Link to="/allowances" className={navLinkClass('/allowances')}>
                    용돈 관리
                  </Link>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">
                {user?.name} ({user?.role === 'parent' ? '부모' : '자녀'})
              </span>
              <button
                onClick={logout}
                className="btn-secondary"
              >
                로그아웃
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}

export default Layout;

