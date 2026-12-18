import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css"

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">

      <div className="logo">MyWebsite</div>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <button onClick={handleLogout}>
        Logout
      </button>

    </nav>
  );
}

export default Navbar;