
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Milk,
  ShieldCheck,
  Truck,
  Leaf
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: <Milk size={30} />,
      title: "Fresh Dairy",
      description: "Fresh milk and dairy products for your family."
    },
    {
      icon: <ShieldCheck size={30} />,
      title: "Quality First",
      description: "We focus on quality and freshness in every product."
    },
    {
      icon: <Leaf size={30} />,
      title: "Natural Goodness",
      description: "Enjoy traditional dairy taste every day."
    },
    {
      icon: <Truck size={30} />,
      title: "Home Delivery",
      description: "Convenient delivery right to your doorstep."
    }
  ];

  return (
    <main>

      {/* Hero Section */}
      <section className="bg-[#fffdf5]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-block bg-green-100 text-green-900 px-5 py-2 rounded-full text-sm font-bold">
              PURE • FRESH • NATURAL
            </span>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mt-8">
              Goodness of
              <span className="text-yellow-600"> Freshness </span>
              in Every Drop.
            </h1>

            <p className="text-gray-600 text-lg leading-8 mt-6 max-w-xl">
              Discover the goodness of fresh milk, pure ghee and
              traditional dairy products from Maruti Doodh Dairy.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/products"
                className="bg-green-950 text-white px-8 py-4 rounded-full font-bold hover:bg-yellow-600 transition flex items-center gap-3"
              >
                Explore Products <ArrowRight size={20} />
              </Link>

              <Link
                to="/about"
                className="border border-green-950 px-8 py-4 rounded-full font-bold hover:bg-green-100 transition"
              >
                Our Story
              </Link>
            </div>

            <div className="flex gap-10 mt-12">
              <div>
                <h3 className="text-3xl font-extrabold text-green-950">Fresh</h3>
                <p className="text-gray-500 text-sm mt-1">Every Day</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-green-950">Pure</h3>
                <p className="text-gray-500 text-sm mt-1">Dairy Goodness</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-green-950">Natural</h3>
                <p className="text-gray-500 text-sm mt-1">Taste</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1000"
              alt="Fresh milk"
              className="w-full h-[420px] md:h-[550px] object-cover rounded-[35px] shadow-xl"
            />

            <div className="absolute bottom-6 left-6 bg-white rounded-2xl p-5 shadow-lg">
              <p className="text-yellow-700 font-bold text-xl">
                Freshness You Trust
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Bringing goodness to your home
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-yellow-700 font-bold tracking-[4px]">
              WHY MARUTI DAIRY
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold mt-4">
              Goodness You Can Trust
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#fffdf5] p-8 rounded-3xl hover:shadow-xl transition"
              >
                <div className="text-yellow-700 bg-yellow-100 w-16 h-16 rounded-2xl flex items-center justify-center">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold mt-6">
                  {feature.title}
                </h3>

                <p className="text-gray-500 mt-3 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Product Highlight */}
      <section className="bg-[#f5f1e5] py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

          <div>
            <p className="text-yellow-700 font-bold tracking-[4px]">
              OUR COLLECTION
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold mt-4">
              Fresh Products,
              <br />
              Traditional Taste.
            </h2>

            <p className="text-gray-600 mt-5 max-w-xl leading-8">
              From fresh buffalo milk and cow milk to pure ghee and
              traditional dairy products, explore our collection.
            </p>
          </div>

          <Link
            to="/products"
            className="shrink-0 bg-green-950 text-white px-8 py-4 rounded-full font-bold hover:bg-yellow-600 transition flex items-center gap-3"
          >
            View All Products <ArrowRight size={20} />
          </Link>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-950 py-20 px-6 text-center text-white">
        <p className="text-yellow-400 font-bold tracking-[4px]">
          MARUTI DOODH DAIRY
        </p>

        <h2 className="text-4xl md:text-5xl font-extrabold mt-5">
          Bring Home the Goodness!
        </h2>

        <p className="text-green-100 mt-5">
          Explore our fresh and traditional dairy collection.
        </p>

        <Link
          to="/products"
          className="inline-flex items-center gap-3 bg-yellow-500 text-green-950 px-8 py-4 rounded-full font-bold mt-8 hover:bg-white transition"
        >
          Shop Now <ArrowRight size={20} />
        </Link>
      </section>

    </main>
  );
}

export default Home;
