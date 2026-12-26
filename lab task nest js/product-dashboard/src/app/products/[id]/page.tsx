import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>ID: {product.id}</p>
      <p>Category: {product.category}</p>
      <p>Description: {product.description ?? "No description"}</p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created At: {product.createdAt}</p>
      <p>Updated At: {product.updatedAt}</p>
      <Link href="/products">Back to products</Link>
    </div>
  );
}
