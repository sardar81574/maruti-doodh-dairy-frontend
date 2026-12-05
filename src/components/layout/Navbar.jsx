
import { useState, useEffect, useCallback } from "react";

import {
  Link,
  NavLink,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  ShoppingCart,
  Menu,
  X,
  UserRound,
  Package,
  LogOut,
  ChevronDown,
  Bell,
  User,
  Milk,
  Home,
  Info,
  Phone,
  Sparkles,
  Heart,
  LayoutDashboard
} from "lucide-react";

import { io } from "socket.io-client";

import { useCart } from "../../context/CartContext";
import API from "../../services/api";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [customer, setCustomer] = useState(null);

  const [unreadCount, setUnreadCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const { cartCount } = useCart();

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Products", path: "/products", icon: Milk },
    { name: "About Us", path: "/about", icon: Info },
    { name: "Contact", path: "/contact", icon: Phone }
  ];

  // LOAD CUSTOMER DATA
  const loadCustomer = useCallback(() => {
    const token = localStorage.getItem("customerToken");
    const savedCustomer = localStorage.getItem("customerData");

    if (token && savedCustomer) {
      try {
        setCustomer(JSON.parse(savedCustomer));
      } catch {
        setCustomer(null);
        setUnreadCount(0);
        setWishlistCount(0);
      }
    } else {
      setCustomer(null);
      setUnreadCount(0);
      setWishlistCount(0);
    }
  }, []);

  // FETCH NOTIFICATIONS
  const fetchUnreadNotifications = useCallback(async () => {
    const token = localStorage.getItem("customerToken");

    if (!token) {
      setUnreadCount(0);
      return;
    }

    try {
      const response = await API.get("/notifications");

      setUnreadCount(response.data.unreadCount || 0);
    } catch (error) {
      console.error(
        "Notification Count Error:",
        error.response?.data?.message || error.message
      );
    }
  }, []);

  // FETCH WISHLIST
  const fetchWishlistCount = useCallback(async () => {
    const token = localStorage.getItem("customerToken");

    if (!token) {
      setWishlistCount(0);
      return;
    }

    try {
      const response = await API.get("/wishlist");

      setWishlistCount(
        (response.data.wishlist || []).length
      );
    } catch (error) {
      console.error(
        "Wishlist Count Error:",
        error.response?.data?.message || error.message
      );
    }
  }, []);

  // AUTHENTICATION LISTENER
  useEffect(() => {
    const handleAuthChange = () => {
      loadCustomer();
    };

    loadCustomer();

    window.addEventListener(
      "customer-auth-changed",
      handleAuthChange
    );

    window.addEventListener(
      "storage",
      handleAuthChange
    );

    return () => {
      window.removeEventListener(
        "customer-auth-changed",
        handleAuthChange
      );

      window.removeEventListener(
        "storage",
        handleAuthChange
      );
    };
  }, [loadCustomer]);

  // FETCH CUSTOMER DATA
  useEffect(() => {
    const token = localStorage.getItem("customerToken");

    if (!customer || !token) {
      setUnreadCount(0);
      setWishlistCount(0);
      return;
    }

    fetchUnreadNotifications();
    fetchWishlistCount();

  }, [
    customer,
    location.pathname,
    fetchUnreadNotifications,
    fetchWishlistCount
  ]);

  // WISHLIST UPDATE LISTENER
  useEffect(() => {
    const handleWishlistChange = () => {
      if (localStorage.getItem("customerToken")) {
        fetchWishlistCount();
      } else {
        setWishlistCount(0);
      }
    };

    window.addEventListener(
      "wishlist-changed",
      handleWishlistChange
    );

    return () => {
      window.removeEventListener(
        "wishlist-changed",
        handleWishlistChange
      );
    };
  }, [fetchWishlistCount]);

  // REAL-TIME NOTIFICATIONS
  useEffect(() => {
    const token = localStorage.getItem("customerToken");

    if (!customer || !token) {
      return;
    }

    const socketURL = (
      import.meta.env.VITE_API_URL ||
      "http://localhost:5000/api"
    ).replace(/\/api\/?$/, "");

    const socket = io(socketURL, {
      auth: { token },
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000
    });

    socket.on("connect", () => {
      console.log("Notification socket connected");
    });

    socket.on("connect_error", (error) => {
      console.error(
        "Notification Socket Error:",
        error.message
      );
    });

    socket.on("new-notification", (notification) => {
      if (!notification.isRead) {
        setUnreadCount((previous) => previous + 1);
      }
    });

    return () => {
      socket.removeAllListeners();
      socket.disconnect();
    };
  }, [customer]);

  // CLOSE MENUS
  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      await API.post("/customer-auth/logout");
    } catch (error) {
      console.error("Logout API Error:", error);
    } finally {
      localStorage.removeItem("customerToken");
      localStorage.removeItem("customerData");

      setCustomer(null);
      setUnreadCount(0);
      setWishlistCount(0);

      closeMenu();

      window.dispatchEvent(
        new Event("customer-auth-changed")
      );

      navigate("/");
    }
  };

  // LOGIN REQUIRED
  const handleProtectedNavigation = (path) => {
    closeMenu();

    if (!localStorage.getItem("customerToken")) {
      navigate("/login");
      return;
    }

    navigate(path);
  };

  // COUNT BADGE
  const CountBadge = ({
    count,
    color = "bg-red-600"
  }) => {
    if (!count || count <= 0) return null;

    return (
      <span
        className={`absolute -top-1 -right-1 min-w-5 h-5 px-1 ${color} text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-[#fffdf5]`}
      >
        {count > 99 ? "99+" : count}
      </span>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full">

      {/* ANNOUNCEMENT BAR */}
      <div className="hidden sm:block bg-green-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4">

          <p className="flex items-center gap-2 text-xs font-medium tracking-wide">
            <Sparkles size={14} className="text-yellow-400" />
            Fresh Dairy Products • Pure Quality • Trusted Taste
          </p>

          <p className="text-xs text-green-200 font-medium">
            Welcome to Maruti Doodh Dairy
          </p>

        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="relative bg-[#fffdf5]/95 backdrop-blur-xl border-b border-green-100 shadow-sm">

        <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8">

          <div className="min-h-[72px] sm:min-h-[82px] flex items-center justify-between gap-3">

            {/* LOGO */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
            >
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-green-950 flex items-center justify-center shadow-lg group-hover:bg-yellow-600 transition-colors duration-300">
                <Milk size={27} className="text-white" />
              </div>

              <div>
                <h1 className="text-lg sm:text-2xl font-black tracking-tight text-green-950 leading-tight">
                  MARUTI
                  <span className="text-yellow-600">
                    {" "}DAIRY
                  </span>
                </h1>

                <p className="hidden sm:block text-[9px] tracking-[3px] text-gray-500 font-bold mt-1">
                  PURE • FRESH • NATURAL
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `relative flex items-center gap-2 px-3 xl:px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                        isActive
                          ? "text-green-950 bg-green-100"
                          : "text-gray-600 hover:text-green-950 hover:bg-green-50"
                      }`
                    }
                  >
                    <Icon size={17} />
                    {link.name}
                  </NavLink>
                );
              })}
            </div>

            {/* RIGHT ACTIONS */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

              {/* CUSTOMER ACCOUNT */}
              {customer ? (
                <div className="relative hidden md:block">

                  <button
                    type="button"
                    onClick={() => setAccountOpen(!accountOpen)}
                    className="flex items-center gap-2 px-2 sm:px-3 py-2 rounded-full border border-green-200 bg-white hover:bg-green-50 transition"
                  >
                    <div className="w-9 h-9 rounded-full bg-green-950 text-white flex items-center justify-center">
                      <UserRound size={18} />
                    </div>

                    <div className="hidden xl:block text-left">
                      <p className="text-[10px] text-gray-400">
                        Welcome back
                      </p>

                      <p className="text-sm font-bold text-green-950 max-w-24 truncate">
                        {customer.name || "My Account"}
                      </p>
                    </div>

                    <ChevronDown
                      size={15}
                      className={`transition-transform ${
                        accountOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {accountOpen && (
                    <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3">

                      <div className="px-3 py-3 border-b border-gray-100 mb-2">
                        <p className="text-xs text-gray-400">
                          Signed in as
                        </p>

                        <p className="font-bold text-green-950 truncate mt-1">
                          {customer.name}
                        </p>
                      </div>

                      <Link
                        to="/customer/dashboard"
                        onClick={closeMenu}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 text-sm font-semibold"
                      >
                        <LayoutDashboard size={18} />
                        My Dashboard
                      </Link>

                      <Link
                        to="/customer/profile"
                        onClick={closeMenu}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 text-sm font-semibold"
                      >
                        <User size={18} />
                        My Profile
                      </Link>

                      <Link
                        to="/customer/my-orders"
                        onClick={closeMenu}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 text-sm font-semibold"
                      >
                        <Package size={18} />
                        My Orders
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          handleProtectedNavigation("/customer/wishlist")
                        }
                        className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-red-50 text-sm font-semibold"
                      >
                        <span className="flex items-center gap-3">
                          <Heart size={18} className="text-red-500" />
                          My Wishlist
                        </span>

                        {wishlistCount > 0 && (
                          <span className="bg-red-100 text-red-600 text-xs rounded-full px-2 py-1">
                            {wishlistCount}
                          </span>
                        )}
                      </button>

                      <Link
                        to="/customer/notifications"
                        onClick={closeMenu}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 text-sm font-semibold"
                      >
                        <span className="flex items-center gap-3">
                          <Bell size={18} />
                          Notifications
                        </span>

                        {unreadCount > 0 && (
                          <span className="bg-red-600 text-white text-xs rounded-full px-2 py-1">
                            {unreadCount > 99 ? "99+" : unreadCount}
                          </span>
                        )}
                      </Link>

                      <div className="border-t my-2" />

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 p-3 rounded-xl text-red-600 hover:bg-red-50 text-sm font-semibold"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>

                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2">

                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="text-sm font-bold text-green-950 hover:text-yellow-700 px-2"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="bg-green-950 text-white px-4 py-2.5 rounded-full text-sm font-bold hover:bg-yellow-600 transition"
                  >
                    Register
                  </Link>

                </div>
              )}

              {/* WISHLIST */}
              {customer && (
                <button
                  type="button"
                  onClick={() =>
                    handleProtectedNavigation("/customer/wishlist")
                  }
                  aria-label="My Wishlist"
                  className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
                >
                  <Heart
                    size={20}
                    fill={wishlistCount > 0 ? "currentColor" : "none"}
                  />
                  <CountBadge count={wishlistCount} />
                </button>
              )}

              {/* NOTIFICATIONS */}
              {customer && (
                <button
                  type="button"
                  onClick={() =>
                    handleProtectedNavigation("/customer/notifications")
                  }
                  aria-label="Notifications"
                  className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-green-50 text-green-950 hover:bg-green-950 hover:text-white transition-all duration-300"
                >
                  <Bell size={20} />
                  <CountBadge count={unreadCount} />
                </button>
              )}

              {/* CART */}
              <button
                type="button"
                onClick={() =>
                  handleProtectedNavigation("/cart")
                }
                aria-label="Shopping Cart"
                className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-green-950 text-white hover:bg-yellow-600 transition-all duration-300"
              >
                <ShoppingCart size={20} />
                <CountBadge count={cartCount} />
              </button>

              {/* MOBILE MENU BUTTON */}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(!menuOpen);
                  setAccountOpen(false);
                }}
                className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full border border-green-200 text-green-950 hover:bg-green-50 transition"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

            </div>
          </div>
        </div>

        {/* MOBILE / TABLET MENU */}
        {menuOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full bg-[#fffdf5] border-t border-green-100 shadow-2xl max-h-[calc(100dvh-72px)] overflow-y-auto">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">

              {/* CUSTOMER INFO */}
              {customer && (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-950 text-white mb-5">
                  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                    <UserRound size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-green-200">
                      Welcome back
                    </p>

                    <p className="font-bold truncate">
                      {customer.name}
                    </p>
                  </div>
                </div>
              )}

              {/* MAIN NAVIGATION */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {navLinks.map((link) => {
                  const Icon = link.icon;

                  return (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      end={link.path === "/"}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-2xl border text-center sm:text-left transition font-semibold text-xs sm:text-sm ${
                          isActive
                            ? "bg-green-950 text-white border-green-950"
                            : "bg-white text-green-950 border-green-100 hover:bg-green-50"
                        }`
                      }
                    >
                      <Icon size={20} />
                      {link.name}
                    </NavLink>
                  );
                })}
              </div>

              {/* CUSTOMER LINKS */}
              <div className="mt-5 pt-5 border-t border-green-100">

                {customer ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">

                    <Link
                      to="/customer/dashboard"
                      onClick={closeMenu}
                      className="flex items-center gap-3 p-3 rounded-xl text-green-950 hover:bg-green-50 font-semibold"
                    >
                      <LayoutDashboard size={19} />
                      My Dashboard
                    </Link>

                    <Link
                      to="/customer/profile"
                      onClick={closeMenu}
                      className="flex items-center gap-3 p-3 rounded-xl text-green-950 hover:bg-green-50 font-semibold"
                    >
                      <UserRound size={19} />
                      My Profile
                    </Link>

                    <Link
                      to="/customer/my-orders"
                      onClick={closeMenu}
                      className="flex items-center gap-3 p-3 rounded-xl text-green-950 hover:bg-green-50 font-semibold"
                    >
                      <Package size={19} />
                      My Orders
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        handleProtectedNavigation("/customer/wishlist")
                      }
                      className="flex items-center gap-3 p-3 rounded-xl text-red-600 hover:bg-red-50 font-semibold text-left"
                    >
                      <Heart size={19} />
                      My Wishlist

                      {wishlistCount > 0 && (
                        <span className="ml-auto bg-red-100 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full">
                          {wishlistCount}
                        </span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleProtectedNavigation("/customer/notifications")
                      }
                      className="flex items-center gap-3 p-3 rounded-xl text-green-950 hover:bg-green-50 font-semibold text-left"
                    >
                      <Bell size={19} />
                      Notifications

                      {unreadCount > 0 && (
                        <span className="ml-auto bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                          {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-3 p-3 rounded-xl text-red-600 hover:bg-red-50 font-semibold text-left"
                    >
                      <LogOut size={19} />
                      Logout
                    </button>

                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">

                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="text-center p-3 rounded-xl border border-green-200 text-green-950 font-bold"
                    >
                      Login
                    </Link>

                    <Link
                      to="/register"
                      onClick={closeMenu}
                      className="text-center p-3 rounded-xl bg-green-950 text-white font-bold"
                    >
                      Create Account
                    </Link>

                  </div>
                )}
              </div>

              {/* FOOTER */}
              <div className="mt-5 pt-4 border-t border-green-100 text-center">
                <p className="flex items-center justify-center gap-2 text-xs text-gray-400 tracking-wide">
                  <Sparkles size={13} className="text-yellow-500" />
                  PURE • FRESH • NATURAL
                </p>
              </div>

            </div>
          </div>
        )}

      </nav>
    </header>
  );
}

export default Navbar;
