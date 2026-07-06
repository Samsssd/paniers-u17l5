import Link from "next/link";
import { Leaf } from "lucide-react";

const NAV_LINKS: { href: string; label: string }[] = [
  { href: "/", label: "Accueil" },
  { href: "/commander", label: "Commander" },
  { href: "/dashboard", label: "Tableau de bord" },
  { href: "/auth", label: "Connexion" },
];

const FARM_FACTS: string[] = [
  "Commandes clôturées le mercredi midi",
  "Livraison chaque vendredi",
  "Récolte du jour, panier du lendemain",
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-bark-800 bg-bark-900 text-cream-100">
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--color-moss-700), var(--color-clay-500), var(--color-moss-700))",
        }}
      />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-moss-700 text-moss-200">
                <Leaf className="h-5 w-5" />
              </span>
              <span
                className="text-2xl tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Paniers
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-bark-200">
              Fruits et légumes de saison, cueillis à la main sur notre ferme et livrés chaque vendredi dans votre quartier.
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-moss-300">
              Ferme du Vallon · Drôme
            </p>
          </div>

          <nav className="md:col-span-3">
            <h2 className="text-xs uppercase tracking-[0.18em] text-moss-300">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link: { href: string; label: string }) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-200 transition-colors hover:text-moss-300 hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-xs uppercase tracking-[0.18em] text-moss-300">
              Le Rythme
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-cream-200">
              {FARM_FACTS.map((fact: string) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-clay-400" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-bark-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-bark-300">
            © {year} Paniers — Ferme du Vallon. Tous droits réservés.
          </p>
          <p className="text-xs text-bark-300">
            Cultivé avec soin, livré avec amour.
          </p>
        </div>
      </div>
    </footer>
  );
}
