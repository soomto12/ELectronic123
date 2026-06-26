"use server";

import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function saveImage(file: File) {
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });

  const ext = path.extname(file.name) || ".jpg";
  const filename = `${randomUUID()}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(path.join(uploadDir, filename), buffer);

  return `/uploads/${filename}`;
}

export async function createProduct(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = String(formData.get("price") ?? "0");
  const stock = Number(formData.get("stock") ?? 0);
  const categoryName = String(formData.get("category") ?? "").trim();
  const imageFiles = formData
    .getAll("images")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (!name || !description || !categoryName) {
    throw new Error("Name, description, and category are required.");
  }

  const images = await Promise.all(imageFiles.map(saveImage));

  const category = await prisma.category.upsert({
    where: { slug: slugify(categoryName) },
    update: {},
    create: { name: categoryName, slug: slugify(categoryName) },
  });

  await prisma.product.create({
    data: {
      name,
      slug: slugify(name),
      description,
      price,
      stock,
      images,
      categoryId: category.id,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/products");
}

export async function createCategory(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();

  if (!name) {
    throw new Error("Category name is required.");
  }

  await prisma.category.upsert({
    where: { slug: slugify(name) },
    update: {},
    create: { name, slug: slugify(name) },
  });

  revalidatePath("/dashboard");
}
