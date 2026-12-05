
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Plus,
  LogOut,
  ShoppingBag,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  Save,
  IndianRupee,
  AlertCircle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Users,
  ArrowUpRight,
  CalendarDays,
  Milk,
  Clock3,
  Menu,
  ChevronRight,
  Wallet,
  Search,
  Boxes,
  Activity,
  UserCheck,
  LogIn
} from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

const emptyForm = {
  name: "",
  description: "",
  category: "Milk",
  price: "",
  unit: "Litre",
  image: "",
  stock: 0,
  isAvailable: true
};

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);

const formatDateTime = (date) => {
  if (!date) return "Never";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

const statusStyles = {
  PLACED: "bg-blue-50 text-blue-700",
  CONFIRMED: "bg-indigo-50 text-indigo-700",
  PROCESSING: "bg-amber-50 text-amber-700",
  OUT_FOR_DELIVERY: "bg-purple-50 text-purple-700",
  DELIVERED: "bg-green-50 text-green-700",
  CANCELLED: "bg-red-50 text-red-700"
};

const statusLabels = {
  PLACED: "Placed",
  CONFIRMED: "Confirmed",
  PROCESSING: "Processing",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled"
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  const [loading, setLoading] = useState(true);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("adminToken");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetchProducts();
    fetchAnalytics();

    // Refresh analytics every 30 seconds
    const interval = setInterval(() => {
      fetchAnalytics();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await API.get("/products");

      setProducts(response.data.products || []);
    } catch (error) {
      toast.error("Products load nahi ho paye.");
    } finally {
      setLoading(false);
    }
  };

  // FETCH ANALYTICS
  const fetchAnalytics = async () => {
    try {
      setAnalyticsLoading(true);

      const response = await API.get(
        "/orders/analytics",
        authConfig
      );

      setAnalytics(response.data.analytics);
    } catch (error) {
      console.error("Analytics Error:", error);
      toast.error("Dashboard analytics load nahi ho payi.");
    } finally {
      setAnalyticsLoading(false);
    }
  };

  // REFRESH ALL DASHBOARD DATA
  const refreshDashboard = async () => {
    await Promise.all([
      fetchProducts(),
      fetchAnalytics()
    ]);
  };

  // ADD PRODUCT
  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  // EDIT PRODUCT
  const openEditForm = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      category: product.category || "Milk",
      price: product.price ?? "",
      unit: product.unit || "Litre",
      image: product.image || "",
      stock: product.stock ?? 0,
      isAvailable: product.isAvailable ?? true
    });

    setShowForm(true);
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // SAVE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || form.price === "") {
      toast.error("Product name aur price required hain.");
      return;
    }

    const payload = {
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock)
    };

    if (
      !Number.isFinite(payload.price) ||
      payload.price < 0 ||
      !Number.isFinite(payload.stock) ||
      payload.stock < 0
    ) {
      toast.error("Price aur stock valid numbers hone chahiye.");
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        await API.put(
          `/products/${editingId}`,
          payload,
          authConfig
        );

        toast.success("Product updated successfully!");
      } else {
        await API.post(
          "/products",
          payload,
          authConfig
        );

        toast.success("Product added successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);

      await fetchProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Product save nahi ho paya."
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Kya tum sach mein ye product delete karna chahte ho?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/products/${id}`, authConfig);

      toast.success("Product deleted successfully!");

      await fetchProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Product delete nahi hua."
      );
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("adminToken");

    toast.success("Admin logged out.");

    navigate("/admin/login");
  };

  // INVENTORY STATISTICS
  const availableCount = products.filter(
    (product) => product.isAvailable
  ).length;

  const lowStockCount = products.filter(
    (product) =>
      Number(product.stock) > 0 &&
      Number(product.stock) <= 10
  ).length;

  const outOfStockCount = products.filter(
    (product) => Number(product.stock) <= 0
  ).length;

  const lowStockProducts = products.filter(
    (product) => Number(product.stock) <= 10
  );

  // STOCK STATUS
  const getStockStatus = (stock) => {
    const quantity = Number(stock);

    if (quantity <= 0) {
      return {
        label: "Out of Stock",
        className: "bg-red-50 text-red-700",
        icon: XCircle
      };
    }

    if (quantity <= 10) {
      return {
        label: "Low Stock",
        className: "bg-amber-50 text-amber-700",
        icon: AlertCircle
      };
    }

    return {
      label: "In Stock",
      className: "bg-green-50 text-green-700",
      icon: CheckCircle
    };
  };

  // SEVEN DAYS SALES CHART
  const chartData = useMemo(() => {
    const sales = analytics?.dailySales || [];

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));

      const dateKey = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
      ].join("-");

      const existing = sales.find(
        (item) => item._id === dateKey
      );

      return {
        date: dateKey,
        label: date.toLocaleDateString("en-IN", {
          weekday: "short"
        }),
        revenue: existing?.revenue || 0,
        orders: existing?.orders || 0
      };
    });
  }, [analytics]);

  const maxRevenue = Math.max(
    ...chartData.map((item) => item.revenue),
    1
  );

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const orderStatuses = [
    "PLACED",
    "CONFIRMED",
    "PROCESSING",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
    "CANCELLED"
  ];

  const getStatusCount = (status) =>
    analytics?.statusData?.find(
      (item) => item._id === status
    )?.count || 0;

  const totalStatusOrders = analytics?.totalOrders || 0;

  return (
    <div className="min-h-screen bg-[#f5f6f0] text-slate-800">

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden lg:flex w-[260px] shrink-0 flex-col bg-[#102f24] text-white px-6 py-8">

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#d9e9bd] text-[#173c2b] flex items-center justify-center">
              <Milk size={27} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                Maruti Dairy
              </h1>
              <p className="text-[10px] tracking-[2px] text-green-300 mt-1">
                ADMIN PANEL
              </p>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-[10px] font-bold tracking-[2px] text-green-400 mb-5">
              MAIN MENU
            </p>

            <nav className="space-y-2">

              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#d9e9bd] text-[#173c2b] font-bold">
                <LayoutDashboard size={19} />
                Dashboard
              </div>

              <button
                onClick={() => {
                  document.getElementById("products-section")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-green-100 hover:bg-white/10 transition text-left"
              >
                <Package size={19} />
                Products
              </button>

              <button
                onClick={() => navigate("/admin/orders")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-green-100 hover:bg-white/10 transition text-left"
              >
                <ShoppingBag size={19} />
                Orders Management
              </button>

            </nav>
          </div>

          <div className="mt-auto">

            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-6">
              <div className="flex items-center gap-2 text-green-300">
                <CheckCircle size={17} />
                <span className="text-xs font-semibold">
                  System status
                </span>
              </div>

              <p className="text-sm text-white mt-2">
                Admin panel is active
              </p>
              <p className="text-xs text-green-300 mt-1">
                Manage your dairy business
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/10 transition"
            >
              <LogOut size={19} />
              Logout
            </button>

            <p className="text-[10px] text-green-500 mt-8">
              MARUTI DOODH DAIRY
            </p>
          </div>
        </aside>

        {/* MAIN AREA */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 xl:p-9">

          {/* TOP HEADER */}
          <header className="flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="lg:hidden p-2 rounded-xl bg-white border border-[#e6e8dc]"
              >
                <Menu size={21} />
              </button>

              <div>
                <p className="text-xs sm:text-sm text-slate-500">
                  Welcome back, Admin
                </p>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173c2b]">
                  Dashboard Overview
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">

              <button
                onClick={refreshDashboard}
                className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#e6e8dc] hover:bg-[#edf2e6] transition text-sm font-semibold"
              >
                <RefreshCw
                  size={16}
                  className={loading || analyticsLoading ? "animate-spin" : ""}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <button
                onClick={handleLogout}
                className="lg:hidden p-2.5 rounded-xl bg-red-50 text-red-700"
              >
                <LogOut size={18} />
              </button>

              <div className="hidden sm:flex items-center gap-3 bg-white rounded-xl border border-[#e6e8dc] px-3 py-2">
                <div className="w-9 h-9 rounded-full bg-[#dce9c8] text-[#173c2b] flex items-center justify-center font-bold">
                  A
                </div>
                <div>
                  <p className="text-sm font-bold">Administrator</p>
                  <p className="text-[11px] text-slate-500">Store Manager</p>
                </div>
              </div>
            </div>

          </header>

          {/* MOBILE NAVIGATION */}
          {showMobileMenu && (
            <div className="lg:hidden mt-4 bg-[#102f24] rounded-2xl p-4 text-white space-y-2">

              <button
                onClick={() => setShowMobileMenu(false)}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/10"
              >
                <LayoutDashboard size={18} />
                Dashboard
              </button>

              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  document.getElementById("products-section")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
                className="w-full flex items-center gap-3 p-3"
              >
                <Package size={18} />
                Products
              </button>

              <button
                onClick={() => navigate("/admin/orders")}
                className="w-full flex items-center gap-3 p-3"
              >
                <ShoppingBag size={18} />
                Orders Management
              </button>
            </div>
          )}

          {/* WELCOME BANNER */}
          <section className="mt-7 rounded-[26px] overflow-hidden bg-[#173c2b] text-white relative">

            <div className="absolute -right-12 -top-24 w-72 h-72 rounded-full border-[35px] border-white/5" />
            <div className="absolute right-36 -bottom-28 w-64 h-64 rounded-full bg-[#d9e9bd]/10" />

            <div className="relative z-10 p-6 sm:p-9 flex flex-wrap items-center justify-between gap-6">

              <div className="max-w-xl">
                <p className="text-xs font-bold tracking-[2px] text-[#d9e9bd]">
                  YOUR DAIRY BUSINESS AT A GLANCE
                </p>

                <h3 className="text-2xl sm:text-3xl font-extrabold mt-3 leading-tight">
                  Fresh Products.
                  <br />
                  Better Business.
                </h3>

                <p className="text-sm text-green-100/80 mt-3 max-w-md">
                  Monitor sales, manage inventory and keep track of your
                  dairy business from one place.
                </p>

                <button
                  onClick={() => navigate("/admin/orders")}
                  className="mt-5 inline-flex items-center gap-2 bg-[#d9e9bd] text-[#173c2b] px-5 py-3 rounded-xl text-sm font-bold hover:bg-white transition"
                >
                  Manage Orders
                  <ArrowUpRight size={17} />
                </button>
              </div>

              <div className="hidden sm:flex w-36 h-36 rounded-full border border-white/20 bg-white/5 items-center justify-center">
                <Milk size={75} className="text-[#d9e9bd]" strokeWidth={1.2} />
              </div>

            </div>
          </section>

          {/* BUSINESS OVERVIEW */}
          <section className="mt-8">

            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-[#173c2b] text-lg">
                Business Overview
              </h3>
              <span className="text-xs text-slate-500">
                Live dashboard data
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-4">

              {/* REVENUE */}
              <div className="bg-white rounded-2xl p-5 border border-[#e9ebdf] shadow-sm hover:-translate-y-1 transition">

                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-green-50 text-green-800 flex items-center justify-center">
                    <Wallet size={21} />
                  </div>
                  <TrendingUp size={18} className="text-green-600" />
                </div>

                <p className="text-sm text-slate-500 mt-4">
                  Total Revenue
                </p>

                <h3 className="text-2xl font-extrabold text-[#173c2b] mt-1">
                  {analyticsLoading ? "..." : currency(analytics?.totalRevenue)}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  Excluding cancelled orders
                </p>
              </div>

              {/* ORDERS */}
              <div className="bg-white rounded-2xl p-5 border border-[#e9ebdf] shadow-sm hover:-translate-y-1 transition">

                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                    <ShoppingBag size={21} />
                  </div>
                  <ArrowUpRight size={18} className="text-blue-600" />
                </div>

                <p className="text-sm text-slate-500 mt-4">
                  Total Orders
                </p>

                <h3 className="text-2xl font-extrabold text-[#173c2b] mt-1">
                  {analyticsLoading ? "..." : analytics?.totalOrders ?? 0}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  All time orders
                </p>
              </div>

              {/* PRODUCTS */}
              <div className="bg-white rounded-2xl p-5 border border-[#e9ebdf] shadow-sm hover:-translate-y-1 transition">

                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                    <Boxes size={21} />
                  </div>
                  <Package size={18} className="text-amber-600" />
                </div>

                <p className="text-sm text-slate-500 mt-4">
                  Total Products
                </p>

                <h3 className="text-2xl font-extrabold text-[#173c2b] mt-1">
                  {loading ? "..." : products.length}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  {availableCount} available products
                </p>
              </div>

              {/* CUSTOMERS */}
              <div className="bg-white rounded-2xl p-5 border border-[#e9ebdf] shadow-sm hover:-translate-y-1 transition">

                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                    <Users size={21} />
                  </div>
                  <TrendingUp size={18} className="text-purple-600" />
                </div>

                <p className="text-sm text-slate-500 mt-4">
                  Registered Customers
                </p>

                <h3 className="text-2xl font-extrabold text-[#173c2b] mt-1">
                  {analyticsLoading ? "..." : analytics?.totalCustomers ?? 0}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  Customer accounts
                </p>
              </div>

            </div>
          </section>

          {/* CUSTOMER ACTIVITY ANALYTICS */}
          <section className="mt-8">

            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="font-extrabold text-[#173c2b] text-lg">
                  Customer Activity
                </h3>

                <p className="text-xs text-slate-500 mt-1">
                  Login and website activity overview
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-green-800 bg-green-50 px-3 py-2 rounded-lg">
                <Activity size={15} />
                Updates every 30 seconds
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

              {/* TOTAL CUSTOMERS */}
              <div className="bg-white rounded-2xl p-5 border border-[#e9ebdf] shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                  <Users size={21} />
                </div>

                <p className="text-sm text-slate-500 mt-4">
                  Total Customers
                </p>

                <h3 className="text-2xl font-extrabold text-[#173c2b] mt-1">
                  {analyticsLoading ? "..." : analytics?.totalCustomers ?? 0}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  Registered accounts
                </p>
              </div>

              {/* LOGGED IN CUSTOMERS */}
              <div className="bg-white rounded-2xl p-5 border border-[#e9ebdf] shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <UserCheck size={21} />
                </div>

                <p className="text-sm text-slate-500 mt-4">
                  Customers Logged In
                </p>

                <h3 className="text-2xl font-extrabold text-[#173c2b] mt-1">
                  {analyticsLoading ? "..." : analytics?.totalLoggedInCustomers ?? 0}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  Unique customers
                </p>
              </div>

              {/* TOTAL LOGIN EVENTS */}
              <div className="bg-white rounded-2xl p-5 border border-[#e9ebdf] shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <LogIn size={21} />
                </div>

                <p className="text-sm text-slate-500 mt-4">
                  Total Login Events
                </p>

                <h3 className="text-2xl font-extrabold text-[#173c2b] mt-1">
                  {analyticsLoading ? "..." : analytics?.totalLoginEvents ?? 0}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  Successful logins and registrations
                </p>
              </div>

              {/* ACTIVE CUSTOMERS */}
              <div className="bg-white rounded-2xl p-5 border border-[#e9ebdf] shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
                    <Activity size={21} />
                  </div>

                  <span className="flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    LIVE
                  </span>
                </div>

                <p className="text-sm text-slate-500 mt-4">
                  Active Customers
                </p>

                <h3 className="text-2xl font-extrabold text-[#173c2b] mt-1">
                  {analyticsLoading ? "..." : analytics?.activeCustomers ?? 0}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  Active in last 2 minutes
                </p>
              </div>

            </div>

            {/* RECENT CUSTOMER LOGINS */}
            <div className="mt-5 bg-white border border-[#e9ebdf] rounded-2xl p-5 sm:p-6 shadow-sm">

              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-[#173c2b] text-lg">
                    Recent Customer Logins
                  </h3>

                  <p className="text-xs text-slate-500 mt-1">
                    Latest 5 customer login records
                  </p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-[#edf2e6] text-[#173c2b] flex items-center justify-center">
                  <Clock3 size={20} />
                </div>
              </div>

              {analyticsLoading ? (
                <p className="text-center py-10 text-slate-400">
                  Loading customer activity...
                </p>
              ) : analytics?.recentLogins?.length > 0 ? (

                <div className="mt-5 space-y-3">

                  {analytics.recentLogins.map((customer) => (
                    <div
                      key={customer._id}
                      className="flex flex-wrap items-center gap-3 p-3 rounded-xl border border-[#edf0e8]"
                    >

                      <div className="w-11 h-11 shrink-0 rounded-full bg-[#dce9c8] text-[#173c2b] flex items-center justify-center font-bold">
                        {customer.name?.charAt(0)?.toUpperCase() || "C"}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-slate-800 truncate">
                          {customer.name}
                        </p>

                        <p className="text-xs text-slate-500 truncate mt-1">
                          {customer.email}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-xs font-bold text-[#173c2b]">
                          {customer.loginCount || 0} Logins
                        </p>

                        <p className="text-[11px] text-slate-500 mt-1">
                          Last Login: {formatDateTime(customer.lastLoginAt)}
                        </p>

                        <p className="text-[11px] text-slate-400 mt-1">
                          Last Active: {formatDateTime(customer.lastActiveAt)}
                        </p>
                      </div>

                    </div>
                  ))}

                </div>

              ) : (
                <div className="py-10 text-center">
                  <Users size={35} className="mx-auto text-slate-300" />

                  <p className="text-sm text-slate-500 mt-3">
                    No customer login activity available yet.
                  </p>
                </div>
              )}

            </div>

          </section>

          {/* SALES AND ORDER ANALYTICS */}
          <section className="grid grid-cols-1 2xl:grid-cols-3 gap-5 mt-7">

            {/* SALES CHART */}
            <div className="2xl:col-span-2 bg-white border border-[#e9ebdf] rounded-2xl p-5 sm:p-6 shadow-sm">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-[#173c2b] text-lg">
                    Sales Analytics
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Revenue for the last 7 days
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-green-800 bg-green-50 px-3 py-2 rounded-lg">
                  <CalendarDays size={15} />
                  Last 7 Days
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-end justify-between gap-2 h-52">

                  {chartData.map((item) => {
                    const height = item.revenue > 0
                      ? Math.max((item.revenue / maxRevenue) * 100, 5)
                      : 3;

                    return (
                      <div
                        key={item.date}
                        className="flex-1 h-full flex flex-col items-center justify-end gap-3 min-w-0"
                      >
                        <div className="w-full flex-1 flex items-end justify-center">
                          <div
                            title={`${item.label}: ${currency(item.revenue)}`}
                            className={`w-full max-w-12 rounded-t-xl transition-all duration-500 ${
                              item.revenue > 0
                                ? "bg-[#4f8061] hover:bg-[#173c2b]"
                                : "bg-[#edf0e8]"
                            }`}
                            style={{ height: `${height}%` }}
                          />
                        </div>

                        <span className="text-[11px] sm:text-xs text-slate-500 font-semibold">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}

                </div>

                <div className="border-t border-dashed border-slate-200 mt-1 pt-4 flex justify-between items-center">
                  <span className="text-xs text-slate-500">
                    Total revenue in this period
                  </span>

                  <span className="font-extrabold text-[#173c2b]">
                    {currency(
                      chartData.reduce(
                        (sum, item) => sum + item.revenue,
                        0
                      )
                    )}
                  </span>
                </div>
              </div>

            </div>

            {/* ORDER STATUS */}
            <div className="bg-white border border-[#e9ebdf] rounded-2xl p-5 sm:p-6 shadow-sm">

              <h3 className="font-extrabold text-[#173c2b] text-lg">
                Order Analytics
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                Current order status breakdown
              </p>

              <div className="mt-6 space-y-5">

                {orderStatuses.map((status) => {
                  const count = getStatusCount(status);

                  const percentage = totalStatusOrders
                    ? (count / totalStatusOrders) * 100
                    : 0;

                  return (
                    <div key={status}>

                      <div className="flex justify-between items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-slate-600">
                          {statusLabels[status]}
                        </span>

                        <span className="text-xs font-bold text-[#173c2b]">
                          {analyticsLoading ? "..." : count}
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-[#edf0e8] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            status === "CANCELLED"
                              ? "bg-red-400"
                              : status === "DELIVERED"
                              ? "bg-green-700"
                              : status === "PROCESSING"
                              ? "bg-amber-500"
                              : "bg-[#638b70]"
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                    </div>
                  );
                })}

              </div>

              <button
                onClick={() => navigate("/admin/orders")}
                className="w-full mt-7 flex items-center justify-center gap-2 rounded-xl bg-[#173c2b] text-white py-3 text-sm font-bold hover:bg-[#28543b] transition"
              >
                View All Orders
                <ChevronRight size={17} />
              </button>

            </div>

          </section>

          {/* TOP PRODUCTS AND RECENT ORDERS */}
          <section className="grid grid-cols-1 2xl:grid-cols-2 gap-5 mt-7">

            {/* TOP SELLING PRODUCTS */}
            <div className="bg-white border border-[#e9ebdf] rounded-2xl p-5 sm:p-6 shadow-sm">

              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-[#173c2b] text-lg">
                    Top Selling Products
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Based on total quantity sold
                  </p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-800 flex items-center justify-center">
                  <TrendingUp size={20} />
                </div>
              </div>

              {analyticsLoading ? (
                <p className="text-sm text-slate-400 text-center py-12">
                  Loading products...
                </p>
              ) : analytics?.topProducts?.length > 0 ? (

                <div className="mt-5 space-y-4">

                  {analytics.topProducts.map((product, index) => (
                    <div
                      key={product._id || index}
                      className="flex items-center gap-3"
                    >

                      <div className="w-9 h-9 shrink-0 rounded-xl bg-[#edf2e6] text-[#173c2b] flex items-center justify-center font-extrabold text-sm">
                        {index + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-slate-800 truncate">
                          {product.name}
                        </p>

                        <p className="text-xs text-slate-500 mt-1">
                          {product.quantitySold} units sold
                        </p>
                      </div>

                      <p className="font-extrabold text-sm text-[#173c2b]">
                        {currency(product.revenue)}
                      </p>

                    </div>
                  ))}

                </div>

              ) : (
                <div className="py-12 text-center">
                  <Package size={35} className="mx-auto text-slate-300" />
                  <p className="text-sm text-slate-500 mt-3">
                    No sales data available yet.
                  </p>
                </div>
              )}

            </div>

            {/* RECENT ORDERS */}
            <div className="bg-white border border-[#e9ebdf] rounded-2xl p-5 sm:p-6 shadow-sm">

              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-[#173c2b] text-lg">
                    Recent Orders
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Latest customer orders
                  </p>
                </div>

                <button
                  onClick={() => navigate("/admin/orders")}
                  className="text-xs font-bold text-green-800 hover:underline"
                >
                  View All
                </button>
              </div>

              {analyticsLoading ? (
                <p className="text-sm text-slate-400 text-center py-12">
                  Loading orders...
                </p>
              ) : analytics?.recentOrders?.length > 0 ? (

                <div className="mt-5 space-y-4">

                  {analytics.recentOrders.map((order) => (
                    <div
                      key={order._id}
                      className="flex items-center gap-3"
                    >

                      <div className="w-10 h-10 shrink-0 rounded-full bg-[#edf2e6] text-[#173c2b] flex items-center justify-center">
                        <ShoppingBag size={18} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate">
                          {order.customerName}
                        </p>

                        <p className="text-[11px] text-slate-500 mt-1">
                          {new Date(order.createdAt).toLocaleDateString("en-IN")}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-extrabold text-sm text-[#173c2b]">
                          {currency(order.totalAmount)}
                        </p>

                        <span className={`inline-block mt-1 px-2 py-1 rounded-full text-[10px] font-bold ${
                          statusStyles[order.orderStatus] || "bg-gray-100 text-gray-600"
                        }`}>
                          {statusLabels[order.orderStatus] || order.orderStatus}
                        </span>
                      </div>

                    </div>
                  ))}

                </div>

              ) : (
                <div className="py-12 text-center">
                  <ShoppingBag size={35} className="mx-auto text-slate-300" />
                  <p className="text-sm text-slate-500 mt-3">
                    No recent orders found.
                  </p>
                </div>
              )}

            </div>

          </section>

          {/* INVENTORY ALERTS */}
          <section className="mt-7 bg-white border border-[#e9ebdf] rounded-2xl p-5 sm:p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <div>
                <h3 className="font-extrabold text-[#173c2b] text-lg flex items-center gap-2">
                  <AlertCircle size={20} className="text-amber-600" />
                  Inventory Alerts
                </h3>

                <p className="text-xs text-slate-500 mt-1">
                  Products that need your attention
                </p>
              </div>

              <div className="flex gap-2">
                <span className="px-3 py-2 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold">
                  Low: {lowStockCount}
                </span>

                <span className="px-3 py-2 rounded-lg bg-red-50 text-red-700 text-xs font-bold">
                  Out: {outOfStockCount}
                </span>
              </div>

            </div>

            {!loading && lowStockProducts.length === 0 ? (

              <div className="mt-5 p-5 rounded-xl bg-green-50 flex items-center gap-3 text-green-800">
                <CheckCircle size={22} />
                <p className="text-sm font-semibold">
                  All products have sufficient stock.
                </p>
              </div>

            ) : loading ? (

              <p className="text-sm text-slate-400 py-8 text-center">
                Checking inventory...
              </p>

            ) : (

              <div className="mt-5 grid sm:grid-cols-2 xl:grid-cols-3 gap-3">

                {lowStockProducts.slice(0, 6).map((product) => {
                  const status = getStockStatus(product.stock);

                  return (
                    <div
                      key={product._id}
                      className="flex items-center gap-3 rounded-xl border border-[#eceee5] p-3"
                    >

                      <img
                        src={product.image || "https://placehold.co/80x80?text=Dairy"}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover bg-slate-100"
                      />

                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate">
                          {product.name}
                        </p>

                        <p className="text-xs text-slate-500 mt-1">
                          Stock: {product.stock} {product.unit}
                        </p>
                      </div>

                      <span className={`text-[10px] px-2 py-1 rounded-full font-bold whitespace-nowrap ${status.className}`}>
                        {status.label}
                      </span>

                    </div>
                  );
                })}

              </div>
            )}

          </section>

          {/* PRODUCT MANAGEMENT */}
          <section
            id="products-section"
            className="mt-7 bg-white border border-[#e9ebdf] rounded-2xl p-5 sm:p-6 shadow-sm"
          >

            <div className="flex flex-wrap items-center justify-between gap-4">

              <div>
                <h3 className="font-extrabold text-[#173c2b] text-lg">
                  Product Management
                </h3>

                <p className="text-xs text-slate-500 mt-1">
                  Add, edit and manage your dairy products
                </p>
              </div>

              <button
                onClick={openAddForm}
                className="flex items-center gap-2 bg-[#173c2b] text-white px-4 py-3 rounded-xl text-sm font-bold hover:bg-[#28543b] transition"
              >
                <Plus size={18} />
                Add Product
              </button>

            </div>

            {/* PRODUCT SEARCH */}
            <div className="relative mt-6 max-w-sm">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full border border-[#e5e8dd] rounded-xl py-3 pl-10 pr-4 text-sm outline-none focus:border-green-700"
              />
            </div>

            {loading ? (

              <p className="text-center py-12 text-slate-400">
                Loading products...
              </p>

            ) : filteredProducts.length === 0 ? (

              <div className="text-center py-14">
                <Package size={42} className="mx-auto text-slate-300" />

                <p className="font-bold text-slate-600 mt-4">
                  No products found
                </p>

                <p className="text-xs text-slate-400 mt-1">
                  Try another search or add a product.
                </p>

                {!searchTerm && (
                  <button
                    onClick={openAddForm}
                    className="mt-5 bg-[#173c2b] text-white px-5 py-3 rounded-xl text-sm font-bold"
                  >
                    Add First Product
                  </button>
                )}
              </div>

            ) : (

              <div className="overflow-x-auto mt-6">

                <table className="w-full text-left min-w-[850px]">

                  <thead>
                    <tr className="border-b border-[#edf0e8] text-slate-500 text-xs">
                      <th className="py-4">Product</th>
                      <th className="py-4">Category</th>
                      <th className="py-4">Price</th>
                      <th className="py-4">Stock</th>
                      <th className="py-4">Stock Status</th>
                      <th className="py-4">Availability</th>
                      <th className="py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredProducts.map((product) => {
                      const stockStatus = getStockStatus(product.stock);
                      const StockIcon = stockStatus.icon;

                      return (
                        <tr
                          key={product._id}
                          className="border-b border-[#f0f1eb] hover:bg-[#fafbf7] transition"
                        >

                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={product.image || "https://placehold.co/80x80?text=Dairy"}
                                alt={product.name}
                                className="w-11 h-11 rounded-lg object-cover"
                              />

                              <span className="font-bold text-sm">
                                {product.name}
                              </span>
                            </div>
                          </td>

                          <td className="py-4 text-sm text-slate-600">
                            {product.category}
                          </td>

                          <td className="py-4 text-sm font-bold">
                            ₹{product.price} / {product.unit}
                          </td>

                          <td className="py-4 text-sm font-semibold">
                            {product.stock} {product.unit}
                          </td>

                          <td className="py-4">
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap ${stockStatus.className}`}>
                              <StockIcon size={13} />
                              {stockStatus.label}
                            </span>
                          </td>

                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                              product.isAvailable
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                            }`}>
                              {product.isAvailable ? "Available" : "Unavailable"}
                            </span>
                          </td>

                          <td className="py-4">
                            <div className="flex gap-2">

                              <button
                                onClick={() => openEditForm(product)}
                                title="Edit product"
                                className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                              >
                                <Pencil size={16} />
                              </button>

                              <button
                                onClick={() => handleDelete(product._id)}
                                title="Delete product"
                                className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                              >
                                <Trash2 size={16} />
                              </button>

                            </div>
                          </td>

                        </tr>
                      );
                    })}

                  </tbody>
                </table>

              </div>
            )}

          </section>

          {/* FOOTER */}
          <footer className="mt-8 pb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} Maruti Doodh Dairy</p>
            <p>Admin Dashboard</p>
          </footer>

        </main>
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {showForm && (

        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-8 shadow-2xl">

            <div className="flex justify-between items-center mb-7">

              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#173c2b]">
                  {editingId ? "Edit Product" : "Add New Product"}
                </h3>

                <p className="text-xs text-slate-500 mt-1">
                  Enter your dairy product details.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="p-2 rounded-full hover:bg-slate-100"
              >
                <X size={21} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME */}
              <div>
                <label className="block text-sm font-bold mb-2">
                  Product Name *
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Example: Fresh Cow Milk"
                  required
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-green-700"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="block text-sm font-bold mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Product description..."
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-green-700"
                />
              </div>

              {/* CATEGORY AND UNIT */}
              <div className="grid sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-bold mb-2">
                    Category
                  </label>

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl p-3 bg-white"
                  >
                    <option value="Milk">Milk</option>
                    <option value="Ghee">Ghee</option>
                    <option value="Dairy Products">Dairy Products</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">
                    Unit
                  </label>

                  <select
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl p-3 bg-white"
                  >
                    <option value="Litre">Litre</option>
                    <option value="Kg">Kg</option>
                    <option value="500ml">500ml</option>
                    <option value="250ml">250ml</option>
                  </select>
                </div>

              </div>

              {/* PRICE AND STOCK */}
              <div className="grid sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-bold mb-2">
                    Price (₹) *
                  </label>

                  <div className="relative">
                    <IndianRupee
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.price}
                      onChange={handleChange}
                      required
                      placeholder="60"
                      className="w-full border border-slate-200 rounded-xl p-3 pl-9"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">
                    Stock Quantity
                  </label>

                  <input
                    name="stock"
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl p-3"
                  />
                </div>

              </div>

              {/* IMAGE */}
              <div>
                <label className="block text-sm font-bold mb-2">
                  Product Image URL
                </label>

                <input
                  name="image"
                  type="url"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/product.jpg"
                  className="w-full border border-slate-200 rounded-xl p-3"
                />
              </div>

              {/* AVAILABILITY */}
              <label className="flex items-center gap-3 p-4 bg-[#f5f6f0] rounded-xl">
                <input
                  name="isAvailable"
                  type="checkbox"
                  checked={form.isAvailable}
                  onChange={handleChange}
                  className="w-5 h-5 accent-green-900"
                />

                <span className="font-semibold text-sm">
                  Product is available for customers
                </span>
              </label>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border border-slate-200 rounded-xl py-3 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-[#173c2b] text-white rounded-xl py-3 font-bold flex justify-center items-center gap-2 hover:bg-[#28543b] disabled:opacity-60"
                >
                  <Save size={18} />

                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Product"
                    : "Save Product"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
