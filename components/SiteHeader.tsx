"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { signOut, useSession } from "next-auth/react";
import { brandContact } from "@/lib/brandContent";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services/construction", label: "Construction" },
  { href: "/services/interiors", label: "Interiors" },
  { href: "/services/real-estate", label: "Real Estate" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const phone = process.env.NEXT_PUBLIC_PHONE || brandContact.phone;
  const hasAdminAccess =
    session?.user?.role && ["superadmin", "admin", "editor", "viewer"].includes(session.user.role);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex min-h-[78px] w-[min(1180px,92%)] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gold/50 bg-beige text-sm font-bold text-charcoal">
            AI
          </span>
          <span className="grid">
            <strong className="text-sm leading-tight text-charcoal md:text-base">Akash Inspire Living</strong>
            <small className="text-[11px] uppercase tracking-[0.13em] text-charcoal/60">Construction | Interiors | Realty</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "text-[13px] font-medium tracking-wide text-charcoal/70 transition duration-200 hover:text-charcoal",
                pathname === item.href && "text-charcoal"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {hasAdminAccess ? (
            <>
              <Link
                className="rounded-lg border border-charcoal/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                href="/admin"
              >
                Admin
              </Link>
              <button
                className="rounded-lg border border-charcoal/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              className="rounded-lg border border-charcoal/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
              href="/login"
            >
              Admin Login
            </Link>
          )}

          <a
            className="inline-flex rounded-lg bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition duration-200 hover:shadow-[0_0_0_4px_rgba(198,169,107,0.18)]"
            href={`tel:${phone}`}
          >
            Call Now
          </a>
        </div>
      </div>
    </header>
  );
}
