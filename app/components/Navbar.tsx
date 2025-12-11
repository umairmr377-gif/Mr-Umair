"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils";

type NavLink = {
  href: string;
  label: string;
};

const navLinks: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education-skills", label: "Education & Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const scaleTransform = useTransform(scrollY, [0, 100], [1, 0.95]);

  const [activeHash, setActiveHash] = useState("#home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    const currentHash = window.location.hash || "#home";
    setActiveHash(currentHash);

    const handleHashChange = () => {
      setActiveHash(window.location.hash || "#home");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHash(href);
    setIsMenuOpen(false);
  };

  const toggleTheme = () => {
    // Theme toggle removed; hook retained for potential future reinstatement.
  };

  const isActive = (href: string) => {
    if (href.startsWith("#")) {
      return activeHash === href;
    }
    return pathname === href;
  };

  const containerClasses = useMemo(
    () =>
      cn(
        "flex items-center justify-between gap-2 rounded-[1.75rem] px-3 py-2",
        "border border-white/20 bg-[rgba(22,22,22,0.92)] shadow-[0_25px_60px_rgba(0,0,0,0.55)] backdrop-blur-2xl",
        "transition-all duration-500 ease-in-out",
        isScrolled && "border-white/30 bg-[rgba(18,18,18,0.95)] shadow-[0_28px_75px_rgba(0,0,0,0.65)]"
      ),
    [isScrolled]
  );

  const navItemBase =
    "relative flex items-center justify-center rounded-xl px-3 py-1.5 text-sm font-medium transition-all duration-300 ease-in-out";

  return (
    <>
      <motion.nav
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
        className="pointer-events-auto fixed left-[19%] top-6 z-[50] w-[59%] max-w-5xl -translate-x-1/2 sm:top-8"
        style={{ scale: scaleTransform, transformOrigin: "top center" }}
      >
        <div className="w-full max-w-5xl">
          <div className={containerClasses}>
          <div className="hidden items-center gap-2 pl-2 sm:flex">
            <Link
              href="#home"
              onClick={() => handleLinkClick("#home")}
              className={cn(
                "flex items-center gap-2 rounded-[1.35rem] px-4 py-2",
                "text-xs font-semibold uppercase tracking-[0.45em]",
                "bg-gradient-to-r from-gray-200 via-slate-100 to-gray-400 bg-clip-text text-transparent"
              )}
              aria-label="Muhammad Umair Home"
            >
              MU.
              <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300 shadow-[0_0_12px_rgba(250,204,21,0.6)]" />
            </Link>
          </div>

          <div className="hidden flex-1 items-center justify-center gap-2 sm:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  aria-current={active ? "page" : undefined}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
                >
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      navItemBase,
                      active
                        ? "bg-gradient-to-r from-amber-400/70 to-amber-500/80 text-gray-900 shadow-[0_15px_35px_rgba(250,204,21,0.35)]"
                        : "bg-neutral-800/70 text-gray-300 hover:bg-gradient-to-r hover:from-cyan-500/25 hover:to-blue-500/25 hover:text-white"
                    )}
                  >
                    {link.label}
                  </motion.span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 pr-2">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-200 transition duration-300 hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40 sm:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMenuOpen ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -10 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 10 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-start gap-6 bg-neutral-950/90 px-6 py-24 backdrop-blur-2xl sm:hidden"
          >
            <div className="flex w-full max-w-sm flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold tracking-[0.4em] text-gray-200">MU.</span>
                <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300 shadow-[0_0_12px_rgba(250,204,21,0.6)]" />
              </div>
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={`mobile-${link.href}`}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
                  >
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className={cn(
                        "block w-full rounded-xl px-4 py-3 text-base font-medium transition-all duration-300 ease-in-out",
                        active
                          ? "bg-gradient-to-r from-cyan-500/40 to-blue-500/40 text-white shadow-[0_0_12px_rgba(0,255,255,0.28)]"
                          : "bg-white/5 text-gray-200 hover:bg-gradient-to-r hover:from-cyan-500/25 hover:to-blue-500/25 hover:text-white"
                      )}
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
