import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">Aurora Coffee</Link>
        <div className="navlinks">
          <Link to="/product">Product</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="btn btn-outline"
            style={{ padding: "0.4rem 1rem", fontSize: "0.9rem" }}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </div>
    </nav>
  );
}
