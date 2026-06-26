import Link from "next/link";
import { headers } from "next/headers";
import type { InputHTMLAttributes } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { CategoryField } from "@/components/category-field";
import { ImagePicker } from "@/components/image-picker";
import { prisma } from "@/lib/prisma";
import { createProduct } from "./actions";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="flex flex-1 flex-col bg-background">
      <header className="sticky top-0 z-50 border-b border-gold/15 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
          <Link
            href="/"
            className="text-2xl font-semibold tracking-[0.15em] text-gold"
          >
            VOLTAIRE
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-gold"
          >
            View Storefront
          </Link>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[380px_1fr]">
        <section>
          <h1 className="mb-2 text-sm font-medium uppercase tracking-widest text-gold">
            Dashboard
          </h1>
          <p className="mb-8 text-2xl font-semibold text-foreground">
            Add a new product
          </p>

          <form
            action={createProduct}
            encType="multipart/form-data"
            className="flex flex-col gap-4"
          >
            <Field label="Name" name="name" placeholder="Aurum Pro Headphones" required />
            <CategoryField categories={categories} />

            <div className="flex flex-col gap-2">
              <label
                htmlFor="description"
                className="text-xs font-medium uppercase tracking-widest text-foreground/60"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                placeholder="Studio-grade noise cancelling headphones..."
                className="rounded-lg border border-gold/20 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:border-gold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Price (USD)"
                name="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="349.00"
                required
              />
              <Field
                label="Stock"
                name="stock"
                type="number"
                min="0"
                placeholder="25"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="images"
                className="text-xs font-medium uppercase tracking-widest text-foreground/60"
              >
                Product Images
              </label>
              <ImagePicker name="images" />
            </div>

            <button
              type="submit"
              className="mt-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-gold-light"
            >
              Add Product
            </button>
          </form>
        </section>

        <section>
          <h2 className="mb-2 text-sm font-medium uppercase tracking-widest text-gold">
            Inventory
          </h2>
          <p className="mb-8 text-2xl font-semibold text-foreground">
            {products.length} product{products.length === 1 ? "" : "s"}
          </p>

          {products.length === 0 ? (
            <p className="text-foreground/50">No products yet. Add your first one.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between rounded-xl border border-gold/10 bg-foreground/[0.02] px-5 py-4"
                >
                  <div>
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-sm text-foreground/50">
                      {product.category.name} · Stock: {product.stock}
                    </p>
                  </div>
                  <p className="font-semibold text-gold">
                    ${product.price.toString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={name}
        className="text-xs font-medium uppercase tracking-widest text-foreground/60"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="rounded-lg border border-gold/20 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:border-gold focus:outline-none"
        {...rest}
      />
    </div>
  );
}
