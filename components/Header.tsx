"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Leaf, Menu, X, ShoppingBasket, LayoutDashboard, LogOut, LogIn } from "lucide-react";
import { signOut } from "@/app/actions/auth";

type HeaderUser = { email: string | null; display_name?: string | null } | null;

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative flex items-center gap-2 px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
        active
          ? "text-[var(--color-accent-hover)] bg-[var(--color-moss-50)]"
          : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-[var(--color-surface-sunken)]"
      }`}
    >
      <Icon className={`h-4 w-4 transition-transform duration-200 ${active ? "scale-110" : "group-hover:scale-105"}`} />
      <span>{label}</span>
      {active && (
        <span className="absolute -bottom-px left-1/2 h-px w-6 -translate-x-1/2 rounded-full bg-[var(--color-accent)]" />
      )}
    </Link>
  );
}

export function Header({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const displayName =
    user?.display_name?.trim() ||
    (user?.email ? user.email.split("@")[0] : "");

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
          onClick={closeMobile}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] shadow-[var(--shadow-soft)]">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className="text-lg font-bold tracking-tight text-[var(--color-fg)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Ferme du Vallon
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
              Paniers de saison
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink
            href="/commander"
            label="Commander"
            icon={ShoppingBasket}
            active={isActive("/commander")}
          />
          {user && (
            <NavLink
              href="/dashboard"
              label="Tableau de bord"
              icon={LayoutDashboard}
              active={isActive("/dashboard")}
            />
          )}
        </nav>

        {/* Auth zone — desktop */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end leading-tight">
                <span className="text-sm font-medium text-[var(--color-fg)]">
                  {displayName}
                </span>
                {user.email && (
                  <span className="text-xs text-[var(--color-fg-subtle)]">
                    {user.email}
                  </span>
                )}
              </div>
              <div className="h-8 w-px bg-[var(--color-border)]" />
              <form action={signOut}>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] px-3.5 py-2 text-sm font-medium text-[var(--color-fg-muted)] transition-all duration-200 hover:border-[var(--color-danger)] hover:text-[var(--color-danger)] hover:bg-[var(--color-clay-50)]"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Déconnexion</span>
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/auth"
              className="flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-fg)] shadow-[var(--shadow-soft)] transition-all duration-200 hover:bg-[var(--color-accent-hover)] hover:shadow-[var(--shadow-lifted)]"
            >
              <LogIn className="h-4 w-4" />
              <span>Connexion</span>
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-fg)] transition-colors hover:bg-[var(--color-surface-sunken)] md:hidden"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-bg)] md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            <NavLink
              href="/commander"
              label="Commander"
              icon={ShoppingBasket}
              active={isActive("/commander")}
              onClick={closeMobile}
            />
            {user && (
              <NavLink
                href="/dashboard"
                label="Tableau de bord"
                icon={LayoutDashboard}
                active={isActive("/dashboard")}
                onClick={closeMobile}
              />
            )}

            <div className="my-2 h-px bg-[var(--color-border)]" />

            {user ? (
              <>
                <div className="flex flex-col px-3.5 py-2">
                  <span className="text-sm font-medium text-[var(--color-fg)]">
                    {displayName}
                  </span>
                  {user.email && (
                    <span className="text-xs text-[var(--color-fg-subtle)]">
                      {user.email}
                    </span>
                  )}
                </div>
                <form action={signOut}>
                  <button
                    type="submit"
                    className="flex w-full items-center gap-2 rounded-full border border-[var(--color-border-strong)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-fg-muted)] transition-all hover:border-[var(--color-danger)] hover:text-[var(--color-danger)]"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Déconnexion</span>
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/auth"
                onClick={closeMobile}
                className="flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-fg)] shadow-[var(--shadow-soft)] transition-all hover:bg-[var(--color-accent-hover)]"
              >
                <LogIn className="h-4 w-4" />
                <span>Connexion</span>
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
