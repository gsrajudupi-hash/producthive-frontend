import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "../style/NavBar.css";

const NavBar = () => {

  const { username, isLoggedIn, logout } = useAuth(); //extract global state from context APi

  const navigate = useNavigate();

  const loggedIn = isLoggedIn();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate("/login", { replace: true });
    }
  };

  return (
    <nav className="navbar">
      <ul className="nav-list">
        {loggedIn ? (
        <>
        <li className="nav-item">
          <Link to="/" className="nav-link">
            <FontAwesomeIcon icon="home" />
            <span>Home</span>
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/products" className="nav-link">
            <FontAwesomeIcon icon="bomb" />
            <span>Products</span>
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/search" className="nav-link">
            <FontAwesomeIcon icon="search" />
            <span>Search Product</span>
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/dealers" className="nav-link">
            <FontAwesomeIcon icon="people-group" />
            <span>Dealers Info</span>
          </Link>
        </li>
        </>
        ):(
        <>
        <li className="nav-item">
          <Link to="/register" className="nav-link">
            <FontAwesomeIcon icon="camera-retro" />
            <span>Register</span>
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/login" className="nav-link">
            <FontAwesomeIcon icon="sign-in" />
            <span>Login</span>
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/aboutus" className="nav-link">
            <FontAwesomeIcon icon="coffee" />
            <span>About Us</span>
          </Link>
        </li>
        </>
        )}
      </ul>

        {loggedIn && (
       <div className="nav-user">
          <div className="user-style" title={username || ""}>
            <img
              className="avatar"
              src="/images/avatar.png"
              alt=""
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            <span className="username">
              {username || "Dealer"}
            </span>
          </div>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            <FontAwesomeIcon icon="sign-out" />
            <span>Logout</span>
          </button>
        </div>
        )}
    </nav>
  );
};

export default NavBar;
