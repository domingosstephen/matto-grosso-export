import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  overlay?: boolean;
}

export default function Hero({
  title,
  subtitle,
  backgroundImage,
  primaryCta,
  secondaryCta,
  overlay = true,
}: HeroProps) {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center">
      <Image
        src={backgroundImage}
        alt=""
        fill
        className="object-cover"
        priority
        quality={85}
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/85 via-forest-800/70 to-forest-900/50" />
      )}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl">
              {subtitle}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-10 flex flex-wrap gap-4">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="bg-primary-500 text-forest-900 px-8 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-primary-400 transition-colors"
                >
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="border-2 border-white/30 text-white px-8 py-3.5 text-sm font-semibold tracking-widest uppercase hover:border-primary-400 hover:text-primary-400 transition-colors"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
