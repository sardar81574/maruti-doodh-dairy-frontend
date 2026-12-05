
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Milk,
  ShieldCheck,
  Truck,
  Leaf,
  Sparkles,
  Heart,
  Clock,
  CheckCircle2,
  MoveUpRight,
  Droplets,
  Award
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: Milk,
      title: "Fresh Every Day",
      description:
        "Fresh dairy essentials to make your everyday meals more delicious.",
      number: "01"
    },
    {
      icon: ShieldCheck,
      title: "Quality First",
      description:
        "We give importance to quality and care in every dairy product.",
      number: "02"
    },
    {
      icon: Leaf,
      title: "Natural Goodness",
      description:
        "Enjoy the familiar taste of traditional dairy goodness.",
      number: "03"
    },
    {
      icon: Truck,
      title: "At Your Doorstep",
      description:
        "Your favourite dairy essentials delivered with care.",
      number: "04"
    }
  ];

  const trustItems = [
    { icon: Droplets, title: "Fresh Dairy", sub: "Everyday freshness" },
    { icon: ShieldCheck, title: "Quality Care", sub: "Quality focused" },
    { icon: Clock, title: "Daily Essentials", sub: "Made for daily life" },
    { icon: Truck, title: "Home Delivery", sub: "Convenience at home" }
  ];

  return (
    <main className="w-full overflow-x-clip bg-[#fafbf8] text-[#203b2e]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#f1f5ed]">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-10 md:px-8 md:py-20 lg:gap-16 lg:px-10 lg:py-24">

          {/* HERO CONTENT */}
          <div className="relative z-10 w-full min-w-0">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#d9e5d7] bg-white px-3 py-2 text-[10px] font-bold tracking-[1.5px] text-[#527b58] sm:px-4 sm:text-xs sm:tracking-[2px]">
              <Sparkles size={14} className="shrink-0" />
              FRESHNESS IN EVERY DROP
            </div>

            <h1 className="mt-7 text-4xl font-black leading-[1.12] tracking-tight text-[#203b2e] min-[420px]:text-5xl sm:mt-8 sm:text-6xl lg:text-7xl xl:text-[78px]">
              Freshness
              <span className="block text-[#71966e]">
                You Can
              </span>
              Trust.
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#68766b] sm:mt-7 sm:text-base sm:leading-8 lg:text-lg">
              Discover the goodness of fresh milk, pure ghee and
              traditional dairy products. Bringing everyday freshness
              and deliciousness straight to your home.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-9">
              <Link
                to="/products"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#315c40] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-950/10 transition duration-300 hover:-translate-y-1 hover:bg-[#234a32] min-[420px]:w-auto sm:px-8 sm:py-4 sm:text-base"
              >
                Explore Products
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/about"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#cbd9c9] bg-white px-6 py-3.5 text-sm font-bold text-[#315c40] transition hover:border-[#315c40] min-[420px]:w-auto sm:px-7 sm:py-4 sm:text-base"
              >
                Our Story
                <MoveUpRight size={18} />
              </Link>
            </div>

            {/* TRUST POINTS */}
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 sm:mt-10 sm:gap-x-7">
              {["Fresh Products", "Quality Focused", "Home Delivery"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#71966e]"
                    />
                    <span className="text-xs font-semibold text-[#647368] sm:text-sm">
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto mt-2 w-full min-w-0 max-w-xl px-2 pb-7 sm:px-4 sm:pb-9 md:mt-0 md:px-0">

            <div className="absolute -right-1 -top-4 h-20 w-20 rounded-full bg-[#d9e8d2] sm:-right-3 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="absolute -bottom-2 -left-2 h-24 w-24 rounded-full bg-[#e6ebd7] sm:-bottom-4 sm:-left-4 sm:h-36 sm:w-36" />

            <div className="relative overflow-hidden rounded-[24px] shadow-2xl shadow-green-950/15 sm:rounded-[32px]">
              <img
                src="https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1200&auto=format&fit=crop"
                alt="Fresh dairy milk"
                loading="eager"
                className="aspect-[4/4] w-full object-cover sm:aspect-[5/5] md:aspect-[4/5]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#142d20]/60 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-8 sm:left-8">
                <p className="text-[10px] font-bold tracking-[2px] text-[#d8e9c9] sm:text-xs sm:tracking-[3px]">
                  MARUTI DOODH DAIRY
                </p>
                <h3 className="mt-2 text-2xl font-extrabold sm:mt-3 sm:text-3xl lg:text-4xl">
                  Goodness of Nature.
                </h3>
              </div>
            </div>

            {/* FLOATING CARD */}
            <div className="absolute -bottom-1 right-1 max-w-[230px] rounded-xl border border-[#e9eee5] bg-white p-3 shadow-xl sm:-bottom-3 sm:-right-4 sm:max-w-none sm:rounded-2xl sm:p-5">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#527b58] sm:h-12 sm:w-12">
                  <Heart size={21} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#294a34] sm:text-sm">
                    Made with Care
                  </p>
                  <p className="mt-1 text-[10px] text-[#829084] sm:text-xs">
                    Goodness for every home
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-[#e8eee5] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:gap-7 sm:px-6 sm:py-9 md:grid-cols-4 md:px-8 lg:px-10">
          {trustItems.map((item) => (
            <div key={item.title} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f5ed] text-[#527b58] sm:h-12 sm:w-12">
                <item.icon size={20} className="sm:h-[23px] sm:w-[23px]" />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-xs font-extrabold text-[#294a34] sm:text-sm md:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 text-[10px] text-[#849087] sm:text-xs">
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#fafbf8] px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
            <span className="text-[10px] font-extrabold tracking-[3px] text-[#71966e] sm:text-xs sm:tracking-[4px]">
              WHY MARUTI DOODH DAIRY
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-[#203b2e] sm:mt-5 sm:text-4xl md:text-5xl">
              A Better Choice
              <span className="text-[#71966e]"> Every Day.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#7b887e] sm:mt-5 sm:text-base sm:leading-8">
              Everyday dairy essentials with a focus on freshness,
              quality and the traditional taste your family loves.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group relative overflow-hidden rounded-2xl border border-[#e9eee6] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#cbdcc7] hover:shadow-xl hover:shadow-green-950/5 sm:rounded-3xl sm:p-8"
              >
                <div className="absolute right-5 top-4 text-4xl font-black text-[#edf1e9] sm:right-6 sm:top-5 sm:text-5xl">
                  {feature.number}
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#edf4e9] text-[#527b58] transition group-hover:bg-[#315c40] group-hover:text-white sm:h-16 sm:w-16 sm:rounded-2xl">
                  <feature.icon size={26} className="sm:h-[29px] sm:w-[29px]" />
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-[#294a34] sm:mt-7 sm:text-xl">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#849087] sm:mt-4">
                  {feature.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#71966e] sm:mt-7">
                  <span>Our Promise</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="bg-[#f0f4ec] px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-14">

          <div>
            <span className="text-[10px] font-extrabold tracking-[3px] text-[#71966e] sm:text-xs sm:tracking-[4px]">
              OUR COLLECTION
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight text-[#203b2e] sm:mt-5 sm:text-4xl md:text-5xl lg:text-6xl">
              From Our Dairy
              <span className="block text-[#71966e]">
                To Your Home.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#758278] sm:mt-6 sm:text-base sm:leading-8">
              Explore our collection of milk, ghee and traditional
              dairy products. Find everyday essentials for your home
              in one place.
            </p>

            <Link
              to="/products"
              className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#315c40] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#234a32] min-[420px]:w-auto sm:mt-9 sm:px-8 sm:py-4 sm:text-base"
            >
              View All Products
              <ArrowRight size={19} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-2xl px-1 pb-7 sm:px-3 sm:pb-9 md:px-0">
            <img
              src="https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200&auto=format&fit=crop"
              alt="Fresh dairy products"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl sm:rounded-[30px] md:aspect-[5/4]"
            />

            <div className="absolute -bottom-1 left-2 rounded-xl border border-[#e9eee5] bg-white p-3 shadow-xl sm:bottom-0 sm:-left-3 sm:rounded-2xl sm:p-5 md:-left-7">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#527b58] sm:h-12 sm:w-12">
                  <Award size={22} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#294a34] sm:text-sm">
                    Traditional Taste
                  </p>
                  <p className="text-[10px] text-[#849087] sm:text-xs">
                    Goodness in every bite
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#244b34] px-4 py-16 text-center text-white sm:px-6 sm:py-20 md:px-8 md:py-24">
        <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-[#9fbe8b]/10 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-[#d9e8c9]/10 blur-3xl sm:h-80 sm:w-80" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#dce9d2] text-[#315c40] sm:h-16 sm:w-16">
            <Milk size={29} className="sm:h-8 sm:w-8" />
          </div>

          <p className="mt-7 text-[10px] font-extrabold tracking-[3px] text-[#dce9d2] sm:mt-8 sm:text-xs sm:tracking-[5px]">
            MARUTI DOODH DAIRY
          </p>

          <h2 className="mt-4 text-3xl font-black leading-tight sm:mt-5 sm:text-4xl md:text-5xl lg:text-6xl">
            Bring Home
            <span className="block text-[#dce9d2]">
              Freshness Every Day.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-green-100/80 sm:mt-6 sm:text-base sm:leading-8">
            Explore our dairy collection and discover the goodness
            of everyday essentials for your family.
          </p>

          <Link
            to="/products"
            className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-8 py-3.5 text-sm font-extrabold text-[#315c40] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#eaf1e5] min-[420px]:w-auto sm:mt-9 sm:px-9 sm:py-4 sm:text-base"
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
