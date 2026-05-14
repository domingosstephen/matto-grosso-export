import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

const stats = [
  { value: "7+", label: "Commodity Categories" },
  { value: "50+", label: "Countries Served" },
  { value: "100%", label: "Quality Certified" },
  { value: "24/7", label: "Client Support" },
];

const strengths = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Certified Quality",
    description: "Every shipment meets international food safety and quality standards with full documentation and traceability.",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Global Reach",
    description: "Established logistics partnerships ensure timely delivery to ports and destinations across every continent.",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Competitive Pricing",
    description: "Direct sourcing from Brazilian producers means fewer intermediaries and better value for large-volume buyers.",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Dedicated Partnership",
    description: "A single point of contact for your account, providing personalized service from inquiry through to delivery.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        title="Global Agricultural Export Solutions"
        subtitle="Trusted supplier of premium Brazilian agricultural commodities, delivering certified quality to markets worldwide."
        backgroundImage="/images/hero/hero-main.jpg"
        primaryCta={{ label: "Our Products", href: "/products" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />

      {/* Stats Bar */}
      <section className="bg-forest-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary-400">
                  {stat.value}
                </div>
                <div className="text-sm text-white/70 mt-1 tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src="/images/hero/about-hero.jpg"
                alt="Brazilian agricultural landscape"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-500 text-forest-900 px-8 py-4 hidden lg:block">
                <span className="text-2xl font-bold">Brazil</span>
                <span className="block text-sm tracking-widest uppercase">
                  Origin of Excellence
                </span>
              </div>
            </div>
            <div>
              <SectionHeading
                label="About Our Company"
                title="Your Trusted Partner in Agricultural Commodities"
                centered={false}
              />
              <p className="mt-6 text-gray-600 leading-relaxed">
                Matto Grosso Export Ltd specializes in the international supply
                of premium Brazilian agricultural products. From soybeans and
                edible oils to refined sugar and frozen poultry, we connect
                producers in one of the world&apos;s most productive farming
                regions with buyers who demand consistency, transparency, and
                value.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Our approach is built on long-term relationships — with the
                growers and processors who supply our products, and with the
                clients who trust us to deliver. Every transaction is backed by
                rigorous quality controls, clear documentation, and responsive
                communication.
              </p>
              <Link
                href="/about"
                className="inline-block mt-8 bg-forest-700 text-white px-8 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-forest-600 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Products"
            title="Premium Agricultural Commodities"
            description="We supply a carefully selected range of Brazilian agricultural products, each meeting stringent international quality standards."
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-block bg-primary-500 text-forest-900 px-10 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-primary-400 transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-forest-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why Choose Us"
            title="Built for Reliability"
            description="When your supply chain depends on consistency, you need a partner who delivers — every order, every time."
            light
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {strengths.map((item) => (
              <div
                key={item.title}
                className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors"
              >
                <div className="text-primary-400 mb-4">{item.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="Ready to Get Started?"
            title="Let's Discuss Your Requirements"
            description="Whether you need a single container or ongoing bulk supply, our team is ready to provide competitive quotes tailored to your needs."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-primary-500 text-forest-900 px-10 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-primary-400 transition-colors"
            >
              Request a Quote
            </Link>
            <Link
              href="/products"
              className="border-2 border-forest-700 text-forest-700 px-10 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-forest-700 hover:text-white transition-colors"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
