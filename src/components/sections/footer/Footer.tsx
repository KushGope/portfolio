"use client";

import {
  FOOTER_BRAND_CONFIG,
  FOOTER_NAV_ITEMS,
  FOOTER_SOCIAL_LINKS,
  FOOTER_CTA_CONFIG,
  FOOTER_COPYRIGHT_CONFIG,
} from "../../../data/footer";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative border-t border-white/10 bg-brand-dark text-brand-white">
      <div className="mx-auto w-[92%] max-w-5xl px-2 py-10 sm:py-16">
        {/* Main Footer */}
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <a
              href={FOOTER_BRAND_CONFIG.href}
              className="text-2xl font-bold tracking-tight"
            >
              {FOOTER_BRAND_CONFIG.name}
              <span className="text-brand-yellow">.</span>
            </a>

            <p className="mt-3 text-sm leading-7 text-brand-gray">
              {FOOTER_BRAND_CONFIG.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:gap-12">
            {/* Navigation */}
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-yellow">
                Explore
              </h3>

              <ul className="space-y-2">
                {FOOTER_NAV_ITEMS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-sm text-brand-gray transition-colors hover:text-brand-yellow"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-yellow">
                Connect
              </h3>

              <ul className="space-y-2">
                {FOOTER_SOCIAL_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-brand-gray transition-colors hover:text-brand-yellow"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-brand-gray">
            © {FOOTER_COPYRIGHT_CONFIG.year} {FOOTER_COPYRIGHT_CONFIG.author}.{" "}
            {FOOTER_COPYRIGHT_CONFIG.text}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 self-start text-sm font-medium text-brand-white transition-colors hover:text-brand-yellow sm:self-auto"
          >
            {FOOTER_CTA_CONFIG.label}

            <span className="transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </button>

          <p className="text-xs text-brand-gray">Designed & built with care.</p>
        </div>
      </div>
    </footer>
  );
}
