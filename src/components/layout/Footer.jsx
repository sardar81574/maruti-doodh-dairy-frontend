
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Milk,
  Heart
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#203d2d] text-white">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:px-10 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#dce9d2] text-[#315c40]">
              <Milk size={27} />
            </div>

            <div>
              <h2 className="text-2xl font-black tracking-tight">
                MARUTI
                <span className="text-[#c6d9b7]"> DAIRY</span>
              </h2>
              <p className="mt-0.5 text-[10px] font-bold tracking-[3px] text-green-100/70">
                PURE • FRESH • NATURAL
              </p>
            </div>
          </Link>

          <p className="mt-7 max-w-xs text-sm leading-7 text-green-100/75">
            Bringing the goodness of fresh milk and traditional
            dairy products straight to your home. Freshness and
            quality in every product.
          </p>

          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#dce9d2] px-5 py-3 text-sm font-bold text-[#294a34] transition hover:bg-white"
          >
            Explore Products
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-7 text-lg font-extrabold">
            Quick Links
          </h3>

          <div className="flex flex-col gap-4 text-sm text-green-100/75">
            {[
              { name: "Home", path: "/" },
              { name: "Our Products", path: "/products" },
              { name: "About Us", path: "/about" },
              { name: "Contact Us", path: "/contact" }
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="w-fit transition hover:translate-x-1 hover:text-[#dce9d2]"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="mb-7 text-lg font-extrabold">
            Our Collection
          </h3>

          <div className="flex flex-col gap-4 text-sm text-green-100/75">
            <p>Fresh Buffalo Milk</p>
            <p>Fresh Cow Milk</p>
            <p>Pure Desi Ghee</p>
            <p>Fresh Mawa</p>
            <p>Other Dairy Products</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-7 text-lg font-extrabold">
            Get In Touch
          </h3>

          <div className="flex flex-col gap-5 text-sm text-green-100/75">

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dce9d2]">
                <MapPin size={19} />
              </div>
              <p className="leading-6">
                Village Goal, Tehsil Baraily,
                District Raisen, Madhya Pradesh, India
              </p>
            </div>

            <a
              href="tel:6261812024"
              className="flex items-center gap-3 transition hover:text-[#dce9d2]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dce9d2]">
                <Phone size={19} />
              </div>
              <span>6261812024</span>
            </a>

            <a
              href="mailto:sardardhakad81@gmial.com"
              className="flex items-center gap-3 transition hover:text-[#dce9d2]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dce9d2]">
                <Mail size={19} />
              </div>
              <span className="break-all">
                sardardhakad81@gmial.com
              </span>
            </a>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center md:flex-row md:px-10 md:text-left">

          <p className="text-xs text-green-100/60">
            © {new Date().getFullYear()} Maruti Doodh Dairy.
            All Rights Reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-green-100/70">
            Made with
            <Heart size={14} className="fill-[#dce9d2] text-[#dce9d2]" />
            for every home
          </div>

          <p className="text-xs font-semibold tracking-wider text-[#dce9d2]">
            PURE • FRESH • NATURAL
          </p>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
