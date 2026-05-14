import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div
      id={product.slug}
      className="group bg-white border border-gray-100 hover:border-primary-300 transition-all duration-300 hover:shadow-lg"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <h3 className="font-heading text-xl font-bold text-forest-700 mb-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {product.shortDescription}
        </p>
        <div className="space-y-2 mb-6">
          {product.specs.slice(0, 3).map((spec) => (
            <div
              key={spec.label}
              className="flex justify-between text-xs border-b border-gray-50 pb-1"
            >
              <span className="text-gray-500 uppercase tracking-wider">
                {spec.label}
              </span>
              <span className="font-medium text-forest-700">{spec.value}</span>
            </div>
          ))}
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="inline-block bg-forest-700 text-white px-6 py-2.5 text-xs font-semibold tracking-widest uppercase hover:bg-forest-600 transition-colors w-full text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
