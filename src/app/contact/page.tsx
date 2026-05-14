"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";

const productOptions = [
  "Refined Sunflower Oil",
  "Soybean Oil",
  "ICUMSA 45 Sugar",
  "Yellow Corn",
  "Soybeans",
  "Frozen Chicken",
  "Long Grain White Rice",
  "Multiple Products",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Reach out to discuss your commodity requirements. Our team typically responds within 24 hours."
        backgroundImage="/images/hero/contact-hero.jpg"
      />

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <SectionHeading
                label="Request a Quote"
                title="Tell Us What You Need"
                centered={false}
              />

              {submitted ? (
                <div className="mt-10 bg-forest-50 border border-forest-200 p-10 text-center">
                  <svg
                    className="h-12 w-12 text-forest-400 mx-auto mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 className="text-xl font-bold text-forest-700">
                    Thank You
                  </h3>
                  <p className="mt-2 text-gray-600">
                    Your inquiry has been received. A member of our team will be
                    in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2"
                      >
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                        placeholder="Company name"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                        placeholder="you@company.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="product"
                        className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2"
                      >
                        Product of Interest *
                      </label>
                      <select
                        id="product"
                        name="product"
                        required
                        className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors bg-white"
                      >
                        <option value="">Select a product</option>
                        {productOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="volume"
                        className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2"
                      >
                        Estimated Volume
                      </label>
                      <input
                        type="text"
                        id="volume"
                        name="volume"
                        className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors"
                        placeholder="e.g., 500 MT / month"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2"
                    >
                      Additional Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-colors resize-none"
                      placeholder="Specifications, delivery requirements, certification needs..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-primary-500 text-forest-900 px-10 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-primary-400 transition-colors w-full sm:w-auto cursor-pointer"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              <div className="bg-forest-700 p-10 text-white">
                <h3 className="text-lg font-bold mb-6">Why Reach Out?</h3>
                <ul className="space-y-4">
                  {[
                    "Competitive pricing on bulk orders",
                    "Custom specifications available",
                    "Flexible shipping terms (FOB, CIF, CFR)",
                    "Full export documentation provided",
                    "Halal and other certifications available",
                    "Dedicated account management",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <svg
                        className="h-5 w-5 text-primary-400 shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 bg-gray-50 p-10">
                <h3 className="text-lg font-bold text-forest-700 mb-4">
                  Typical Response Time
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We respond to all inquiries within <strong>24 hours</strong>{" "}
                  during business days. For urgent requirements, please indicate
                  this in your message and we will prioritize accordingly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
