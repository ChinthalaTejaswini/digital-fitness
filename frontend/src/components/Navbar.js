import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/navbar.css';
import { FiLogOut, FiUser, FiMenu } from 'react-icons/fi';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>💪 Digital Fitness</h1>
          <p>Planner & Nutrition Coach</p>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <FiMenu />
        </button>

        <div className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <div className="navbar-user">
            <div className="user-avatar">
              <FiUser />
            </div>
            <div className="user-info">
              <p className="user-name">{user?.fullName}</p>
              <p className="user-email">{user?.email}</p>
            </div>
          </div>

          <button className="logout-btn" onClick={onLogout}>
            <FiLogOut /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
