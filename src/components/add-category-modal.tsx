"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { createCategory } from "@/app/dashboard/actions";

export function AddCategoryModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData();
    formData.set("name", name);

    try {
      await createCategory(formData);
      router.refresh();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create category.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-6">
      <div className="w-full max-w-sm rounded-2xl border border-gold/20 bg-background p-6">
        <h2 className="mb-1 text-lg font-semibold text-foreground">
          Add Category
        </h2>
        <p className="mb-5 text-sm text-foreground/50">
          Create a new category for your products.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="category-name"
              className="text-xs font-medium uppercase tracking-widest text-foreground/60"
            >
              Name
            </label>
            <input
              id="category-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Wearables"
              required
              autoFocus
              className="rounded-lg border border-gold/20 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:border-gold focus:outline-none"
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-gold/20 px-5 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-background transition-colors hover:bg-gold-light disabled:opacity-50"
            >
              {submitting ? "Creating…" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
