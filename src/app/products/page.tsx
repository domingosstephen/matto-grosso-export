import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products | Premium Agricultural Commodities from Brazil",
  description:
    "Explore our range of export-grade agricultural commodities: refined sunflower oil, soybean oil, ICUMSA 45 sugar, yellow corn, soybeans, frozen chicken, and long grain rice.",
};

export default function ProductsPage() {
  return (
    <>
      <Hero
        title="Premium Agricultural Commodities"
        subtitle="Every product in our portfolio is sourced, processed, and documented to meet the highest international standards."
        backgroundImage="/images/hero/hero-main.jpg"
        primaryCta={{ label: "Request a Quote", href: "/contact" }}
      />

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Portfolio"
            title="What We Supply"
            description="From edible oils and refined sugar to grains and frozen poultry — sourced directly from Brazil's most productive regions."
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="How We Work"
            title="From Source to Shipment"
            description="A transparent, well-documented process at every stage ensures you receive exactly what you ordered."
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Inquiry & Specification",
                desc: "Share your product requirements, volumes, and delivery timelines. We tailor solutions to your exact specifications.",
              },
              {
                step: "02",
                title: "Sourcing & Quality Control",
                desc: "We select from certified producers and conduct independent quality testing before shipment approval.",
              },
              {
                step: "03",
                title: "Documentation & Logistics",
                desc: "Complete export documentation, certificates of origin, and phytosanitary compliance handled end to end.",
              },
              {
                step: "04",
                title: "Delivery & Follow-Up",
                desc: "Real-time shipment tracking and dedicated support until your order arrives at its destination.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <span className="text-6xl font-bold text-primary-200">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-forest-700">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-forest-700">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="Interested?"
            title="Get a Competitive Quote Today"
            description="Tell us what you need and our team will respond with pricing, availability, and shipping options within 24 hours."
            light
          />
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-block bg-primary-500 text-forest-900 px-10 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-primary-400 transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
