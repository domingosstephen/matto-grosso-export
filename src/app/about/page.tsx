import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us | Matto Grosso Export Ltd",
  description:
    "Learn about Matto Grosso Export Ltd — a Brazilian agricultural commodities exporter committed to quality, transparency, and sustainable sourcing for global markets.",
};

const values = [
  {
    title: "Quality Without Compromise",
    description:
      "Every product undergoes independent testing and inspection before shipment. We maintain full traceability from farm to port, giving you confidence in every delivery.",
  },
  {
    title: "Transparent Operations",
    description:
      "Clear pricing, honest timelines, and complete documentation. We believe lasting business relationships are built on trust, not surprises.",
  },
  {
    title: "Sustainable Sourcing",
    description:
      "We partner with producers who share our commitment to responsible agriculture — protecting the land that makes our business possible for future generations.",
  },
  {
    title: "Client-First Approach",
    description:
      "Your requirements define our process. From custom specifications to flexible shipping terms, we adapt to serve your supply chain — not the other way around.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Matto Grosso Export"
        subtitle="A Brazilian export company built on the principles of quality, reliability, and long-term partnership."
        backgroundImage="/images/hero/about-hero.jpg"
      />

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                label="Our Story"
                title="Rooted in Brazil's Agricultural Heartland"
                centered={false}
              />
              <p className="mt-6 text-gray-600 leading-relaxed">
                Brazil is the world&apos;s leading producer of soybeans, a top
                exporter of sugar, poultry, and corn, and home to some of the
                most fertile agricultural land on earth. Matto Grosso Export Ltd
                was founded to bring this abundance to the global market —
                reliably, professionally, and at scale.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                We work directly with established producers and certified
                processing facilities across Brazil&apos;s key agricultural
                states. This proximity to the source allows us to maintain
                strict quality oversight while offering competitive pricing that
                reflects our lean, efficient supply chain.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Our clients include food manufacturers, trading houses,
                distributors, and institutional buyers on every continent. They
                come back because we deliver what we promise — the right
                product, at the right specification, at the agreed time.
              </p>
            </div>
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src="/images/hero/about-hero.jpg"
                alt="Brazilian farmland at sunset"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What Guides Us"
            title="Our Core Principles"
            description="These aren't aspirations — they're the standards we hold ourselves to on every transaction."
          />
          <div className="mt-16 grid sm:grid-cols-2 gap-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white p-10 border border-gray-100"
              >
                <h3 className="font-heading text-xl font-bold text-forest-700 mb-3">
                  {v.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Brazil */}
      <section className="py-24 bg-forest-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why Brazil"
            title="The World's Agricultural Powerhouse"
            description="Brazil's combination of climate, scale, and agricultural expertise makes it the ideal origin for bulk commodity sourcing."
            light
          />
          <div className="mt-16 grid sm:grid-cols-3 gap-8">
            {[
              {
                stat: "#1",
                label: "Soybean Producer",
                desc: "Brazil is the world's largest producer and exporter of soybeans, supplying markets across Asia, Europe, and the Middle East.",
              },
              {
                stat: "#1",
                label: "Sugar Exporter",
                desc: "The country leads global sugar exports, with ICUMSA 45 refined white sugar being the benchmark grade for quality.",
              },
              {
                stat: "#1",
                label: "Poultry Exporter",
                desc: "Brazilian poultry is exported to over 150 countries, backed by rigorous food safety systems and Halal certification.",
              },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="text-5xl font-bold text-primary-400">
                  {item.stat}
                </div>
                <div className="text-lg font-semibold text-white mt-2">
                  {item.label}
                </div>
                <p className="text-white/60 text-sm mt-3 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="Partner With Us"
            title="Start the Conversation"
            description="Whether you're sourcing for the first time or looking for a more reliable supplier, we'd welcome the opportunity to earn your business."
          />
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-block bg-primary-500 text-forest-900 px-10 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-primary-400 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
