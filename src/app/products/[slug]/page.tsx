import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import SectionHeading from "@/components/SectionHeading";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | Brazilian Export Quality`,
    description: product.shortDescription,
  };
}

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const otherProducts = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <section className="pt-28 pb-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary-600">
                Product Details
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-forest-700 mt-2">
                {product.name}
              </h1>
              <p className="mt-6 text-gray-600 leading-relaxed text-lg">
                {product.description}
              </p>

              <div className="mt-10">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-forest-700 mb-4">
                  Technical Specifications
                </h2>
                <div className="space-y-3">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex justify-between py-3 border-b border-gray-100"
                    >
                      <span className="text-sm text-gray-500 uppercase tracking-wider">
                        {spec.label}
                      </span>
                      <span className="text-sm font-semibold text-forest-700">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-forest-700 mb-4">
                  Applications
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="bg-forest-50 text-forest-700 text-xs font-medium px-4 py-2 tracking-wide"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-primary-500 text-forest-900 px-8 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-primary-400 transition-colors"
                >
                  Request a Quote
                </Link>
                <Link
                  href="/products"
                  className="border-2 border-forest-700 text-forest-700 px-8 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-forest-700 hover:text-white transition-colors"
                >
                  All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Also Available"
            title="Explore More Products"
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProducts.slice(0, 3).map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="group bg-white border border-gray-100 hover:border-primary-300 transition-all hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-forest-700">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">View details →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
