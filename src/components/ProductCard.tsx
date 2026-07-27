import Image from "next/image";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative h-56 w-full bg-gray-100">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="space-y-3 p-4">
        <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
          {product.category}
        </span>

        <h2 className="line-clamp-2 text-lg font-semibold">
          {product.title}
        </h2>

        <p className="line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-green-600">
            ₹ {product.price}
          </span>

          <span className="rounded bg-yellow-100 px-2 py-1 text-sm">
            ⭐ {product.rating}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span
            className={`text-sm font-medium ${
              product.stock > 0
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {product.stock > 0
              ? `${product.stock} in stock`
              : "Out of stock"}
          </span>

          <button
            className="rounded-lg bg-black px-4 py-2 text-white transition hover:bg-gray-800 cursor-pointer"
            disabled={product.stock === 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}