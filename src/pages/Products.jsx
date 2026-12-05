
import { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/products/ProductCard";

import {
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
  PackageSearch
} from "lucide-react";

function Products() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Milk",
    "Ghee",
    "Dairy Products"
  ];

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/products");

        setProducts(response.data.products || []);
      } catch (err) {
        console.error("Products Error:", err);
        setError("Products load nahi ho paye. Backend check karein.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Search + Category + Sorting
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (activeCategory !== "All") {
      result = result.filter(
        (product) =>
          product.category?.toLowerCase() ===
          activeCategory.toLowerCase()
      );
    }

    // Search Filter
    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();

      result = result.filter((product) => {
        const name = product.name?.toLowerCase() || "";
        const description = product.description?.toLowerCase() || "";
        const category = product.category?.toLowerCase() || "";

        return (
          name.includes(query) ||
          description.includes(query) ||
          category.includes(query)
        );
      });
    }

    // Sorting
    if (sortBy === "low-high") {
      result.sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0)
      );
    } else if (sortBy === "high-low") {
      result.sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0)
      );
    } else if (sortBy === "name") {
      result.sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
      );
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );
    }

    return result;
  }, [products, activeCategory, searchQuery, sortBy]);

  // Clear Filters
  const clearFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setSortBy("newest");
  };

  const hasActiveFilters =
    activeCategory !== "All" ||
    searchQuery.trim() !== "" ||
    sortBy !== "newest";

  return (
    <main className="bg-[#fffdf5] min-h-screen">

      {/* Page Heading */}
      <section className="bg-green-950 text-white py-16 sm:py-20 px-4 sm:px-6 text-center">
        <p className="text-yellow-400 font-bold tracking-[3px] sm:tracking-[4px] text-xs sm:text-sm">
          MARUTI DOODH DAIRY
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mt-5">
          Our Fresh Products
        </h1>

        <p className="text-green-100 mt-5 max-w-2xl mx-auto leading-7 text-sm sm:text-base">
          Discover our collection of fresh milk, pure ghee
          and traditional dairy products.
        </p>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">

        {/* Search and Sorting */}
        <div className="bg-white border border-green-100 rounded-2xl p-4 sm:p-6 shadow-sm mb-8">

          <div className="grid grid-cols-1 md:grid-cols-[1fr_230px] gap-4">

            {/* Search */}
            <div>
              <label className="block text-sm font-bold text-green-950 mb-2">
                Search Products
              </label>

              <div className="relative">
                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search milk, ghee, curd..."
                  className="w-full pl-12 pr-11 py-3.5 rounded-xl border border-gray-200 bg-[#fffdf5] outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100 transition text-sm"
                />

                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Sorting */}
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-green-950 mb-2">
                <SlidersHorizontal size={16} />
                Sort Products
              </label>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full py-3.5 px-4 rounded-xl border border-gray-200 bg-[#fffdf5] outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100 transition text-sm font-medium"
              >
                <option value="newest">Newest First</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

          </div>

          {/* Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-gray-100">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-green-950">
                {filteredProducts.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-green-950">
                {products.length}
              </span>{" "}
              products
            </p>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700"
              >
                <X size={16} />
                Clear Filters
              </button>
            )}

          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-10">

          <h2 className="text-lg font-extrabold text-green-950 mb-4">
            Shop By Category
          </h2>

          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-5 sm:px-6 py-3 rounded-full font-semibold text-sm transition ${
                  activeCategory === category
                    ? "bg-green-950 text-white shadow-md"
                    : "bg-white text-green-950 border border-gray-200 hover:bg-green-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <RefreshCw
              className="animate-spin mx-auto text-green-900"
              size={35}
            />
            <p className="mt-4 text-gray-500">
              Loading fresh products...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-20 text-red-600">
            {error}

            <button
              onClick={() => window.location.reload()}
              className="block mx-auto mt-4 px-5 py-2 bg-green-950 text-white rounded-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-16 sm:py-20 bg-white rounded-2xl border border-green-100">

            <PackageSearch
              size={55}
              className="mx-auto text-green-900"
            />

            <h2 className="text-2xl sm:text-3xl font-bold text-green-950 mt-5">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-3 px-4">
              Try another search or category.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 px-6 py-3 rounded-full bg-green-950 text-white font-bold hover:bg-yellow-600 transition"
            >
              Clear All Filters
            </button>

          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-7">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}

          </div>
        )}

      </section>
    </main>
  );
}

export default Products;
