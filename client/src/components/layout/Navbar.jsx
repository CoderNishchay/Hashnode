
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import "./Navbar.css";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          <span className="brand-mark">H</span>
          <span>Hashnode</span>
        </Link>

        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/tags">Explore Tags</Link>
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <span className="navbar-welcome">
                {user?.name}
              </span>
              <Link to="/dashboard" className="nav-dashboard">
                Dashboard
              </Link>
              <Link to="/settings" className="nav-settings">
                Settings
              </Link>
              <button
                className="nav-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-login">
                Log in
              </Link>
              <Link to="/register" className="nav-register">
                Get Started
                <span aria-hidden="true">↗</span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
