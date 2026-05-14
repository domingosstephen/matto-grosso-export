import Link from "next/link";

const productLinks = [
  { href: "/products#sunflower-oil", label: "Sunflower Oil" },
  { href: "/products#soybean-oil", label: "Soybean Oil" },
  { href: "/products#icumsa-45-sugar", label: "ICUMSA 45 Sugar" },
  { href: "/products#yellow-corn", label: "Yellow Corn" },
  { href: "/products#soybeans", label: "Soybeans" },
  { href: "/products#frozen-chicken", label: "Frozen Chicken" },
  { href: "/products#rice", label: "Rice" },
];

export default function Footer() {
  return (
    <footer className="bg-forest-700 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="text-lg font-bold tracking-wide mb-4">
              Matto Grosso Export Ltd
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Connecting global markets with premium Brazilian agricultural
              commodities through professionalism, transparency, and sustainable
              sourcing.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-400 mb-4">
              Products
            </h4>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-400 mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/70 hover:text-primary-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-sm text-white/70 hover:text-primary-400 transition-colors"
                >
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/70 hover:text-primary-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/70 hover:text-primary-400 transition-colors"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-400 mb-4">
              Get in Touch
            </h4>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Ready to source premium agricultural commodities from Brazil?
              Reach out to discuss your requirements.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-primary-500 text-forest-900 px-6 py-2.5 text-sm font-semibold tracking-wide uppercase hover:bg-primary-400 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Matto Grosso Export Ltd. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
