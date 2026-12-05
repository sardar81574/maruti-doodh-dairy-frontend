
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Orders from "./pages/Orders";

import Register from "./pages/Register";
import Login from "./pages/Login";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import MyOrders from "./pages/MyOrders";
import MyProfile from "./pages/MyProfile";
import Notifications from "./pages/customer/Notifications";

import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/customer/Wishlist";

import CustomerDashboard from "./pages/customer/CustomerDashboard";
function AppContent() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Navbar />}

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* Customer Authentication */}
        <Route path="/customer/register" element={<Register />} />
        <Route path="/customer/login" element={<Login />} />

        {/* Customer Pages */}
        <Route path="/customer/my-orders" element={<MyOrders />} />
        <Route path="/customer/profile" element={<MyProfile />} />
        <Route path="/customer/notifications" element={<Notifications />} />

        {/* Admin Pages */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/customer/wishlist" element={<Wishlist />} />
        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
