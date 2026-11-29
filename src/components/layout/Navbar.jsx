
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#fffdf5] shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="leading-tight">
          <h1 className="text-2xl md:text-3xl font-extrabold text-green-950">
            MARUTI <span className="text-yellow-600">DAIRY</span>
          </h1>
          <p className="text-[10px] tracking-[4px] text-gray-500">
            PURE • FRESH • NATURAL
          </p>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-semibold transition ${
                  isActive
                    ? "text-yellow-700"
                    : "text-green-950 hover:text-yellow-700"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Cart and Mobile Menu */}
        <div className="flex items-center gap-4">
          <Link
            to="/cart"
            className="relative p-3 bg-green-950 text-white rounded-full hover:bg-yellow-600 transition"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={20} />
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-green-950"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-5 flex flex-col gap-5">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-green-950"
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
