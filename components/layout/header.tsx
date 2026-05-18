"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Heart,
  Menu,
  Phone,
  Search,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, PROPERTY_CATEGORIES, SITE_NAME } from "@/lib/constants";
import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";
import { useSaved } from "@/components/providers/saved-properties-provider";

export function Header() {
  const scrolled = useScroll(20);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { savedIds } = useSaved();

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          transparent
            ? "bg-transparent"
            : scrolled
              ? "glass shadow-sm"
              : "bg-white border-b border-neutral-200"
        )}
      >
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-18 items-center justify-between lg:h-20">
            <Link href="/" className="relative z-10 flex items-center gap-2">
              <span
                className={cn(
                  "font-serif text-2xl font-semibold tracking-tight lg:text-3xl",
                  transparent ? "text-white" : "text-charcoal-900"
                )}
              >
                {SITE_NAME}
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              <div
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  className={cn(
                    "flex items-center gap-1 rounded-sm px-4 py-2 text-sm font-medium transition-colors",
                    transparent
                      ? "text-white/90 hover:text-white"
                      : "text-charcoal-700 hover:text-charcoal-900"
                  )}
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                >
                  Properties
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      megaOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full pt-2"
                    >
                      <div className="grid w-[640px] grid-cols-2 gap-0 rounded-sm border border-neutral-200 bg-white p-6 shadow-xl">
                        {PROPERTY_CATEGORIES.map((cat) => (
                          <Link
                            key={cat.title}
                            href={cat.href}
                            className="group rounded-sm p-4 transition-colors hover:bg-neutral-50"
                            onClick={() => setMegaOpen(false)}
                          >
                            <h3 className="font-serif text-lg font-semibold text-charcoal-900 group-hover:text-gold-600">
                              {cat.title}
                            </h3>
                            <p className="mt-1 text-sm text-charcoal-600">
                              {cat.description}
                            </p>
                            <ul className="mt-3 space-y-1">
                              {cat.items.map((item) => (
                                <li
                                  key={item}
                                  className="text-xs text-neutral-400"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-sm px-4 py-2 text-sm font-medium transition-colors",
                    transparent
                      ? "text-white/90 hover:text-white"
                      : pathname === link.href
                        ? "text-charcoal-900"
                        : "text-charcoal-600 hover:text-charcoal-900"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/saved"
                className={cn(
                  "relative hidden rounded-sm p-2 transition-colors sm:flex",
                  transparent
                    ? "text-white/90 hover:text-white"
                    : "text-charcoal-600 hover:text-charcoal-900"
                )}
                aria-label={`Saved properties (${savedIds.length})`}
              >
                <Heart className="h-5 w-5" />
                {savedIds.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-charcoal-900">
                    {savedIds.length}
                  </span>
                )}
              </Link>

              <Link href="/properties" className="hidden sm:block">
                <Button
                  variant={transparent ? "white" : "outline"}
                  size="sm"
                  className="gap-2"
                >
                  <Search className="h-4 w-4" />
                  Search
                </Button>
              </Link>

              <Link href="/contact" className="hidden md:block">
                <Button variant={transparent ? "gold" : "default"} size="sm">
                  <Phone className="h-4 w-4" />
                  Contact Agent
                </Button>
              </Link>

              <Link
                href="/auth/login"
                className={cn(
                  "hidden rounded-sm p-2 transition-colors lg:flex",
                  transparent
                    ? "text-white/90 hover:text-white"
                    : "text-charcoal-600 hover:text-charcoal-900"
                )}
                aria-label="Sign in"
              >
                <User className="h-5 w-5" />
              </Link>

              <button
                className={cn(
                  "rounded-sm p-2 lg:hidden",
                  transparent ? "text-white" : "text-charcoal-900"
                )}
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-charcoal-900/95 backdrop-blur-sm lg:hidden"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between p-6">
                <span className="font-serif text-2xl font-semibold text-white">
                  {SITE_NAME}
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-sm p-2 text-white"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-4">
                <div className="space-y-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-sm px-4 py-3 font-serif text-2xl text-white transition-colors hover:text-gold-400"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-sm px-4 py-3 font-serif text-2xl text-white transition-colors hover:text-gold-400"
                  >
                    Contact
                  </Link>
                  <Link
                    href="/saved"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-sm px-4 py-3 font-serif text-2xl text-white transition-colors hover:text-gold-400"
                  >
                    Saved ({savedIds.length})
                  </Link>
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-sm px-4 py-3 font-serif text-2xl text-white transition-colors hover:text-gold-400"
                  >
                    Sign In
                  </Link>
                </div>
              </nav>

              <div className="border-t border-white/10 p-6">
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  <Button variant="gold" className="w-full" size="lg">
                    Contact Agent
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
