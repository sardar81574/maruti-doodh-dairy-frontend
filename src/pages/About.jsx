
import { Heart, ShieldCheck, Leaf, Users } from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  const values = [
    {
      icon: <Heart size={30} />,
      title: "Customer First",
      description:
        "Our customers and their satisfaction are important to us."
    },
    {
      icon: <ShieldCheck size={30} />,
      title: "Quality & Trust",
      description:
        "We focus on delivering quality dairy products with care."
    },
    {
      icon: <Leaf size={30} />,
      title: "Freshness",
      description:
        "Our goal is to bring fresh dairy goodness to every home."
    },
    {
      icon: <Users size={30} />,
      title: "Family Values",
      description:
        "Traditional taste and care are at the heart of our dairy."
    }
  ];

  return (
    <main className="bg-[#fffdf5]">

      {/* Hero */}
      <section className="bg-green-950 text-white text-center py-20 px-6">
        <p className="text-yellow-400 font-bold tracking-[4px]">
          OUR STORY
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-5">
          About Maruti Dairy
        </h1>

        <p className="text-green-100 max-w-2xl mx-auto mt-6 leading-8">
          Bringing the goodness of dairy products to your family
          with a commitment to freshness, quality and trust.
        </p>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-2 gap-14 items-center">

        <div>
          <img
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1000"
            alt="Green dairy farm"
            className="w-full h-[420px] object-cover rounded-[35px] shadow-xl"
          />
        </div>

        <div>
          <p className="text-yellow-700 font-bold tracking-[4px]">
            WHO WE ARE
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight">
            The Taste of Purity,
            <span className="text-yellow-700"> The Promise of Trust.</span>
          </h2>

          <p className="text-gray-600 mt-7 leading-8">
            Maruti Doodh Dairy aims to bring fresh milk, pure ghee
            and traditional dairy products to your home.
          </p>

          <p className="text-gray-600 mt-5 leading-8">
            We believe that good dairy products are an important
            part of everyday life. Our focus is on freshness,
            quality and customer satisfaction.
          </p>

          <Link
            to="/products"
            className="inline-block bg-green-950 text-white px-8 py-4 rounded-full font-bold mt-8 hover:bg-yellow-600 transition"
          >
            Explore Our Products →
          </Link>
        </div>

      </section>

      {/* Values */}
      <section className="bg-white py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-yellow-700 font-bold tracking-[4px]">
              OUR VALUES
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold mt-4">
              What We Believe In
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {values.map((item, index) => (
              <div
                key={index}
                className="p-8 bg-[#fffdf5] rounded-3xl hover:shadow-xl transition"
              >
                <div className="w-16 h-16 rounded-2xl bg-yellow-100 text-yellow-700 flex items-center justify-center">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold mt-6">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-3 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f5f1e5] py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-green-950">
          Experience the Goodness of Maruti Dairy
        </h2>

        <Link
          to="/products"
          className="inline-block bg-green-950 text-white px-8 py-4 rounded-full font-bold mt-7 hover:bg-yellow-600 transition"
        >
          Shop Our Products
        </Link>
      </section>

    </main>
  );
}

export default About;
