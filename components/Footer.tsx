import { NavLink } from "react-router-dom";
import EarthMark from "./EarthMark";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <EarthMark size={28} />
          <span>Climate Watch</span>
        </div>

        <nav className="footer-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/causes">Causes</NavLink>
          <NavLink to="/effects">Effects</NavLink>
          <NavLink to="/solutions">Solutions</NavLink>
          <NavLink to="/egypt-today">Egypt Today</NavLink>
        </nav>

        <p className="footer-note">Learn. Act. Protect Earth.</p>
      </div>
    </footer>
  );
}

export default Footer;
