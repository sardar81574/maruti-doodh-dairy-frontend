
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#123b2b] text-white">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <Link to="/">
            <h2 className="text-3xl font-extrabold">
              MARUTI <span className="text-yellow-400">DAIRY</span>
            </h2>
          </Link>

          <p className="text-green-100 text-xs tracking-[4px] mt-2">
            PURE • FRESH • NATURAL
          </p>

          <p className="text-green-100 mt-6 leading-7">
            Bringing fresh milk and traditional dairy goodness
            straight to your home.
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-yellow-400 font-semibold mt-6 hover:text-white transition"
          >
            Explore Products <ArrowRight size={18} />
          </Link>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-6">Quick Links</h3>

          <div className="flex flex-col gap-4 text-green-100">
            <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
            <Link to="/products" className="hover:text-yellow-400 transition">Our Products</Link>
            <Link to="/about" className="hover:text-yellow-400 transition">About Us</Link>
            <Link to="/contact" className="hover:text-yellow-400 transition">Contact</Link>
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="text-xl font-bold mb-6">Our Products</h3>

          <div className="flex flex-col gap-4 text-green-100">
            <p>Fresh Buffalo Milk</p>
            <p>Fresh Cow Milk</p>
            <p>Pure Desi Ghee</p>
            <p>Fresh Mawa</p>
            <p>Other Dairy Products</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold mb-6">Contact Us</h3>

          <div className="flex flex-col gap-5 text-green-100">

            <p className="flex gap-3 items-start">
              <MapPin size={20} className="shrink-0 text-yellow-400" />
              Maruti Doodh Dairy, India
            </p>

            <p className="flex gap-3 items-center">
              <Phone size={20} className="shrink-0 text-yellow-400" />
              Contact number coming soon
            </p>

            <p className="flex gap-3 items-center">
              <Mail size={20} className="shrink-0 text-yellow-400" />
              Email coming soon
            </p>

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-green-800">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row justify-between gap-3 text-sm text-green-200">

          <p>© 2026 Maruti Doodh Dairy. All Rights Reserved.</p>

          <p>Pure • Fresh • Natural</p>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
