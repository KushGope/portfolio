"use client";

import { BRAND_CONFIG, CTA_CONFIG, NAV_ITEMS } from "../../../data/navigation";
import Button from "../../ui/Button";
import BrandLogo from "./BrandLogo";
import DesktopNav from "./DesktopNav";
import MobileDrawer, { MenuToggleIcon } from "./MobileDrawer";
import { useNavbarState } from "./useNavbarState";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface NavbarProps {
  brandName?: string;
  navItems?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

const MOBILE_DRAWER_ID = "mobile-navigation-drawer";

export default function Navbar({
  brandName = BRAND_CONFIG.name,
  navItems = NAV_ITEMS,
  ctaLabel = CTA_CONFIG.label,
  ctaHref = CTA_CONFIG.href,
  className = "",
}: NavbarProps) {
  const {
    isScrolled,
    isMobileMenuOpen,
    activeSection,
    toggleMobileMenu,
    scrollToTarget,
  } = useNavbarState({
    navItems,
    defaultActiveId: BRAND_CONFIG.homeId,
  });

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <header
        className={`pointer-events-auto w-[92%] lg:w-[84%] max-w-5xl rounded-2xl transition-all duration-300 ${
          isScrolled
            ? "bg-brand-dark/90 backdrop-blur-xl py-2.5 px-4 sm:px-6 shadow-2xl border border-white/15"
            : "bg-brand-dark/75 backdrop-blur-lg py-3 px-4 sm:px-6 shadow-xl border border-white/10"
        } ${className}`}
      >
        <div className="flex items-center justify-between">
          <BrandLogo
            brandName={brandName}
            homeHref={BRAND_CONFIG.homeHref}
            homeId={BRAND_CONFIG.homeId}
            onNavigate={scrollToTarget}
          />

          <DesktopNav
            navItems={navItems}
            activeSection={activeSection}
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
            onNavigate={scrollToTarget}
          />

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls={MOBILE_DRAWER_ID}
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            className="md:hidden p-2"
          >
            <MenuToggleIcon isOpen={isMobileMenuOpen} />
          </Button>
        </div>
      </header>

      <MobileDrawer
        id={MOBILE_DRAWER_ID}
        isOpen={isMobileMenuOpen}
        navItems={navItems}
        activeSection={activeSection}
        ctaLabel={ctaLabel}
        ctaHref={ctaHref}
        onNavigate={scrollToTarget}
      />
    </div>
  );
}
