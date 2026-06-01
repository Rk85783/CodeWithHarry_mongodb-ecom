export const metadata = {
  title: "About — Noida Society Market",
};

const stats = [
  { label: "Happy society members", value: "1,200+" },
  { label: "Products curated", value: "500+" },
  { label: "Fast deliveries", value: "98%" },
];

const highlights = [
  {
    title: "Curated for society living",
    description:
      "We focus on daily essentials, home care, snacks, groceries, and small services that make life easier in every building.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Trusted local convenience",
    description:
      "Built to reduce delivery friction for society residents, with a clean cart workflow and clear order summary.",
    image: "https://images.unsplash.com/photo-1515169067865-5387ec356754?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Designed for fast search",
    description:
      "Search your favorite products by name, category, or use case and get instant suggestions tailored for your society.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
];

const team = [
  {
    name: "Aarti Sharma",
    role: "Community Operations",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Rohan Verma",
    role: "Product Manager",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Neha Kaur",
    role: "Customer Experience",
    image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=500&q=80",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-sky-500/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">
                Noida society marketplace
              </span>
              <h1 className="mt-6 text-5xl font-bold tracking-tight text-white sm:text-6xl">
                Your neighbourhood shopping experience, reimagined.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                We bring groceries, home essentials, snacks, and daily-use products into one trusted marketplace for
                society residents. Everything is designed to save time and keep buying local easy.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-3xl bg-white/10 p-5 shadow-sm backdrop-blur-lg">
                    <p className="text-3xl font-semibold text-white">{item.value}</p>
                    <p className="mt-2 text-sm text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 sm:grid-rows-2">
              <div className="overflow-hidden rounded-4xl bg-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
                  alt="Happy community shopping"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-4xl bg-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1518365653541-01e03d1d7ad9?auto=format&fit=crop&w=900&q=80"
                  alt="Local delivery service"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="rounded-4xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Our Mission</h2>
            <p className="mt-4 text-slate-600 leading-7">
              To build a marketplace that helps society residents access quality products quickly, without the hassle of
              multiple apps or stores.
            </p>
          </div>
          <div className="rounded-4xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">What we stand for</h2>
            <p className="mt-4 text-slate-600 leading-7">
              Convenience, trust, and community — with a design focused on everyday shopping patterns inside Noida
              societies.
            </p>
          </div>
          <div className="rounded-4xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">How we help</h2>
            <p className="mt-4 text-slate-600 leading-7">
              We simplify product discovery, make cart management easy, and keep checkout clear so members can shop
              faster.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {highlights.map((feature) => (
            <article key={feature.title} className="overflow-hidden rounded-4xl bg-white shadow-lg">
              <img src={feature.image} alt={feature.title} className="h-56 w-full object-cover" />
              <div className="p-8">
                <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-4 text-slate-600 leading-7">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Meet the team</p>
            <h2 className="mt-4 text-4xl font-bold text-slate-900">People behind the marketplace</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="rounded-4xl bg-white p-6 shadow-sm">
                <div className="overflow-hidden rounded-[1.75rem] bg-slate-200">
                  <img src={member.image} alt={member.name} className="h-64 w-full object-cover" />
                </div>
                <div className="mt-6">
                  <h3 className="text-2xl font-semibold text-slate-900">{member.name}</h3>
                  <p className="mt-2 text-slate-500">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
