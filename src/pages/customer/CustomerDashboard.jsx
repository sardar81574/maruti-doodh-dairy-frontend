
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  Truck,
  CheckCircle2,
  Heart,
  Bell,
  UserRound,
  ArrowRight,
  Clock,
  RefreshCw
} from "lucide-react";
import API from "../../services/api";

function CustomerDashboard() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("customerToken");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        navigate("/customer/login");
        return;
      }

      const [ordersRes, wishlistRes, notificationsRes] =
        await Promise.all([
          API.get("/orders/my-orders", authConfig),
          API.get("/wishlist", authConfig),
          API.get("/notifications", authConfig)
        ]);

      setOrders(
        Array.isArray(ordersRes.data)
          ? ordersRes.data
          : ordersRes.data.orders || []
      );

      setWishlistCount(
        wishlistRes.data.count ??
        wishlistRes.data.wishlist?.length ??
        wishlistRes.data.length ??
        0
      );

      setUnreadCount(
        notificationsRes.data.unreadCount || 0
      );

    } catch (err) {
      console.error("Dashboard error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("customerToken");
        localStorage.removeItem("customerData");
        navigate("/customer/login");
        return;
      }

      setError(
        err.response?.data?.message ||
        "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const activeOrders = orders.filter(order =>
    [
      "PLACED",
      "CONFIRMED",
      "PROCESSING",
      "OUT_FOR_DELIVERY"
    ].includes(order.status)
  );

  const deliveredOrders = orders.filter(
    order => order.status === "DELIVERED"
  );

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-blue-50 text-blue-700",
      link: "/customer/my-orders"
    },
    {
      title: "Active Orders",
      value: activeOrders.length,
      icon: Truck,
      color: "bg-orange-50 text-orange-700",
      link: "/customer/my-orders"
    },
    {
      title: "Delivered Orders",
      value: deliveredOrders.length,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-700",
      link: "/customer/my-orders"
    },
    {
      title: "Wishlist Items",
      value: wishlistCount,
      icon: Heart,
      color: "bg-red-50 text-red-600",
      link: "/customer/wishlist"
    }
  ];

  const formatDate = date =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faf5]">
        <div className="text-center">
          <RefreshCw className="animate-spin mx-auto text-green-700" size={35} />
          <p className="mt-3 text-gray-600">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f8faf5] flex items-center justify-center p-5">
        <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="bg-green-800 text-white px-6 py-3 rounded-xl"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf5] py-10 px-4 sm:px-6 lg:px-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-10">
          <div>
            <p className="text-green-700 font-semibold text-sm">
              MARUTI DOODH DAIRY
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
              My Dashboard
            </h1>
            <p className="text-gray-500 mt-2">
              Welcome back! Manage your orders and account.
            </p>
          </div>

          <button
            onClick={fetchDashboardData}
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 px-5 py-3 rounded-xl hover:bg-gray-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.link}
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">
                      {item.title}
                    </p>
                    <h2 className="text-3xl font-bold text-gray-900 mt-2">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`p-4 rounded-xl ${item.color}`}>
                    <Icon size={25} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-5">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            <Link to="/customer/my-orders" className="bg-green-800 text-white p-5 rounded-2xl hover:bg-green-900">
              <Package size={25} />
              <h3 className="font-semibold mt-4">My Orders</h3>
              <p className="text-sm text-green-100 mt-1">Track your orders</p>
            </Link>

            <Link to="/customer/profile" className="bg-white p-5 rounded-2xl border hover:shadow-md">
              <UserRound size={25} className="text-green-800" />
              <h3 className="font-semibold mt-4">My Profile</h3>
              <p className="text-sm text-gray-500 mt-1">Manage your details</p>
            </Link>

            <Link to="/customer/wishlist" className="bg-white p-5 rounded-2xl border hover:shadow-md">
              <Heart size={25} className="text-red-500" />
              <h3 className="font-semibold mt-4">My Wishlist</h3>
              <p className="text-sm text-gray-500 mt-1">Your saved products</p>
            </Link>

            <Link to="/customer/notifications" className="bg-white p-5 rounded-2xl border hover:shadow-md">
              <Bell size={25} className="text-orange-600" />
              <h3 className="font-semibold mt-4">Notifications</h3>
              <p className="text-sm text-gray-500 mt-1">
                {unreadCount} unread notifications
              </p>
            </Link>

          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          <div className="flex justify-between items-center p-6 border-b">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Recent Orders
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Your latest purchases
              </p>
            </div>

            <Link
              to="/customer/my-orders"
              className="text-green-800 font-semibold text-sm flex items-center gap-1"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-14">
              <ShoppingBag size={40} className="mx-auto text-gray-300" />
              <p className="font-semibold text-gray-700 mt-3">
                No orders yet
              </p>
              <Link to="/products" className="inline-block mt-4 text-green-800 font-semibold">
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="divide-y">
              {orders.slice(0, 5).map(order => (
                <div
                  key={order._id}
                  className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-gray-900">
                      Order #{order._id.slice(-6).toUpperCase()}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div>
                      <p className="font-bold text-gray-900">
                        ₹{order.totalAmount}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {order.status}
                      </p>
                    </div>

                    <Link
                      to="/customer/my-orders"
                      className="text-green-800 font-semibold text-sm"
                    >
                      Track
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer message */}
        <div className="mt-8 bg-green-50 border border-green-100 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <Clock className="text-green-800" />
            <div>
              <h3 className="font-semibold text-green-900">
                Freshness delivered to your doorstep
              </h3>
              <p className="text-sm text-green-800 mt-1">
                Thank you for choosing Maruti Doodh Dairy!
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CustomerDashboard;
