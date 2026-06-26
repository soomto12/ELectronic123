import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Audio", blurb: "Headphones & speakers" },
  { name: "Laptops", blurb: "Power for every workflow" },
  { name: "Gaming", blurb: "Consoles & peripherals" },
  { name: "Smart Home", blurb: "Automate your space" },
];

const products = [
  {
    name: "Soundcore Space Q45",
    price: "$149",
    tag: "Best Seller",
    image: "/soundcore-space-q45.jpg",
  },
  {
    name: "Jaybird Tarah Pro",
    price: "$99",
    tag: "New",
    image: "/jaybird-tarah-pro.jpg",
  },
  {
    name: "Redragon Eclipse K720 Pro",
    price: "$89",
    tag: "Trending",
    image: "/redragon-eclipse-k720-pro.jpg",
  },
  { name: "Halo Smart Speaker", price: "$129", tag: "Staff Pick" },
];

const perks = [
  { title: "Free Express Shipping", detail: "On orders over $150" },
  { title: "2-Year Warranty", detail: "On every product, every time" },
  { title: "Secure Checkout", detail: "Stripe-powered, encrypted payments" },
  { title: "24/7 Concierge Support", detail: "Real humans, real answers" },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-gold/15 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
          <span className="text-2xl font-semibold tracking-[0.15em] text-gold">
            VOLTAIRE
          </span>
          <nav className="hidden items-center gap-10 text-sm font-medium text-foreground/70 md:flex">
            <a href="#categories" className="transition-colors hover:text-gold">
              Shop
            </a>
            <a href="#products" className="transition-colors hover:text-gold">
              Featured
            </a>
            <a href="#perks" className="transition-colors hover:text-gold">
              Why Us
            </a>
            <a href="#newsletter" className="transition-colors hover:text-gold">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-gold"
            >
              Sign In
            </Link>
            <button className="rounded-full border border-gold/40 px-5 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-background">
              Cart (0)
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 80% 20%, var(--gold-dark) 0%, transparent 55%)",
          }}
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-28 sm:px-10 lg:py-36">
          <span className="rounded-full border border-gold/30 px-4 py-1 text-xs font-medium uppercase tracking-widest text-gold">
            New Collection · 2026
          </span>
          <h1 className="max-w-2xl text-5xl font-semibold leading-tight tracking-tight text-foreground sm:text-6xl">
            Electronics, engineered for{" "}
            <span className="text-gold">excellence</span>.
          </h1>
          <p className="max-w-md text-lg leading-8 text-foreground/60">
            Curated audio, computing, and smart-home technology — chosen for
            craftsmanship, built to last.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/products"
              className="rounded-full bg-gold px-8 py-3 text-sm font-semibold text-background transition-colors hover:bg-gold-light"
            >
              Shop the Collection
            </Link>
            <a
              href="#categories"
              className="rounded-full border border-gold/30 px-8 py-3 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              Browse Categories
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-20 sm:px-10">
        <h2 className="mb-2 text-sm font-medium uppercase tracking-widest text-gold">
          Shop by Category
        </h2>
        <p className="mb-10 text-3xl font-semibold text-foreground">
          Find exactly what you need
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <div
              key={c.name}
              className="group cursor-pointer rounded-2xl border border-gold/10 bg-gradient-to-b from-gold/5 to-transparent p-8 transition-all hover:border-gold/40 hover:from-gold/10"
            >
              <div className="mb-4 h-10 w-10 rounded-full border border-gold/30 transition-colors group-hover:bg-gold/10" />
              <h3 className="text-xl font-semibold text-foreground">
                {c.name}
              </h3>
              <p className="mt-1 text-sm text-foreground/50">{c.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section id="products" className="mx-auto max-w-7xl px-6 py-20 sm:px-10">
        <h2 className="mb-2 text-sm font-medium uppercase tracking-widest text-gold">
          Featured
        </h2>
        <p className="mb-10 text-3xl font-semibold text-foreground">
          Crowd favorites this season
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div
              key={p.name}
              className="flex flex-col rounded-2xl border border-gold/10 bg-foreground/[0.02] p-6 transition-all hover:border-gold/40"
            >
              <div className="relative mb-6 aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-gold/15 via-transparent to-transparent">
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                )}
              </div>
              <span className="mb-2 w-fit rounded-full bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
                {p.tag}
              </span>
              <h3 className="text-base font-semibold text-foreground">
                {p.name}
              </h3>
              <p className="mt-2 text-lg font-semibold text-gold">{p.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Perks */}
      <section id="perks" className="border-y border-gold/10 bg-foreground/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((perk) => (
            <div key={perk.title}>
              <h3 className="text-base font-semibold text-gold">
                {perk.title}
              </h3>
              <p className="mt-1 text-sm text-foreground/50">{perk.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="mx-auto max-w-7xl px-6 py-24 text-center sm:px-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold">
          Stay in the loop
        </p>
        <h2 className="mx-auto max-w-xl text-3xl font-semibold text-foreground">
          Get early access to new drops and exclusive offers
        </h2>
        <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="you@example.com"
            className="flex-1 rounded-full border border-gold/20 bg-transparent px-5 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-gold focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-gold-light"
          >
            Subscribe
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-gold/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-foreground/40 sm:flex-row sm:px-10">
          <span className="font-medium tracking-widest text-gold/80">
            VOLTAIRE
          </span>
          <p>© 2026 Voltaire Electronics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
