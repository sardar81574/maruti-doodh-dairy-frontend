
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import {
  Bell,
  CheckCheck,
  Clock,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import API from "../../services/api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const customerToken = localStorage.getItem("customerToken");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${customerToken}`
    }
  };

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        "/notifications",
        authConfig
      );

      setNotifications(response.data.notifications || []);
      setUnreadCount(response.data.unreadCount || 0);

    } catch (err) {
      console.error("Notifications Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch notifications and connect Socket.IO
  useEffect(() => {
    let socket;
    let active = true;

    const initializeNotifications = async () => {
      if (!customerToken) {
        setError("Please login to view your notifications.");
        setLoading(false);
        return;
      }

      // First load existing notifications
      await fetchNotifications();

      if (!active) return;

      // Backend URL
      const socketURL = (
        import.meta.env.VITE_API_URL ||
        "http://localhost:5000/api"
      ).replace(/\/api\/?$/, "");

      // Connect customer to Socket.IO
      socket = io(socketURL, {
        auth: {
          token: customerToken
        }
      });

      socket.on("connect", () => {
        console.log("Notification socket connected:", socket.id);
      });

      socket.on("connect_error", (err) => {
        console.error("Notification socket error:", err.message);
      });

      // Receive new notification instantly
      socket.on("new-notification", (notification) => {
        setNotifications((previous) => {
          const alreadyExists = previous.some(
            (item) => item._id === notification._id
          );

          if (alreadyExists) return previous;

          return [notification, ...previous];
        });

        if (!notification.isRead) {
          setUnreadCount((previous) => previous + 1);
        }
      });
    };

    initializeNotifications();

    return () => {
      active = false;

      if (socket) {
        socket.disconnect();
      }
    };
  }, []);

  // Mark single notification as read
  const markAsRead = async (id) => {
    try {
      await API.patch(
        `/notifications/${id}/read`,
        {},
        authConfig
      );

      setNotifications((previous) =>
        previous.map((notification) =>
          notification._id === id
            ? { ...notification, isRead: true }
            : notification
        )
      );

      setUnreadCount((previous) =>
        Math.max(0, previous - 1)
      );

    } catch (err) {
      console.error("Mark Read Error:", err);
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    try {
      await API.patch(
        "/notifications/read-all",
        {},
        authConfig
      );

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          isRead: true
        }))
      );

      setUnreadCount(0);

    } catch (err) {
      console.error("Mark All Read Error:", err);
    }
  };

  const getTime = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  };

  const getIcon = (type) => {
    if (type === "ORDER_DELIVERED") return "🎉";
    if (type === "OUT_FOR_DELIVERY") return "🚚";
    if (type === "ORDER_CANCELLED") return "❌";
    if (type === "ORDER_CONFIRMED") return "✅";

    return "📦";
  };

  return (
    <div className="min-h-screen bg-[#f5f7f2]">

      {/* Header */}
      <div className="bg-green-950 text-white px-5 py-6">
        <div className="max-w-4xl mx-auto">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-green-200 hover:text-white mb-5"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Notifications
              </h1>

              <p className="text-green-200 text-sm mt-1">
                Stay updated with your dairy orders
              </p>
            </div>

            <div className="bg-white/10 p-3 rounded-2xl">
              <Bell size={28} />
            </div>
          </div>

        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">

        <div className="flex items-center justify-between gap-3 mb-6">

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              All Notifications
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {unreadCount} unread notifications
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950"
            >
              <CheckCheck size={18} />
              Mark all read
            </button>
          )}

        </div>

        {loading ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
            <div className="animate-spin w-8 h-8 border-4 border-green-800 border-t-transparent rounded-full mx-auto mb-3"></div>
            Loading notifications...
          </div>

        ) : error ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
            <p className="text-red-600 font-medium">
              {error}
            </p>

            <button
              onClick={fetchNotifications}
              className="mt-4 bg-green-900 text-white px-5 py-2 rounded-xl"
            >
              Try Again
            </button>
          </div>

        ) : notifications.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">

            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell size={30} className="text-green-800" />
            </div>

            <h3 className="text-lg font-bold text-gray-800">
              No Notifications Yet
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Your order updates will appear here.
            </p>

          </div>

        ) : (
          <div className="space-y-3">

            {notifications.map((notification) => (
              <div
                key={notification._id}
                className={`bg-white rounded-2xl p-5 shadow-sm border transition ${
                  notification.isRead
                    ? "border-gray-100"
                    : "border-green-200 bg-green-50/40"
                }`}
              >

                <div className="flex gap-4">

                  <div className="w-12 h-12 shrink-0 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                    {getIcon(notification.type)}
                  </div>

                  <div className="flex-1 min-w-0">

                    <div className="flex items-start justify-between gap-2">

                      <h3 className="font-bold text-gray-800">
                        {notification.title}
                      </h3>

                      {!notification.isRead && (
                        <span className="w-2.5 h-2.5 bg-green-700 rounded-full shrink-0 mt-2"></span>
                      )}

                    </div>

                    <p className="text-sm text-gray-600 mt-1">
                      {notification.message}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 mt-4">

                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock size={13} />
                        {getTime(notification.createdAt)}
                      </span>

                      {!notification.isRead && (
                        <button
                          onClick={() => markAsRead(notification._id)}
                          className="text-xs font-semibold text-green-800 hover:underline"
                        >
                          Mark as read
                        </button>
                      )}

                    </div>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default Notifications;
