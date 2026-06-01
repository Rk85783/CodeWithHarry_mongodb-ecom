import connectDB from "@/lib/db";
import Product from "@/models/Product";
import ProductDetail from "../../components/ProductDetail";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = params;
  await connectDB();
  const product = await Product.findById(id).lean();

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: `${product.title} — Noida Society Market`,
    description: product.description || "Explore this product in our Noida society marketplace.",
  };
}

export default async function ProductPage({ params }) {
  const { id } = params;
  await connectDB();

  const product = await Product.findById(id).lean();
  if (!product) {
    notFound();
  }

  return <ProductDetail product={{ ...product, _id: product._id.toString() }} />;
}
