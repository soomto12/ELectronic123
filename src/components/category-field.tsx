"use client";

import { useState } from "react";
import { AddCategoryModal } from "@/components/add-category-modal";

type Category = { id: string; name: string };

export function CategoryField({ categories }: { categories: Category[] }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="category"
          className="text-xs font-medium uppercase tracking-widest text-foreground/60"
        >
          Category
        </label>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="text-xs font-medium text-gold transition-colors hover:text-gold-light"
        >
          + Add Category
        </button>
      </div>

      <select
        id="category"
        name="category"
        required
        defaultValue=""
        className="rounded-lg border border-gold/20 bg-transparent px-4 py-3 text-sm text-foreground focus:border-gold focus:outline-none"
      >
        <option value="" disabled>
          {categories.length === 0 ? "No categories yet" : "Select a category"}
        </option>
        {categories.map((category) => (
          <option key={category.id} value={category.name}>
            {category.name}
          </option>
        ))}
      </select>

      {modalOpen && (
        <AddCategoryModal onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
}
