"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { ContactCtaButton } from "@/components/contact-cta-button";
import { handleInPageNavClick } from "@/lib/nav-scroll";
import { OFFER_PATH } from "@/lib/offer";

// "/#..." (not "#..."): the header renders on every page — a bare hash only
// scrolls within the current page and does nothing on pages other than the
// homepage, since these sections only exist there. "À propos" is the real
// /a-propos page, not a homepage anchor — it was wrongly wired to the
// homepage's "Proximité" section (id="about" was a leftover anchor name from
// before /a-propos existed as its own page).
const NAV_LINKS = [
  { label: "Exemples", href: "/#proof" },
  { label: "Tarifs", href: "/tarif" },
  { label: "À propos", href: "/a-propos" },
] as const;

// Shown only once an article is published (see app/layout.tsx), like the footer link.
const BLOG_LINK = { label: "Blog", href: "/blog" } as const;

// The four service pages are also listed in the footer. In the header they sit in a "Services"
// disclosure menu on desktop, and as a group in the mobile menu; the links stay in the HTML while
// the menu is closed.
const SERVICE_LINKS = [
  { label: "Création de site internet", href: "/creation-site-internet" },
  { label: "Automatisation", href: "/automatisation" },
  { label: "Intelligence artificielle", href: "/intelligence-artificielle" },
  { label: "Outils métier", href: "/outils-metier" },
] as const;

const LINK_CLASS =
  "rounded-sm text-text outline-none transition-colors hover:text-green focus-visible:ring-3 focus-visible:ring-ring/50";

export function SiteHeader({ showBlogLink }: { showBlogLink: boolean }) {
  const navLinks = showBlogLink
    ? [...NAV_LINKS.slice(0, 2), BLOG_LINK, ...NAV_LINKS.slice(2)]
    : NAV_LINKS;
  // The campaign page has its own call to action ("Je candidate"): the contact button, which
  // leads to the home page form outside the test's measure, would compete with it.
  const showContactCta = usePathname() !== OFFER_PATH;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const servicesToggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isServicesOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsServicesOpen(false);
      servicesToggleRef.current?.focus();
    }
    function closeWhenOutside(event: Event) {
      if (!servicesRef.current?.contains(event.target as Node)) setIsServicesOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", closeWhenOutside);
    document.addEventListener("focusin", closeWhenOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", closeWhenOutside);
      document.removeEventListener("focusin", closeWhenOutside);
    };
  }, [isServicesOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuToggleRef.current?.focus();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 bg-[rgba(247,246,242,0.92)] backdrop-blur-[14px]">
      <div className="flex items-center justify-between px-5 py-[15px] md:px-7 md:py-[18px]">
        <Link
          href="/#top"
          onClick={(event) => handleInPageNavClick(event, "/#top")}
          aria-label="MetaVosgiens, retour à l'accueil"
          className="rounded-sm text-[20px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo variant="onLight" />
        </Link>

        <nav
          className="hidden items-center gap-7 text-sm md:flex"
          aria-label="Navigation principale"
        >
          <div ref={servicesRef} className="relative">
            <button
              ref={servicesToggleRef}
              type="button"
              aria-expanded={isServicesOpen}
              aria-controls="services-menu"
              onClick={() => setIsServicesOpen((open) => !open)}
              className={`${LINK_CLASS} flex items-center gap-1`}
            >
              Services
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`text-green transition-transform motion-reduce:transition-none ${
                  isServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <ul
              id="services-menu"
              hidden={!isServicesOpen}
              className="absolute top-full left-0 z-40 mt-3 flex w-64 flex-col gap-1 rounded-xl border border-[#dde2dd] bg-background p-2 shadow-lg"
            >
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsServicesOpen(false)}
                    className={`${LINK_CLASS} block px-3 py-2 hover:bg-surface`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(event) => handleInPageNavClick(event, link.href)}
              className={LINK_CLASS}
            >
              {link.label}
            </Link>
          ))}
          {showContactCta && <ContactCtaButton />}
        </nav>

        <button
          ref={menuToggleRef}
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full text-navy outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {isMenuOpen ? (
              <path
                d="M4 4L16 16M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2.5 5.5H17.5M2.5 10H17.5M2.5 14.5H17.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="flex flex-col gap-[18px] border-b border-[#dde2dd] bg-[rgba(247,246,242,0.98)] px-5 pt-2 pb-[26px] md:hidden"
        >
          <div className="flex flex-col gap-3">
            <p className="text-[11px] font-bold tracking-[0.1em] text-[#5f6d67]">Services</p>
            {SERVICE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`${LINK_CLASS} pl-3`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(event) => {
                handleInPageNavClick(event, link.href);
                closeMenu();
              }}
              className={LINK_CLASS}
            >
              {link.label}
            </Link>
          ))}
          {showContactCta && <ContactCtaButton className="w-fit" onClick={closeMenu} />}
        </div>
      )}
    </header>
  );
}
