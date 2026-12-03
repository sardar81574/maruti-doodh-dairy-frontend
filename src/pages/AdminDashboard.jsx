
import { useEffect, useState } from "react";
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
  isAvailable: true,
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const token = localStorage.getItem("adminToken");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetchProducts();
  }, []);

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

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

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
      isAvailable: product.isAvailable ?? true,
    });
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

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
      stock: Number(form.stock),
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
        await API.post("/products", payload, authConfig);
        toast.success("Product added successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await fetchProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Product save nahi ho paya."
      );
    } finally {
      setSaving(false);
    }
  };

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
        error.response?.data?.message || "Product delete nahi hua."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    toast.success("Admin logged out.");
    navigate("/admin/login");
  };

  const availableCount = products.filter(
    (product) => product.isAvailable
  ).length;

  const lowStockCount = products.filter(
    (product) => Number(product.stock) <= 5
  ).length;

  return (
    <div className="min-h-screen bg-[#f5f6f0] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-green-950 text-white p-6 hidden md:flex md:flex-col">
        <h1 className="text-2xl font-bold">Maruti Dairy</h1>
        <p className="text-green-300 text-xs mt-1">
          PRIVATE ADMIN PANEL
        </p>

        <nav className="mt-12 space-y-5">
          <div className="flex items-center gap-3 text-yellow-300 font-semibold">
            <LayoutDashboard size={20} />
            Dashboard
          </div>

          <div className="flex items-center gap-3 text-green-100">
            <Package size={20} />
            Products
          </div>

          <div className="flex items-center gap-3 text-green-100 opacity-60">
            <ShoppingBag size={20} />
            Orders (Coming soon)
          </div>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 text-red-300 hover:text-red-200"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-5 md:p-10 min-w-0">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="text-sm text-gray-500">
              Welcome back, Admin
            </p>
            <h2 className="text-3xl font-bold text-green-950">
              Dashboard
            </h2>
          </div>

          <button
            onClick={handleLogout}
            className="md:hidden bg-red-100 text-red-700 px-4 py-2 rounded-xl"
          >
            Logout
          </button>
        </div>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <Package className="text-green-800" />
            <p className="text-gray-500 mt-3">Total Products</p>
            <h3 className="text-4xl font-bold mt-2 text-green-950">
              {products.length}
            </h3>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <ShoppingBag className="text-green-800" />
            <p className="text-gray-500 mt-3">Available Products</p>
            <h3 className="text-4xl font-bold mt-2 text-green-950">
              {availableCount}
            </h3>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <AlertCircle className="text-yellow-600" />
            <p className="text-gray-500 mt-3">Low Stock (5 or less)</p>
            <h3 className="text-4xl font-bold mt-2 text-green-950">
              {lowStockCount}
            </h3>
          </div>
        </div>

        {/* Product Management */}
        <section className="bg-white rounded-2xl p-5 md:p-7 mt-10 shadow-sm">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-green-950">
                Product Management
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Add, edit and manage your dairy products.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={fetchProducts}
                className="border px-3 py-3 rounded-xl flex items-center gap-2 hover:bg-gray-50"
              >
                <RefreshCw size={17} />
                Refresh
              </button>

              <button
                onClick={openAddForm}
                className="bg-green-950 text-white px-4 py-3 rounded-xl flex items-center gap-2 hover:bg-yellow-600"
              >
                <Plus size={18} />
                Add Product
              </button>
            </div>
          </div>

          {loading ? (
            <p className="text-center py-12 text-gray-500">
              Loading products...
            </p>
          ) : products.length === 0 ? (
            <div className="text-center py-14">
              <Package
                size={45}
                className="mx-auto text-gray-300"
              />
              <p className="font-semibold text-gray-600 mt-4">
                No products found
              </p>
              <p className="text-gray-400 text-sm mt-1">
                Add your first dairy product.
              </p>
              <button
                onClick={openAddForm}
                className="mt-5 bg-green-950 text-white px-5 py-3 rounded-xl"
              >
                + Add First Product
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto mt-8">
              <table className="w-full text-left min-w-[650px]">
                <thead>
                  <tr className="border-b text-gray-500 text-sm">
                    <th className="py-4">Product</th>
                    <th className="py-4">Category</th>
                    <th className="py-4">Price</th>
                    <th className="py-4">Stock</th>
                    <th className="py-4">Status</th>
                    <th className="py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-b">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              product.image ||
                              "https://placehold.co/80x80?text=Dairy"
                            }
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <span className="font-semibold">
                            {product.name}
                          </span>
                        </div>
                      </td>

                      <td className="py-4">{product.category}</td>
                      <td className="py-4 font-semibold">
                        ₹{product.price} / {product.unit}
                      </td>
                      <td className="py-4">{product.stock}</td>

                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            product.isAvailable
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {product.isAvailable
                            ? "Available"
                            : "Unavailable"}
                        </span>
                      </td>

                      <td className="py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEditForm(product)}
                            title="Edit product"
                            className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(product._id)}
                            title="Delete product"
                            className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Add / Edit Product Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-2xl font-bold text-green-950">
                  {editingId ? "Edit Product" : "Add New Product"}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Enter your dairy product details.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Product Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Example: Fresh Cow Milk"
                  required
                  className="w-full border rounded-xl p-3 outline-none focus:border-green-800"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Product description..."
                  className="w-full border rounded-xl p-3 outline-none focus:border-green-800"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-3 bg-white"
                  >
                    <option value="Milk">Milk</option>
                    <option value="Ghee">Ghee</option>
                    <option value="Dairy Products">Dairy Products</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Unit
                  </label>
                  <select
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-3 bg-white"
                  >
                    <option value="Litre">Litre</option>
                    <option value="Kg">Kg</option>
                    <option value="500ml">500ml</option>
                    <option value="250ml">250ml</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Price (₹) *
                  </label>
                  <div className="relative">
                    <IndianRupee
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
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
                      className="w-full border rounded-xl p-3 pl-9"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Stock Quantity
                  </label>
                  <input
                    name="stock"
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Product Image URL
                </label>
                <input
                  name="image"
                  type="url"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/product.jpg"
                  className="w-full border rounded-xl p-3"
                />
              </div>

              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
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

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border rounded-xl py-3 font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-green-950 text-white rounded-xl py-3 font-semibold flex justify-center items-center gap-2 disabled:opacity-60"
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
