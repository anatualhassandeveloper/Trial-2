import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CONTACT, NAV_LINKS, SITE_NAME } from "@/lib/constants";

const FOOTER_LINKS = {
  Properties: [
    { href: "/properties", label: "All Properties" },
    { href: "/buy", label: "Buy" },
    { href: "/rent", label: "Rent" },
    { href: "/luxury", label: "Luxury Collection" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/agents", label: "Our Agents" },
    { href: "/blog", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ],
  Services: [
    { href: "/sell", label: "Sell Your Home" },
    { href: "/buy", label: "Buy a Home" },
    { href: "/contact", label: "Schedule Consultation" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-charcoal-900 text-white">
      <div className="section-padding pb-12">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link href="/">
                <span className="font-serif text-3xl font-semibold">
                  {SITE_NAME}
                </span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-300">
                A modern and trusted real estate brand focused on helping clients
                find high-quality homes with ease, transparency, and
                professionalism.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-sm text-neutral-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>{CONTACT.location}</span>
                </div>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 text-sm text-neutral-300 transition-colors hover:text-gold-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-500" />
                  {CONTACT.email}
                </a>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="flex items-center gap-3 text-sm text-neutral-300 transition-colors hover:text-gold-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                  {CONTACT.phone}
                </a>
                <p className="text-sm text-neutral-400">{CONTACT.name}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-5">
              {Object.entries(FOOTER_LINKS).map(([title, links]) => (
                <div key={title}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-500">
                    {title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-neutral-300 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-500">
                Newsletter
              </h3>
              <p className="mt-4 text-sm text-neutral-300">
                Get market insights and exclusive property listings delivered to
                your inbox.
              </p>
              <form className="mt-4 flex gap-2" action="/api/newsletter" method="POST">
                <Input
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  required
                  className="border-neutral-700 bg-charcoal-800 text-white placeholder:text-neutral-500"
                  aria-label="Email for newsletter"
                />
                <Button type="submit" variant="gold" className="shrink-0">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="container-wide flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {NAV_LINKS.slice(0, 4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-neutral-500 transition-colors hover:text-neutral-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
