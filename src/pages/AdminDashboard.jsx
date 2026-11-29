
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Plus,
  LogOut,
  ShoppingBag,
  RefreshCw
} from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("adminToken");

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

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    toast.success("Admin logged out.");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#f5f6f0] flex">
      <aside className="w-64 bg-green-950 text-white p-6 hidden md:block">
        <h1 className="text-2xl font-bold">Maruti Dairy</h1>
        <p className="text-green-300 text-xs mt-1">PRIVATE ADMIN PANEL</p>

        <div className="mt-12 space-y-5">
          <div className="flex items-center gap-3 text-yellow-300">
            <LayoutDashboard size={20} />
            Dashboard
          </div>

          <div className="flex items-center gap-3 text-green-100">
            <Package size={20} />
            Products
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="absolute bottom-8 flex items-center gap-3 text-red-300"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      <main className="flex-1 p-5 md:p-10">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="text-sm text-gray-500">Welcome back, Admin</p>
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center">
              <p className="text-gray-500">Total Products</p>
              <Package className="text-green-800" />
            </div>
            <h3 className="text-4xl font-bold mt-4 text-green-950">
              {products.length}
            </h3>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center">
              <p className="text-gray-500">Available Products</p>
              <ShoppingBag className="text-green-800" />
            </div>
            <h3 className="text-4xl font-bold mt-4 text-green-950">
              {products.filter((p) => p.isAvailable).length}
            </h3>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 mt-10 shadow-sm">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-green-950">
                Product Management
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Manage your dairy products here.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={fetchProducts}
                className="border px-4 py-3 rounded-xl flex items-center gap-2"
              >
                <RefreshCw size={17} />
                Refresh
              </button>

              <button
                onClick={() => navigate("/admin/add-product")}
                className="bg-green-950 text-white px-5 py-3 rounded-xl flex items-center gap-2"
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
            <p className="text-center py-12 text-gray-500">
              No products found. Add your first product.
            </p>
          ) : (
            <div className="overflow-x-auto mt-8">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-gray-500 text-sm">
                    <th className="py-4">Product</th>
                    <th className="py-4">Category</th>
                    <th className="py-4">Price</th>
                    <th className="py-4">Stock</th>
                    <th className="py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-b">
                      <td className="py-4 font-semibold">
                        {product.name}
                      </td>
                      <td className="py-4">{product.category}</td>
                      <td className="py-4">₹{product.price}</td>
                      <td className="py-4">{product.stock}</td>
                      <td className="py-4">
                        {product.isAvailable ? "Available" : "Unavailable"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
