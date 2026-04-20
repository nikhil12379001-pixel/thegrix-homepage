import HeroSlideshow from "../../components/HeroSlideshow";
import EnquiryHeader from "../../components/EnquiryHeader";

export default function ProductHome() {
  const heroImages = [
    // Pexels photos (free-to-use license)
    "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=2400",
    "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=2400",
    "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=2400",
    "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=2400",
    "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=2400",
  ];

  const trendingProperties = [
    {
      id: "p1",
      title: "2BHK Modern Apartment",
      location: "Vashi, Navi Mumbai",
      price: "₹ 1.25 Cr",
      tag: "Ready to Move",
      image:
        "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=60",
    },
    {
      id: "p2",
      title: "3BHK Sea-Facing Flat",
      location: "Nerul, Navi Mumbai",
      price: "₹ 2.10 Cr",
      tag: "Premium",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=60",
    },
    {
      id: "p3",
      title: "1BHK Compact Home",
      location: "Kharghar, Navi Mumbai",
      price: "₹ 75 L",
      tag: "Great Value",
      image:
        "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=60",
    },
    {
      id: "p4",
      title: "Luxury 4BHK Penthouse",
      location: "Seawoods, Navi Mumbai",
      price: "₹ 5.60 Cr",
      tag: "Luxury",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=60",
    },
  ];

  const trendingLocations = [
    { id: "l1", name: "Vashi", subtitle: "Connectivity + Offices" },
    { id: "l2", name: "Nerul", subtitle: "Green spaces + Premium" },
    { id: "l3", name: "Kharghar", subtitle: "Family-friendly + Value" },
    { id: "l4", name: "Seawoods", subtitle: "Luxury + Mall nearby" },
    { id: "l5", name: "Belapur", subtitle: "CBD + Transit hub" },
    { id: "l6", name: "Panvel", subtitle: "Growth corridor" },
  ];

  const verifiedExperts = [
    {
      id: "e1",
      name: "Riya Mehta",
      title: "Verified Property Consultant",
      areas: ["Vashi", "Sanpada", "Nerul"],
      rating: 5,
      deals: "120+ deals",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      id: "e2",
      name: "Arjun Patil",
      title: "Verified Local Expert",
      areas: ["Kharghar", "Belapur", "Seawoods"],
      rating: 5,
      deals: "95+ deals",
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      id: "e3",
      name: "Sneha Kulkarni",
      title: "Verified Residential Advisor",
      areas: ["Panvel", "Kamothe", "Taloja"],
      rating: 4,
      deals: "80+ deals",
      image:
        "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
  ];

  const reviews = [
    {
      id: "r1",
      name: "Amit S.",
      role: "Buyer",
      text: "Shortlisted 6 properties in one day. The listings were accurate and the process felt effortless.",
      rating: 5,
    },
    {
      id: "r2",
      name: "Neha P.",
      role: "Tenant",
      text: "Loved the location insights. Found a clean, well-priced home in Kharghar within a week.",
      rating: 5,
    },
    {
      id: "r3",
      name: "Rahul K.",
      role: "Investor",
      text: "The trending areas section helped me spot opportunities early. Great experience overall.",
      rating: 4,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-black dark:text-zinc-50">
      <main className="flex flex-col">
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-white dark:to-black" />
            <div className="absolute inset-0 opacity-90">
              <HeroSlideshow images={heroImages} intervalMs={2000} />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
            <EnquiryHeader />

            <div className="max-w-2xl">
              <p className="inline-flex items-center rounded-full bg-white/25 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-md ring-1 ring-white/30 shadow-sm shadow-black/20">
                Navi Mumbai Real Estate
              </p>
              <h1
                className="mt-4 font-mono text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
                style={{
                  textShadow:
                    "0 1px 0 rgba(0,0,0,0.55), 0 2px 0 rgba(0,0,0,0.50), 0 3px 0 rgba(0,0,0,0.45), 0 10px 24px rgba(0,0,0,0.55)",
                }}
              >
                FIND YOUR NEXT HOME IN NAVI MUMBAI
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
                Search trending properties, explore top locations, and choose confidently with real reviews.
              </p>
            </div>

            <form className="mt-10 w-full max-w-3xl rounded-2xl bg-white/95 p-3 shadow-xl ring-1 ring-black/5 backdrop-blur dark:bg-zinc-950/90 dark:ring-white/10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <label className="sr-only" htmlFor="search">
                    Search
                  </label>
                  <input
                    id="search"
                    name="search"
                    placeholder="Search by location, society, landmark…"
                    className="h-12 w-full rounded-xl bg-white px-4 text-sm text-zinc-900 outline-none ring-1 ring-zinc-200 placeholder:text-zinc-500 focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:placeholder:text-zinc-400 dark:focus:ring-white/15"
                  />
                </div>
                <button
                  type="submit"
                  className="h-12 rounded-xl bg-zinc-950 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Search
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 px-1">
                {["Buy", "Rent", "New Projects", "Verified"].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200 hover:bg-zinc-100 dark:bg-white/5 dark:text-zinc-200 dark:ring-white/10 dark:hover:bg-white/10"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Trending properties</h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                High-demand listings people are viewing right now.
              </p>
            </div>
            <a
              href="#"
              className="text-sm font-semibold text-zinc-950 hover:underline dark:text-zinc-50"
            >
              View all
            </a>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trendingProperties.map((p) => (
              <article
                key={p.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 transition hover:shadow-md dark:bg-zinc-950 dark:ring-white/10"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={p.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-zinc-900 ring-1 ring-black/5">
                    {p.tag}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold leading-6">{p.title}</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{p.location}</p>
                  <p className="mt-3 text-base font-semibold">{p.price}</p>
                  <button
                    type="button"
                    className="mt-4 w-full rounded-xl bg-zinc-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    View details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Trending locations</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Explore the areas buyers and tenants are searching most.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trendingLocations.map((l) => (
              <button
                key={l.id}
                type="button"
                className="text-left rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200 transition hover:shadow-md dark:bg-zinc-950 dark:ring-white/10"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold">{l.name}</p>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{l.subtitle}</p>
                  </div>
                  <span className="rounded-full bg-zinc-950 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950">
                    Explore
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Verified experts</h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Talk to trusted local experts for the right property and pricing.
              </p>
            </div>
            <a
              href="#enquire"
              className="text-sm font-semibold text-zinc-950 hover:underline dark:text-zinc-50"
            >
              Get a call back
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {verifiedExperts.map((e) => (
              <article
                key={e.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10"
              >
                <div className="flex items-start gap-4 p-5">
                  <img
                    src={e.image}
                    alt=""
                    className="h-14 w-14 rounded-2xl object-cover ring-1 ring-zinc-200 dark:ring-white/10"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{e.name}</p>
                        <p className="mt-0.5 truncate text-sm text-zinc-600 dark:text-zinc-400">
                          {e.title}
                        </p>
                      </div>
                      <div className="shrink-0 text-sm font-semibold">
                        {"★".repeat(e.rating)}
                        <span className="text-zinc-300 dark:text-zinc-700">
                          {"★".repeat(5 - e.rating)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {e.areas.map((a) => (
                        <span
                          key={a}
                          className="rounded-full bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200 dark:bg-white/5 dark:text-zinc-200 dark:ring-white/10"
                        >
                          {a}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                        {e.deals}
                      </p>
                      <button
                        type="button"
                        className="inline-flex h-9 items-center justify-center rounded-xl bg-zinc-950 px-3 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                      >
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 lg:px-8" id="enquire">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Customer reviews</h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Real feedback from people who found homes here.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure
                key={r.id}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <figcaption className="text-sm font-semibold">{r.name}</figcaption>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{r.role}</p>
                  </div>
                  <div className="text-sm font-semibold">
                    {"★".repeat(r.rating)}
                    <span className="text-zinc-300 dark:text-zinc-700">
                      {"★".repeat(5 - r.rating)}
                    </span>
                  </div>
                </div>
                <blockquote className="mt-4 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                  “{r.text}”
                </blockquote>
              </figure>
            ))}
          </div>
        </section>

        <footer className="relative border-t border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/0 to-zinc-50 dark:to-zinc-950" />
          <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <a href="/" className="text-lg font-semibold tracking-wide">
                  THE GRIX
                </a>
                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  Real estate discovery for Navi Mumbai—properties, locations, and trusted reviews.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold">Explore</p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>
                    <a className="hover:underline" href="/the-grix">
                      Home
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href="/the-grix/map">
                      Map
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href="/the-grix/polls">
                      Polls
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href="/the-grix/marketplace">
                      Marketplace <span className="text-xs">(Coming soon)</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold">Contact</p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>
                    <a className="hover:underline" href="tel:+919999999999">
                      +91 99999 99999
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href="mailto:hello@thegrix.com">
                      hello@thegrix.com
                    </a>
                  </li>
                  <li>Navi Mumbai, India</li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold">Legal</p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>
                    <a className="hover:underline" href="#">
                      Privacy policy
                    </a>
                  </li>
                  <li>
                    <a className="hover:underline" href="#">
                      Terms
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-zinc-200 pt-6 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} THE GRIX. All rights reserved.</p>
              <p className="text-xs">Hero photos from Pexels (free-to-use license).</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

