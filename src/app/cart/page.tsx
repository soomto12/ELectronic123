import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CartPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  const cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
    include: {
      items: {
        include: { product: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  const items = cart?.items ?? [];
  const total = items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );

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
            Continue Shopping
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-16 sm:px-10">
        <h1 className="mb-2 text-sm font-medium uppercase tracking-widest text-gold">
          Your Cart
        </h1>
        <p className="mb-10 text-3xl font-semibold text-foreground">
          {items.length === 0
            ? "Your cart is empty"
            : `${items.reduce((n, i) => n + i.quantity, 0)} item${items.length === 1 ? "" : "s"}`}
        </p>

        {items.length === 0 ? (
          <div className="flex flex-col items-start gap-4">
            <p className="text-foreground/50">
              You haven&apos;t added anything to your cart yet.
            </p>
            <Link
              href="/products"
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-gold-light"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-2xl border border-gold/10 bg-foreground/[0.02] p-4"
                >
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-gold/15 via-transparent to-transparent">
                    {item.product.images[0] && (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-foreground/50">
                      ${item.product.price.toString()} × {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold text-gold">
                    ${(Number(item.product.price) * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-gold/15 pt-6">
              <span className="text-lg font-semibold text-foreground">
                Total
              </span>
              <span className="text-2xl font-semibold text-gold">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
