
import {
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

// PUBLIC PAGES
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import PrivacyPolicy from "./pages/PrivacyPolicy";

// CUSTOMER PAGES
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyOrders from "./pages/MyOrders";
import MyProfile from "./pages/MyProfile";
import Notifications from "./pages/customer/Notifications";
import Wishlist from "./pages/customer/Wishlist";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import TermsOfService from "./pages/TermsOfService";

// ADMIN PAGES
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Orders from "./pages/Orders";

// LAYOUT
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// CHECK ADMIN TOKEN
function isAdminTokenValid() {
  try {
    const token = localStorage.getItem("adminToken");

    if (!token) return false;

    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );

    if (
      payload.role !== "admin" ||
      !payload.exp ||
      payload.exp * 1000 <= Date.now()
    ) {
      localStorage.removeItem("adminToken");
      return false;
    }

    return true;
  } catch {
    localStorage.removeItem("adminToken");
    return false;
  }
}

// CUSTOMER PROTECTED ROUTE
function CustomerProtectedRoute({ children }) {
  const token = localStorage.getItem("customerToken");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// ADMIN PROTECTED ROUTE
function AdminProtectedRoute({ children }) {
  const isAuthenticated = isAdminTokenValid();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

// ADMIN LOGIN ROUTE
function AdminLoginRoute() {
  if (isAdminTokenValid()) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <AdminLogin />;
}

function App() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Navbar />}

      <Routes>
        {/* PUBLIC PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* PRIVACY POLICY */}
        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        {/* CUSTOMER AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* CUSTOMER PROTECTED PAGES */}
        <Route
          path="/cart"
          element={
            <CustomerProtectedRoute>
              <Cart />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <CustomerProtectedRoute>
              <Checkout />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/customer/my-orders"
          element={
            <CustomerProtectedRoute>
              <MyOrders />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/customer/profile"
          element={
            <CustomerProtectedRoute>
              <MyProfile />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/customer/notifications"
          element={
            <CustomerProtectedRoute>
              <Notifications />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/customer/wishlist"
          element={
            <CustomerProtectedRoute>
              <Wishlist />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/customer/dashboard"
          element={
            <CustomerProtectedRoute>
              <CustomerDashboard />
            </CustomerProtectedRoute>
          }
        />

        {/* ADMIN LOGIN */}
        <Route
          path="/admin/login"
          element={<AdminLoginRoute />}
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        {/* ADMIN ORDERS */}
        <Route
          path="/admin/orders"
          element={
            <AdminProtectedRoute>
              <Orders />
            </AdminProtectedRoute>
          }
        />
<Route
  path="/terms"
  element={<TermsOfService />}
/>
        {/* FALLBACK */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}

export default App;
