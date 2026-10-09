"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Monogram, CTAButton } from "@/components/ui";

type NavChild = { label: string; href: string; sub?: string };
type NavItem = { label: string; href?: string; children?: NavChild[] };

const fullNavLinks: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Dance", href: "/dance" },
  {
    label: "Edenville Labs",
    href: "/edenville",
    children: [
      { label: "Consulting", href: "/edenville", sub: "AI systems for operators" },
      { label: "The Garden of Edenville Labs", href: "/garden", sub: "Every app, orbiting the lab" },
    ],
  },
  { label: "Method", href: "/#method" },
  { label: "Ecosystem", href: "/#ecosystem" },
  { label: "Newsletter", href: "/undivided" },
];

const danceNavLinks: NavItem[] = [
  { label: "Watson", href: "/" },
  { label: "Pricing", href: "#pricing" },
  { label: "Events", href: "#events" },
  { label: "Dance Services", href: "#services" },
  { label: "About the Coach", href: "#about" },
];

export default function Nav() {
  const pathname = usePathname();
  const isDancePage = pathname === "/dance";
  const navLinks = isDancePage ? danceNavLinks : fullNavLinks;

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // The floating Edenville emblem and the green brand world belong ONLY to the
  // Garden of Edenville Labs. Everywhere else (including the /edenville
  // consulting page, which is LPM brand) the nav shows the WS monogram. The
  // Garden is served at /garden on imwatson.io and at /apps on edenvillelabs.com.
  const isGardenSurface =
    pathname.startsWith("/garden") || pathname.startsWith("/apps");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const linkStyle: React.CSSProperties = {
    fontSize: "12px",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "#999",
    textDecoration: "none",
    transition: "color 200ms ease",
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          height: "64px",
          backgroundColor: scrolled ? "rgba(24,24,24,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--dark-border)" : "1px solid transparent",
          transition: "all 0.4s ease",
        }}
      >
        <div
          className="flex items-center justify-between h-full w-full"
          style={{ padding: "0 36px" }}
        >
          {/* Left — brand mark (Edenville emblem only in the Garden, else WS) */}
          {isGardenSurface ? (
            <Link href="/garden" aria-label="The Garden of Edenville Labs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/garden/logos/edenville-labs.png"
                alt="Edenville Labs"
                className="edenville-nav-logo"
                style={{ height: "36px", width: "auto", display: "block" }}
              />
            </Link>
          ) : (
            <Link href="/" aria-label="Home">
              <Monogram size="md" dark />
            </Link>
          )}

          {/* Center — Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              if (link.children) {
                return (
                  <NavDropdown
                    key={link.label}
                    label={link.label}
                    href={link.href}
                    children={link.children}
                    linkStyle={linkStyle}
                  />
                );
              }
              const href = link.href ?? "#";
              const isInternal = href.startsWith("/");
              if (isInternal) {
                return (
                  <Link
                    key={link.label}
                    href={href}
                    className="font-body"
                    style={linkStyle}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "var(--ember-light)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#999";
                    }}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <a
                  key={link.label}
                  href={href}
                  className="font-body"
                  style={linkStyle}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--ember-light)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#999";
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right — CTA (desktop) */}
          <div className="hidden md:block">
            {isDancePage ? (
              <CTAButton
                variant="gradient"
                href="#style"
                className="!py-2 !px-5 !text-[10px]"
              >
                Book Your Lesson
              </CTAButton>
            ) : (
              <CTAButton
                variant="ember"
                href="/edenville#book"
                className="!py-2 !px-5 !text-[10px]"
              >
                Book a Discovery Call
              </CTAButton>
            )}
          </div>

          {/* Hamburger — mobile */}
          <button
            type="button"
            className="md:hidden flex flex-col justify-center items-center gap-[5px]"
            style={{ width: "32px", height: "32px" }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              style={{
                width: "20px",
                height: "1.5px",
                backgroundColor: "#999",
                transition: "all 0.3s ease",
                transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none",
              }}
            />
            <span
              style={{
                width: "20px",
                height: "1.5px",
                backgroundColor: "#999",
                transition: "opacity 0.3s ease",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: "20px",
                height: "1.5px",
                backgroundColor: "#999",
                transition: "all 0.3s ease",
                transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          style={{ backgroundColor: "var(--dark-bg)" }}
        >
          {navLinks.map((link) => {
            const mobileStyle: React.CSSProperties = {
              fontSize: "16px",
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "var(--parchment)",
              textDecoration: "none",
              transition: "color 200ms ease",
            };

            if (link.children) {
              return (
                <div
                  key={link.label}
                  className="flex flex-col items-center"
                  style={{ gap: "12px" }}
                >
                  {link.href ? (
                    <Link
                      href={link.href}
                      className="font-body"
                      style={mobileStyle}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <span className="font-body" style={mobileStyle}>
                      {link.label}
                    </span>
                  )}
                  {link.children.map((c) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      className="font-body"
                      style={{
                        ...mobileStyle,
                        fontSize: "13px",
                        letterSpacing: "1.5px",
                        color: "var(--gold-light)",
                      }}
                      onClick={() => setMenuOpen(false)}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              );
            }

            const href = link.href ?? "#";
            const isInternal = href.startsWith("/");
            if (isInternal) {
              return (
                <Link
                  key={link.label}
                  href={href}
                  className="font-body"
                  style={mobileStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            }
            return (
              <a
                key={link.label}
                href={href}
                className="font-body"
                style={mobileStyle}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            );
          })}

          <div style={{ marginTop: "16px" }}>
            {isDancePage ? (
              <CTAButton variant="gradient" href="#style" onClick={() => setMenuOpen(false)}>
                Book Your Lesson
              </CTAButton>
            ) : (
              <CTAButton variant="ember" href="/edenville#book" onClick={() => setMenuOpen(false)}>
                Book a Discovery Call
              </CTAButton>
            )}
          </div>
        </div>
      )}
    </>
  );
}

interface NavDropdownProps {
  label: string;
  href?: string;
  children: NavChild[];
  linkStyle: React.CSSProperties;
}

function NavDropdown({ label, href, children, linkStyle }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const handleClose = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  const triggerStyle: React.CSSProperties = {
    ...linkStyle,
    gap: "6px",
    background: "none",
    border: 0,
    cursor: "pointer",
    padding: 0,
  };
  const triggerInner = (
    <>
      {label}
      <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          aria-hidden="true"
          style={{
            transition: "transform 200ms ease",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <path
            d="M1 1l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
    </>
  );

  return (
    <div className="relative" onMouseEnter={handleOpen} onMouseLeave={handleClose}>
      {href ? (
        <Link
          href={href}
          className="font-body flex items-center"
          style={triggerStyle}
          aria-haspopup="menu"
          aria-expanded={open}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.color = "var(--ember-light)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.color = "#999";
          }}
        >
          {triggerInner}
        </Link>
      ) : (
        <button
          type="button"
          className="font-body flex items-center"
          style={triggerStyle}
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.color = "var(--ember-light)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.color = "#999";
          }}
        >
          {triggerInner}
        </button>
      )}

      {open && (
        <div
          role="menu"
          className="absolute"
          style={{
            top: "calc(100% + 8px)",
            left: "50%",
            transform: "translateX(-50%)",
            minWidth: "220px",
            backgroundColor: "rgba(24,24,24,0.96)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid var(--dark-border)",
            borderRadius: "8px",
            padding: "8px",
            boxShadow: "0 12px 32px rgba(0,0,0,0.45)",
            animation: "fade-in 180ms ease forwards",
          }}
        >
          {children.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              role="menuitem"
              className="font-body block"
              style={{
                padding: "10px 14px",
                borderRadius: "6px",
                textDecoration: "none",
                color: "var(--parchment)",
                transition: "background 180ms ease, color 180ms ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(173,80,56,0.12)";
                (e.currentTarget as HTMLElement).style.color = "var(--ember-light)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "var(--parchment)";
              }}
            >
              <div style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "1px", textTransform: "uppercase" }}>
                {c.label}
              </div>
              {c.sub && (
                <div
                  style={{
                    fontSize: "11px",
                    color: "#888",
                    marginTop: "2px",
                    letterSpacing: "0.3px",
                    textTransform: "none",
                  }}
                >
                  {c.sub}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
