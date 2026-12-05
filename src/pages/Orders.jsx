
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  RefreshCw,
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle,
  Package,
  User,
  Phone,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  CreditCard,
  Receipt,
  ArrowLeft,
  Filter,
  Trash2
} from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

const statuses = [
  "PLACED",
  "CONFIRMED",
  "PROCESSING",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED"
];

const statusStyles = {
  PLACED: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  OUT_FOR_DELIVERY: "bg-orange-100 text-orange-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800"
};

const formatStatus = (status) =>
  status?.replaceAll("_", " ") || "UNKNOWN";

const formatDate = (date) =>
  new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  });

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function printInvoice(order) {
  const invoiceWindow = window.open("", "_blank", "width=900,height=700");

  if (!invoiceWindow) {
    toast.error("Please allow popups to print invoice.");
    return;
  }

  const items = (order.items || []).map((item, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHTML(item.name)}</td>
      <td>${Number(item.quantity)}</td>
      <td>₹${Number(item.price).toFixed(2)}</td>
      <td>₹${(Number(item.price) * Number(item.quantity)).toFixed(2)}</td>
    </tr>
  `).join("");

  const paidLabel =
    order.paymentStatus === "PAID"
      ? "PAID"
      : "NOT PAID / PENDING";

  invoiceWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice - ${escapeHTML(order._id)}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <style>
        * { box-sizing: border-box; }
        body {
          font-family: Arial, sans-serif;
          color: #1f2937;
          margin: 0;
          padding: 35px;
        }
        .invoice { max-width: 800px; margin: auto; }
        .header {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          border-bottom: 3px solid #14532d;
          padding-bottom: 20px;
        }
        h1 { color: #14532d; margin: 0 0 8px; }
        h2 { margin-top: 30px; color: #14532d; }
        .muted { color: #6b7280; font-size: 13px; }
        .details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          margin: 25px 0;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
        }
        th, td {
          border: 1px solid #d1d5db;
          padding: 12px;
          text-align: left;
          font-size: 13px;
        }
        th { background: #f0fdf4; }
        .total {
          text-align: right;
          font-size: 22px;
          font-weight: bold;
          color: #14532d;
          margin-top: 20px;
        }
        .footer {
          margin-top: 50px;
          text-align: center;
          border-top: 1px solid #ddd;
          padding-top: 20px;
        }
        @media print {
          body { padding: 10px; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="invoice">
        <div class="header">
          <div>
            <h1>Maruti Doodh Dairy</h1>
            <p class="muted">Fresh Dairy Products</p>
          </div>
          <div>
            <h2>INVOICE</h2>
            <p>Order ID: ${escapeHTML(order._id)}</p>
            <p>Date: ${escapeHTML(new Date(order.createdAt).toLocaleString("en-IN"))}</p>
          </div>
        </div>

        <div class="details">
          <div>
            <h3>Bill To</h3>
            <p><strong>${escapeHTML(order.customerName)}</strong></p>
            <p>${escapeHTML(order.mobile)}</p>
            <p>${escapeHTML(order.address)}</p>
          </div>
          <div>
            <h3>Payment Details</h3>
            <p>Method: ${escapeHTML(order.paymentMethod)}</p>
            <p>Payment Status: ${escapeHTML(paidLabel)}</p>
            <p>Order Status: ${escapeHTML(order.orderStatus)}</p>
          </div>
        </div>

        <h2>Order Items</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>${items}</tbody>
        </table>

        <div class="total">
          Grand Total: ₹${Number(order.totalAmount).toFixed(2)}
        </div>

        <div class="footer">
          <strong>Thank you for shopping with Maruti Doodh Dairy!</strong>
          <p class="muted">This is a computer-generated invoice.</p>
        </div>

        <button class="no-print" onclick="window.print()">
          Print Invoice
        </button>
      </div>
    </body>
    </html>
  `);

  invoiceWindow.document.close();
}

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const limit = 10;

  const authConfig = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("adminToken")}`
    }
  };

  // FETCH ALL ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const response = await API.get("/orders", authConfig);

      const sortedOrders = (response.data.orders || []).sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setOrders(sortedOrders);

      setSelectedOrder((previous) => {
        if (!previous) return null;

        return sortedOrders.find(
          (order) => order._id === previous._id
        ) || null;
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Orders load nahi ho paye. Please login again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      window.location.href = "/admin/login";
      return;
    }

    fetchOrders();
  }, []);

  // UPDATE ORDER STATUS
  const updateStatus = async (orderId, status) => {
    try {
      setUpdatingId(orderId);

      await API.patch(
        `/orders/${orderId}/status`,
        { status },
        authConfig
      );

      setOrders((previous) =>
        previous.map((order) =>
          order._id === orderId
            ? { ...order, orderStatus: status }
            : order
        )
      );

      setSelectedOrder((previous) =>
        previous?._id === orderId
          ? { ...previous, orderStatus: status }
          : previous
      );

      toast.success("Order status updated!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Unable to update order status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // DELETE ORDER
  const handleDeleteOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this order? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(orderId);

      const response = await API.delete(
        `/orders/${orderId}`,
        authConfig
      );

      // Remove deleted order from frontend
      setOrders((previous) =>
        previous.filter((order) => order._id !== orderId)
      );

      // Close modal if the deleted order was selected
      setSelectedOrder((previous) =>
        previous?._id === orderId ? null : previous
      );

      toast.success(
        response.data.message || "Order deleted successfully!"
      );

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Unable to delete order."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // SEARCH AND FILTER
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        order.customerName?.toLowerCase().includes(searchText) ||
        order.mobile?.includes(searchText) ||
        order._id?.toLowerCase().includes(searchText);

      const matchesStatus =
        filterStatus === "ALL" ||
        order.orderStatus === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, filterStatus]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / limit)
  );

  const currentOrders = filteredOrders.slice(
    (page - 1) * limit,
    page * limit
  );

  useEffect(() => {
    setPage(1);
  }, [search, filterStatus]);

  // Keep current page valid after deletion
  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const countStatus = (status) =>
    orders.filter((order) => order.orderStatus === status).length;

  return (
    <div className="min-h-screen bg-[#f5f6f0] p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-green-800">
              <ShoppingBag size={17} />
              ADMIN / ORDERS
            </div>

            <h1 className="text-3xl font-black text-green-950 md:text-4xl">
              Order Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              View, track and manage all customer orders.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={fetchOrders}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-green-900 px-4 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/admin/dashboard"
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 font-semibold text-green-950 shadow-sm hover:bg-green-50"
            >
              <ArrowLeft size={17} />
              Dashboard
            </Link>
          </div>
        </div>

        {/* STATS */}
        <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-5">
          <StatCard
            title="Total Orders"
            value={orders.length}
            icon={<ShoppingBag />}
          />

          <StatCard
            title="Placed"
            value={countStatus("PLACED")}
            icon={<Clock />}
          />

          <StatCard
            title="Processing"
            value={countStatus("PROCESSING")}
            icon={<Package />}
          />

          <StatCard
            title="Out for Delivery"
            value={countStatus("OUT_FOR_DELIVERY")}
            icon={<Truck />}
          />

          <StatCard
            title="Delivered"
            value={countStatus("DELIVERED")}
            icon={<CheckCircle />}
          />
        </div>

        {/* FILTER SECTION */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={19} className="text-green-800" />
            <h2 className="font-bold text-green-950">
              Search & Filter Orders
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer, mobile or Order ID..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none transition focus:border-green-800"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-green-800"
            >
              <option value="ALL">All Orders</option>

              {statuses.map((status) => (
                <option key={status} value={status}>
                  {formatStatus(status)}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            {filteredOrders.length} orders found
          </p>
        </div>

        {/* ORDERS TABLE */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
            <div>
              <h2 className="text-xl font-extrabold text-green-950">
                All Customer Orders
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Latest orders appear first.
              </p>
            </div>

            <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-800">
              {filteredOrders.length} Orders
            </span>
          </div>

          {loading ? (
            <div className="p-16 text-center text-gray-500">
              <RefreshCw
                className="mx-auto mb-3 animate-spin text-green-800"
                size={30}
              />
              Loading orders...
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-16 text-center">
              <ShoppingBag
                size={45}
                className="mx-auto mb-4 text-gray-300"
              />

              <h3 className="text-xl font-bold text-gray-700">
                No Orders Found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1150px] text-left">
                  <thead className="bg-[#f8f9f5] text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-5 py-4">Order ID</th>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Order Date</th>
                      <th className="px-5 py-4">Amount</th>
                      <th className="px-5 py-4">Payment</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4 text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {currentOrders.map((order, index) => (
                      <tr
                        key={order._id}
                        className="transition hover:bg-green-50/40"
                      >
                        <td className="px-5 py-5">
                          <p className="font-bold text-green-950">
                            #{order._id.slice(-8).toUpperCase()}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            #{(page - 1) * limit + index + 1}
                          </p>
                        </td>

                        <td className="px-5 py-5">
                          <p className="font-bold text-gray-800">
                            {order.customerName}
                          </p>

                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                            <Phone size={12} />
                            {order.mobile}
                          </p>
                        </td>

                        <td className="px-5 py-5 text-sm text-gray-600">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="px-5 py-5 font-extrabold text-green-900">
                          ₹{Number(order.totalAmount).toFixed(2)}
                        </td>

                        <td className="px-5 py-5">
                          <p className="text-sm font-semibold text-gray-800">
                            {order.paymentMethod}
                          </p>

                          <p
                            className={`mt-1 text-xs font-bold ${
                              order.paymentStatus === "PAID"
                                ? "text-green-700"
                                : "text-orange-600"
                            }`}
                          >
                            {order.paymentStatus}
                          </p>
                        </td>

                        <td className="px-5 py-5">
                          <span
                            className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${
                              statusStyles[order.orderStatus] ||
                              "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {formatStatus(order.orderStatus)}
                          </span>
                        </td>

                        {/* ACTION BUTTONS */}
                        <td className="px-5 py-5">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="inline-flex items-center gap-2 rounded-lg bg-green-900 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
                            >
                              <Eye size={16} />
                              Details
                            </button>

                            <button
                              onClick={() =>
                                handleDeleteOrder(order._id)
                              }
                              disabled={deletingId === order._id}
                              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {deletingId === order._id ? (
                                <RefreshCw
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={16} />
                              )}

                              {deletingId === order._id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* PAGINATION */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t bg-gray-50 px-5 py-4">
                <p className="text-sm text-gray-600">
                  Page {page} of {totalPages}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setPage((p) => Math.max(1, p - 1))
                    }
                    disabled={page === 1}
                    className="flex items-center gap-1 rounded-lg border bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40"
                  >
                    <ChevronLeft size={17} />
                    Previous
                  </button>

                  <button
                    onClick={() =>
                      setPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={page === totalPages}
                    className="flex items-center gap-1 rounded-lg border bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40"
                  >
                    Next
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ORDER DETAILS MODAL */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm md:p-6"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-green-950 p-5 text-white md:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-green-200">
                  Complete Order Details
                </p>

                <h2 className="mt-2 text-xl font-black md:text-2xl">
                  Order #{selectedOrder._id.slice(-8).toUpperCase()}
                </h2>

                <p className="mt-2 text-sm text-green-200">
                  {formatDate(selectedOrder.createdAt)}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-xl p-2 transition hover:bg-white/10"
                aria-label="Close details"
              >
                <X size={23} />
              </button>
            </div>

            <div className="space-y-6 p-5 md:p-6">

              {/* ORDER STATUS */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-100 p-4">
                <div>
                  <p className="text-sm font-bold text-gray-500">
                    Current Order Status
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Latest order progress
                  </p>
                </div>

                <span
                  className={`rounded-full px-4 py-2 text-xs font-bold ${
                    statusStyles[selectedOrder.orderStatus] ||
                    "bg-gray-100 text-gray-700"
                  }`}
                >
                  {formatStatus(selectedOrder.orderStatus)}
                </span>
              </div>

              {/* CUSTOMER AND PAYMENT */}
              <div className="grid gap-4 md:grid-cols-2">
                <DetailCard
                  title="Customer Information"
                  icon={<User size={19} />}
                >
                  <DetailRow
                    label="Customer Name"
                    value={selectedOrder.customerName}
                  />

                  <DetailRow
                    label="Mobile Number"
                    value={selectedOrder.mobile}
                  />

                  <DetailRow
                    label="Delivery Address"
                    value={selectedOrder.address}
                  />
                </DetailCard>

                <DetailCard
                  title="Payment Information"
                  icon={<CreditCard size={19} />}
                >
                  <DetailRow
                    label="Payment Method"
                    value={selectedOrder.paymentMethod}
                  />

                  <DetailRow
                    label="Payment Status"
                    value={selectedOrder.paymentStatus}
                  />

                  <DetailRow
                    label="Order Date"
                    value={formatDate(selectedOrder.createdAt)}
                  />
                </DetailCard>
              </div>

              {/* PRODUCTS */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-extrabold text-green-950">
                  <Package size={20} />
                  Ordered Products ({selectedOrder.items?.length || 0})
                </h3>

                <div className="overflow-hidden rounded-xl border">
                  <div className="grid grid-cols-4 gap-2 bg-gray-50 p-3 text-xs font-bold text-gray-500">
                    <span className="col-span-2">PRODUCT</span>
                    <span className="text-center">QTY</span>
                    <span className="text-right">TOTAL</span>
                  </div>

                  {(selectedOrder.items || []).map((item, index) => (
                    <div
                      key={item._id || index}
                      className="grid grid-cols-4 items-center gap-2 border-t p-3 text-sm"
                    >
                      <div className="col-span-2">
                        <p className="font-bold text-gray-800">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          ₹{Number(item.price).toFixed(2)} per unit
                        </p>
                      </div>

                      <span className="text-center text-gray-700">
                        {item.quantity}
                      </span>

                      <span className="text-right font-bold text-gray-800">
                        ₹{(
                          Number(item.price) * Number(item.quantity)
                        ).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* TOTAL */}
              <div className="rounded-xl border border-green-100 bg-green-50 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-green-950">
                      Grand Total
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Payment: {selectedOrder.paymentStatus}
                    </p>
                  </div>

                  <p className="text-2xl font-black text-green-900">
                    ₹{Number(selectedOrder.totalAmount).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* INVOICE */}
              <button
                onClick={() => printInvoice(selectedOrder)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-900 py-3.5 font-bold text-white transition hover:bg-green-800"
              >
                <Receipt size={19} />
                Print Invoice
              </button>

              {/* DELETE ORDER */}
              <button
                onClick={() => handleDeleteOrder(selectedOrder._id)}
                disabled={deletingId === selectedOrder._id}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deletingId === selectedOrder._id ? (
                  <RefreshCw
                    size={19}
                    className="animate-spin"
                  />
                ) : (
                  <Trash2 size={19} />
                )}

                {deletingId === selectedOrder._id
                  ? "Deleting Order..."
                  : "Delete This Order"}
              </button>

              {/* UPDATE STATUS */}
              <div className="border-t pt-5">
                <label className="mb-2 block font-bold text-green-950">
                  Update Order Status
                </label>

                <select
                  value={selectedOrder.orderStatus}
                  disabled={updatingId === selectedOrder._id}
                  onChange={(e) =>
                    updateStatus(selectedOrder._id, e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-green-800 disabled:opacity-50"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {formatStatus(status)}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  Status changes are saved to the server.
                </p>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-800">
        {icon}
      </div>

      <p className="mt-4 text-sm text-gray-500">{title}</p>

      <h2 className="mt-1 text-3xl font-black text-green-950">
        {value}
      </h2>
    </div>
  );
}

function DetailCard({ title, icon, children }) {
  return (
    <div className="rounded-xl border border-gray-100 p-4">
      <h3 className="mb-4 flex items-center gap-2 font-bold text-green-950">
        <span className="text-green-800">{icon}</span>
        {title}
      </h3>

      <div className="space-y-4">{children}</div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500">
        {label}
      </p>

      <p className="mt-1 whitespace-pre-line break-words text-sm font-semibold text-gray-800">
        {value || "Not available"}
      </p>
    </div>
  );
}

export default Orders;
