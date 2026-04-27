import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function Header({ setSearch }) {
  const location = useLocation();
  const [value, setValue] = useState("");

  const active = (path) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <header className="nav-glass">
      <div className="logo">AQI</div>

      <nav className="nav-links">
        <Link to="/aqi" className={active("/aqi")}>AQI</Link>
        <Link to="/career" className={active("/career")}>Careers</Link>
        <Link to="/contact" className={active("/contact")}>Contact</Link>
        <Link to="/about" className={active("/about")}>About Us</Link>
      </nav>

      <input
        className="search-bar"
        placeholder="Search AQI..."
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setSearch(e.target.value); // 🔥 WORKING SEARCH
        }}
      />

      <div className="lang"></div>
    </header>
  );
}

export default Header;