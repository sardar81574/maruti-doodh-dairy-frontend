
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Milk,
  ShieldCheck,
  Truck,
  Leaf,
  Star,
  Sparkles,
  Heart,
  Clock,
  CheckCircle2,
  MoveUpRight
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: Milk,
      title: "Fresh Dairy",
      description:
        "Enjoy fresh milk and delicious dairy products delivered with care.",
      number: "01"
    },
    {
      icon: ShieldCheck,
      title: "Quality You Trust",
      description:
        "We focus on quality, freshness and consistency in every product.",
      number: "02"
    },
    {
      icon: Leaf,
      title: "Natural Goodness",
      description:
        "Traditional dairy taste that brings goodness to your everyday life.",
      number: "03"
    },
    {
      icon: Truck,
      title: "Doorstep Delivery",
      description:
        "Get your favourite dairy essentials delivered right to your home.",
      number: "04"
    }
  ];

  return (
    <main className="overflow-hidden bg-[#fffdf7] text-[#183b2b]">

      {/* HERO SECTION */}
      <section className="relative bg-[#f8f5e9]">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-yellow-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">

          {/* LEFT CONTENT */}
          <div className="z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-green-900/10 bg-white/80 px-5 py-2.5 text-xs font-bold tracking-[2px] text-green-900 shadow-sm">
              <Sparkles size={15} className="text-yellow-600" />
              PURE • FRESH • NATURAL
            </div>

            <h1 className="mt-8 text-5xl font-black leading-[1.12] tracking-tight text-[#173b2b] sm:text-6xl lg:text-7xl">
              A Little
              <span className="block text-[#bd8b24]">
                Freshness,
              </span>
              <span className="block">A Lot of Love.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
              Bringing you the goodness of fresh milk, pure ghee and
              traditional dairy products. Because your family deserves
              freshness in every drop.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="group inline-flex items-center gap-3 rounded-full bg-[#173b2b] px-8 py-4 font-bold text-white shadow-xl shadow-green-950/15 transition duration-300 hover:-translate-y-1 hover:bg-[#bd8b24]"
              >
                Explore Products
                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#173b2b]/20 bg-white/70 px-8 py-4 font-bold text-[#173b2b] transition hover:bg-white"
              >
                Discover Our Story
                <MoveUpRight size={18} />
              </Link>
            </div>

            {/* TRUST POINTS */}
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
              {["Fresh Products", "Quality Focused", "Home Delivery"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-green-700" />
                    <span className="text-sm font-semibold text-gray-600">
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative mx-auto w-full max-w-xl">

            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border-[18px] border-yellow-300/30" />
            <div className="absolute -bottom-7 -left-7 h-36 w-36 rounded-full bg-green-200/40 blur-2xl" />

            <div className="relative overflow-hidden rounded-[35px] border-[8px] border-white shadow-2xl shadow-green-950/10">
              <img
                src="https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1200&auto=format&fit=crop"
                alt="Fresh milk and dairy goodness"
                className="h-[420px] w-full object-cover sm:h-[520px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-green-950/45 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 text-white">
                <p className="text-xs font-bold tracking-[3px] text-yellow-300">
                  THE TASTE OF GOODNESS
                </p>
                <h3 className="mt-2 text-3xl font-extrabold">
                  Freshness You Love.
                </h3>
              </div>
            </div>

            {/* FLOATING CARD */}
            <div className="absolute -bottom-7 right-3 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl sm:-right-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                  <Heart size={25} />
                </div>
                <div>
                  <p className="font-extrabold text-[#173b2b]">
                    Made with Care
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Goodness for every home
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-green-900/5 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-6 py-9 md:grid-cols-4 md:px-10">
          {[
            { icon: Milk, title: "Fresh Dairy", sub: "Everyday essentials" },
            { icon: ShieldCheck, title: "Quality First", sub: "Care in every product" },
            { icon: Clock, title: "Daily Goodness", sub: "For your daily routine" },
            { icon: Truck, title: "Home Delivery", sub: "At your doorstep" }
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f6f1df] text-[#a77a1d]">
                <item.icon size={23} />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#173b2b] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-gray-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-extrabold tracking-[4px] text-[#bd8b24]">
              WHY MARUTI DOODH DAIRY
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-[#173b2b] sm:text-5xl">
              Goodness You Can
              <span className="text-[#bd8b24]"> Trust.</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-500">
              We believe that good food brings families closer.
              That's why freshness and quality remain at the heart of everything.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group relative overflow-hidden rounded-[28px] border border-green-900/5 bg-[#faf9f3] p-8 transition duration-300 hover:-translate-y-2 hover:bg-[#173b2b] hover:shadow-2xl hover:shadow-green-950/15"
              >
                <div className="absolute right-6 top-5 text-5xl font-black text-green-900/[0.06] transition group-hover:text-white/10">
                  {feature.number}
                </div>

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-100 text-[#a77a1d] transition group-hover:bg-yellow-400 group-hover:text-green-950">
                  <feature.icon size={29} />
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-[#173b2b] transition group-hover:text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500 transition group-hover:text-green-100/80">
                  {feature.description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-sm font-bold text-[#a77a1d] transition group-hover:text-yellow-300">
                  <span>Our Promise</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTION SECTION */}
      <section className="relative overflow-hidden bg-[#f5f1e5] px-6 py-24 md:px-10">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-yellow-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <span className="text-xs font-extrabold tracking-[4px] text-[#bd8b24]">
              OUR COLLECTION
            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight text-[#173b2b] sm:text-6xl">
              From Our Dairy
              <span className="block text-[#bd8b24]">
                To Your Home.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
              Discover our collection of fresh milk, pure ghee and
              traditional dairy products. Bring home the taste of
              quality and goodness.
            </p>

            <Link
              to="/products"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#173b2b] px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#bd8b24]"
            >
              View All Products
              <ArrowRight size={19} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200&auto=format&fit=crop"
              alt="Traditional fresh dairy products"
              className="h-[350px] w-full rounded-[32px] object-cover shadow-2xl md:h-[450px]"
            />

            <div className="absolute -bottom-6 -left-3 rounded-2xl bg-white p-5 shadow-xl sm:-left-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                  <Star size={24} fill="currentColor" />
                </div>
                <div>
                  <p className="font-extrabold text-[#173b2b]">
                    Traditional Taste
                  </p>
                  <p className="text-xs text-gray-500">
                    Goodness in every bite
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#173b2b] px-6 py-24 text-center text-white">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-yellow-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-green-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 text-green-950">
            <Milk size={32} />
          </div>

          <p className="mt-8 text-xs font-extrabold tracking-[5px] text-yellow-400">
            MARUTI DOODH DAIRY
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
            Make Every Day
            <span className="block text-yellow-400">
              A Little Fresher.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-green-100/80">
            Explore our collection and bring home the goodness
            of fresh and traditional dairy products.
          </p>

          <Link
            to="/products"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-yellow-400 px-9 py-4 font-extrabold text-green-950 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Shop Now
            <ArrowRight size={19} className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Home;
