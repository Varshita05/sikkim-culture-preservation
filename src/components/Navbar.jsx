import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Sikkim Monasteries and Culture Preservation</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/monasteries">Monasteries</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

