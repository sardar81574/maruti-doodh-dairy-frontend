
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  RefreshCw,
  CheckCircle2,
  Circle,
  Truck,
  XCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  CreditCard,
  CalendarDays,
  Download
} from "lucide-react";

import jsPDF from "jspdf";
import API from "../services/api";

const trackingSteps = [
  {
    status: "PLACED",
    label: "Order Placed",
    description: "We received your order."
  },
  {
    status: "CONFIRMED",
    label: "Confirmed",
    description: "Your order is confirmed."
  },
  {
    status: "PROCESSING",
    label: "Processing",
    description: "Your order is being prepared."
  },
  {
    status: "OUT_FOR_DELIVERY",
    label: "Out for Delivery",
    description: "Your order is on its way."
  },
  {
    status: "DELIVERED",
    label: "Delivered",
    description: "Your order has been delivered."
  }
];

const statusStyles = {
  PLACED: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-indigo-100 text-indigo-700",
  PROCESSING: "bg-yellow-100 text-yellow-700",
  OUT_FOR_DELIVERY: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700"
};

function OrderTracking({ status }) {
  if (status === "CANCELLED") {
    return (
      <div className="mt-6 bg-red-50 border border-red-100 rounded-2xl p-5">
        <div className="flex items-center gap-3 text-red-700">
          <XCircle size={25} />
          <div>
            <p className="font-bold">Order Cancelled</p>
            <p className="text-sm mt-1">
              This order has been cancelled.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentIndex = trackingSteps.findIndex(
    (step) => step.status === status
  );

  return (
    <div className="mt-6 bg-[#fffdf5] rounded-2xl p-5">
      <h3 className="font-extrabold text-green-950 mb-6 flex items-center gap-2">
        <Truck size={20} />
        Order Tracking
      </h3>

      <div className="space-y-5">
        {trackingSteps.map((step, index) => {
          const completed =
            currentIndex >= index && currentIndex !== -1;

          const current = currentIndex === index;

          return (
            <div key={step.status} className="flex gap-4">
              <div className="flex flex-col items-center">
                {completed ? (
                  <CheckCircle2 size={24} className="text-green-700" />
                ) : (
                  <Circle size={24} className="text-gray-300" />
                )}

                {index !== trackingSteps.length - 1 && (
                  <div
                    className={`w-0.5 h-8 mt-1 ${
                      currentIndex > index
                        ? "bg-green-600"
                        : "bg-gray-200"
                    }`}
                  />
                )}
              </div>

              <div className="pb-2">
                <p
                  className={`font-bold ${
                    current
                      ? "text-green-800"
                      : completed
                      ? "text-green-950"
                      : "text-gray-400"
                  }`}
                >
                  {step.label}

                  {current && (
                    <span className="ml-2 text-xs bg-green-100 px-2 py-1 rounded-full">
                      Current
                    </span>
                  )}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {currentIndex === -1 && (
        <p className="text-sm text-orange-600 mt-3">
          Tracking status is currently unavailable.
        </p>
      )}
    </div>
  );
}

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("customerToken");

      if (!token) {
        navigate("/customer/login");
        return;
      }

      const response = await API.get("/orders/my-orders", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.success) {
        setOrders(response.data.orders || []);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("customerToken");
        localStorage.removeItem("customerData");
        navigate("/customer/login");
        return;
      }

      setError(
        err.response?.data?.message ||
        "Unable to load your orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const toggleOrder = (orderId) => {
    setExpandedOrderId((currentId) =>
      currentId === orderId ? null : orderId
    );
  };

  const handleCancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("customerToken");

      const response = await API.patch(
        `/orders/${orderId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success(
        response.data.message ||
        "Order cancelled successfully!"
      );

      await fetchOrders();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Unable to cancel order."
      );
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getProductCount = (items = []) => {
    return items.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0
    );
  };

  // DOWNLOAD ORDER INVOICE PDF
  const downloadInvoice = (order) => {
    try {
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();

      const green = [20, 83, 45];
      const gray = [90, 90, 90];

      // Header
      pdf.setFillColor(...green);
      pdf.rect(0, 0, pageWidth, 42, "F");

      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(21);
      pdf.setFont("helvetica", "bold");
      pdf.text("MARUTI DOODH DAIRY", 15, 19);

      pdf.setFontSize(11);
      pdf.setFont("helvetica", "normal");
      pdf.text("Fresh Dairy Products", 15, 28);

      pdf.setFontSize(17);
      pdf.setFont("helvetica", "bold");
      pdf.text("INVOICE", pageWidth - 15, 20, {
        align: "right"
      });

      // Order information
      let y = 55;

      pdf.setTextColor(...green);
      pdf.setFontSize(13);
      pdf.setFont("helvetica", "bold");
      pdf.text("Order Information", 15, y);

      y += 9;

      pdf.setTextColor(...gray);
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");

      const orderInfo = [
        `Order ID: ${order._id}`,
        `Order Date: ${formatDate(order.createdAt)}`,
        `Order Status: ${order.orderStatus || "UNKNOWN"}`
      ];

      orderInfo.forEach((line) => {
        const wrapped = pdf.splitTextToSize(line, pageWidth - 30);
        pdf.text(wrapped, 15, y);
        y += wrapped.length * 6;
      });

      // Customer details
      y += 7;

      pdf.setTextColor(...green);
      pdf.setFontSize(13);
      pdf.setFont("helvetica", "bold");
      pdf.text("Customer Details", 15, y);

      y += 9;

      pdf.setTextColor(...gray);
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");

      const customerLines = [
        `Name: ${order.customerName || "Customer"}`,
        `Mobile: ${order.mobile || "Not provided"}`,
        `Address: ${order.address || "Not provided"}`
      ];

      customerLines.forEach((line) => {
        const wrapped = pdf.splitTextToSize(line, pageWidth - 30);

        if (y + wrapped.length * 6 > 265) {
          pdf.addPage();
          y = 20;
        }

        pdf.text(wrapped, 15, y);
        y += wrapped.length * 6;
      });

      // Products table
      y += 10;

      if (y > 245) {
        pdf.addPage();
        y = 20;
      }

      pdf.setTextColor(...green);
      pdf.setFontSize(13);
      pdf.setFont("helvetica", "bold");
      pdf.text("Ordered Products", 15, y);

      y += 9;

      const left = 15;
      const right = pageWidth - 15;
      const nameWidth = 78;
      const qtyX = 105;
      const priceX = 135;
      const totalX = right;

      pdf.setFillColor(230, 240, 232);
      pdf.rect(left, y - 6, pageWidth - 30, 10, "F");

      pdf.setTextColor(...green);
      pdf.setFontSize(9);
      pdf.text("Product", left + 2, y);
      pdf.text("Qty", qtyX, y);
      pdf.text("Price", priceX, y);
      pdf.text("Amount", totalX, y, { align: "right" });

      y += 10;

      pdf.setTextColor(50, 50, 50);
      pdf.setFont("helvetica", "normal");

      (order.items || []).forEach((item) => {
        const nameLines = pdf.splitTextToSize(
          String(item.name || "Product"),
          nameWidth
        );

        const rowHeight = Math.max(8, nameLines.length * 5);

        if (y + rowHeight > 265) {
          pdf.addPage();
          y = 20;
        }

        pdf.text(nameLines, left + 2, y);
        pdf.text(String(item.quantity || 0), qtyX, y);
        pdf.text(`Rs. ${Number(item.price || 0).toFixed(2)}`, priceX, y);
        pdf.text(
          `Rs. ${(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}`,
          totalX,
          y,
          { align: "right" }
        );

        y += rowHeight + 3;
      });

      // Payment details
      y += 7;

      if (y + 45 > 275) {
        pdf.addPage();
        y = 20;
      }

      pdf.setDrawColor(210, 210, 210);
      pdf.line(15, y, right, y);

      y += 10;

      pdf.setTextColor(...gray);
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");

      pdf.text(
        `Payment Method: ${
          order.paymentMethod === "COD"
            ? "Cash on Delivery"
            : order.paymentMethod || "Not provided"
        }`,
        15,
        y
      );

      y += 7;

      pdf.text(
        `Payment Status: ${order.paymentStatus || "Not provided"}`,
        15,
        y
      );

      y += 12;

      pdf.setTextColor(...green);
      pdf.setFontSize(15);
      pdf.setFont("helvetica", "bold");

      pdf.text(
        `Grand Total: Rs. ${Number(order.totalAmount || 0).toFixed(2)}`,
        right,
        y,
        { align: "right" }
      );

      // Footer
      const pageCount = pdf.internal.getNumberOfPages();

      for (let i = 1; i <= pageCount; i++) {
        pdf.setPage(i);
        pdf.setFontSize(8);
        pdf.setTextColor(130, 130, 130);

        pdf.text(
          "Thank you for shopping with Maruti Doodh Dairy!",
          pageWidth / 2,
          287,
          { align: "center" }
        );
      }

      pdf.save(`Maruti-Dairy-Invoice-${String(order._id).slice(-8)}.pdf`);

      toast.success("Invoice downloaded successfully!");
    } catch (error) {
      console.error("Invoice download error:", error);
      toast.error("Unable to generate invoice. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-[#fffdf5]">
      <section className="bg-green-950 text-white text-center py-14 px-6">
        <p className="text-yellow-400 font-bold tracking-[4px]">
          YOUR ACCOUNT
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
          My Orders
        </h1>

        <p className="text-green-100 mt-4">
          Track and manage your dairy orders.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-14">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-green-950">
              Order History
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {orders.length} {orders.length === 1 ? "Order" : "Orders"}
            </p>
          </div>

          <button
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center gap-2 text-green-900 font-bold bg-white border border-green-100 px-5 py-3 rounded-xl hover:bg-green-50 transition disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="text-center py-16 text-green-900">
            Loading your orders...
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-700 rounded-xl p-5">
            {error}

            <button
              onClick={fetchOrders}
              className="block mt-3 font-bold underline"
            >
              Try Again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
            <ShoppingBag
              size={50}
              className="mx-auto text-green-900"
            />

            <h2 className="text-2xl font-bold text-green-950 mt-5">
              No Orders Yet
            </h2>

            <p className="text-gray-500 mt-3">
              Your placed orders will appear here.
            </p>

            <Link
              to="/products"
              className="inline-block bg-green-950 text-white px-7 py-3 rounded-full mt-6 font-bold"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => {
              const isExpanded = expandedOrderId === order._id;

              return (
                <div
                  key={order._id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleOrder(order._id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 md:p-6 hover:bg-green-50/50 transition"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-green-100 text-green-900 flex items-center justify-center shrink-0">
                          <Package size={24} />
                        </div>

                        <div>
                          <h3 className="font-extrabold text-green-950">
                            Order #{orders.length - index}
                          </h3>

                          <p className="text-xs text-gray-500 mt-1 break-all">
                            ID: {order._id}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-3 py-2 rounded-full text-xs font-bold ${
                          statusStyles[order.orderStatus] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {order.orderStatus?.replaceAll("_", " ") || "UNKNOWN"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-gray-100">
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <CalendarDays size={15} />
                          {formatDate(order.createdAt)}
                        </span>

                        <span className="flex items-center gap-1">
                          <ShoppingBag size={15} />
                          {getProductCount(order.items)} Items
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="text-lg font-extrabold text-green-950">
                          ₹{order.totalAmount}
                        </p>

                        <span className="flex items-center gap-1 text-sm font-bold text-green-800">
                          {isExpanded ? "Hide Details" : "View Details"}

                          {isExpanded ? (
                            <ChevronUp size={19} />
                          ) : (
                            <ChevronDown size={19} />
                          )}
                        </span>
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-gray-100 p-5 md:p-7 bg-white">
                      <div className="flex flex-wrap justify-between items-center gap-4 mb-5">
                        <h3 className="text-xl font-extrabold text-green-950">
                          Complete Order Details
                        </h3>

                        <button
                          type="button"
                          onClick={() => downloadInvoice(order)}
                          className="flex items-center justify-center gap-2 bg-green-950 hover:bg-green-800 text-white font-bold px-5 py-3 rounded-xl transition"
                        >
                          <Download size={18} />
                          Download Invoice PDF
                        </button>
                      </div>

                      <div className="bg-green-50 rounded-xl p-4 mb-6">
                        <p className="text-sm text-gray-500">
                          Full Order ID
                        </p>

                        <p className="font-bold text-green-950 break-all mt-1">
                          {order._id}
                        </p>

                        <p className="text-sm text-gray-500 mt-3">
                          Ordered on: {formatDate(order.createdAt)}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-extrabold text-green-950 mb-4">
                          Ordered Products
                        </h4>

                        <div className="space-y-4">
                          {order.items?.map((item, itemIndex) => (
                            <div
                              key={`${item.productId}-${itemIndex}`}
                              className="flex justify-between gap-4 border-b border-gray-100 pb-4"
                            >
                              <div>
                                <p className="font-bold text-green-950">
                                  {item.name}
                                </p>

                                <p className="text-sm text-gray-500 mt-1">
                                  ₹{item.price} × {item.quantity}
                                </p>
                              </div>

                              <p className="font-bold text-green-950">
                                ₹{item.price * item.quantity}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 bg-green-50 rounded-xl p-5">
                        <h4 className="font-bold text-green-950 flex items-center gap-2">
                          <MapPin size={19} />
                          Delivery Address
                        </h4>

                        <p className="text-sm text-gray-700 mt-3">
                          {order.customerName}
                        </p>

                        <p className="text-sm text-gray-600 mt-1">
                          {order.mobile}
                        </p>

                        <p className="text-sm text-gray-600 mt-2">
                          {order.address}
                        </p>
                      </div>

                      <div className="mt-6 border border-gray-100 rounded-xl p-5">
                        <h4 className="font-bold text-green-950 flex items-center gap-2">
                          <CreditCard size={19} />
                          Payment Details
                        </h4>

                        <div className="flex justify-between gap-3 mt-4">
                          <span className="text-sm text-gray-500">
                            Payment Method
                          </span>

                          <span className="font-semibold text-green-950">
                            {order.paymentMethod === "COD"
                              ? "Cash on Delivery"
                              : order.paymentMethod}
                          </span>
                        </div>

                        <div className="flex justify-between gap-3 mt-3">
                          <span className="text-sm text-gray-500">
                            Payment Status
                          </span>

                          <span className="font-semibold text-green-950">
                            {order.paymentStatus}
                          </span>
                        </div>

                        <div className="flex justify-between gap-3 mt-4 pt-4 border-t">
                          <span className="font-bold text-green-950">
                            Total Amount
                          </span>

                          <span className="text-xl font-extrabold text-green-950">
                            ₹{order.totalAmount}
                          </span>
                        </div>
                      </div>

                      <OrderTracking status={order.orderStatus} />

                      {["PLACED", "CONFIRMED"].includes(order.orderStatus) && (
                        <button
                          onClick={() => handleCancelOrder(order._id)}
                          className="mt-6 w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default MyOrders;
