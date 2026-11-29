
import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/products/ProductCard";
import { RefreshCw } from "lucide-react";

function Products() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Milk",
    "Ghee",
    "Dairy Products"
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/products");

        setProducts(response.data.products || []);
      } catch (err) {
        setError("Products load nahi ho paye. Backend check karein.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  return (
    <main className="bg-[#fffdf5] min-h-screen">

      {/* Page Heading */}
      <section className="bg-green-950 text-white py-20 px-6 text-center">
        <p className="text-yellow-400 font-bold tracking-[4px]">
          MARUTI DOODH DAIRY
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-5">
          Our Fresh Products
        </h1>

        <p className="text-green-100 mt-5 max-w-2xl mx-auto leading-7">
          Discover our collection of fresh milk, pure ghee
          and traditional dairy products.
        </p>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition ${
                activeCategory === category
                  ? "bg-green-950 text-white"
                  : "bg-white text-green-950 border border-gray-200 hover:bg-green-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <RefreshCw className="animate-spin mx-auto text-green-900" size={35} />
            <p className="mt-4 text-gray-500">Loading fresh products...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-20 text-red-600">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-green-950">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-3">
              Products will appear here when added through the admin dashboard.
            </p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
