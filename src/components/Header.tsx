import React from "react";
import { Link } from "react-router-dom";

interface HeaderProps {
  isLoggedIn: boolean;
  username: string;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ username, onLogout }) => {
  return (
    <header className="main-header">
      <Link to="/" className="logo-link">
        <h1>MOVIE<span>HUB</span></h1>
      </Link>
      
      <nav className="nav-menu">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/myposts" className="nav-item">My Posts</Link>
        
        <div className="user-section">
          <span className="user-greeting">{username}</span>
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;