import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => (
  <header>
    <nav className="premium-navbar mb-4">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link href="/" className="nav-link-home flex items-center gap-2">
          <i className="bi bi-house-door-fill"></i>
          <span>Dashboard</span>
        </Link>

        <div className="ml-auto flex items-center gap-3">
          <div className="portal-badge text-uppercase flex items-center gap-2">
            <span className="status-dot"></span>
            <i className="bi bi-shield-check"></i>
            Agmatel Pro
          </div>
        </div>
      </div>
    </nav>
  </header>
);

export default Header;