import Link from "next/link";

export const metadata = {
  title: "Paiement annulé — Ferme du Vallon",
  description: "Votre paiement a été annulé. Aucune somme n'a été débitée.",
};

export default async function CheckoutCancelPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-20 sm:py-28">
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-sm sm:p-12">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-clay-100)] text-[var(--color-clay-600)]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </span>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
            Commande interrompue
          </p>
        </div>

        <h1 className="mt-6 font-[var(--font-display)] text-3xl leading-tight text-[var(--color-fg)] sm:text-4xl">
          Paiement annulé
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[var(--color-fg-muted)]">
          Vous avez interrompu le paiement. Aucune somme n&apos;a été débitée et
          aucune commande n&apos;a été enregistrée. Votre sélection de panier a
          été conservée le temps de cette session.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/commander"
            className="inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-5 py-3 text-sm font-medium text-[var(--color-accent-fg)] transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            Recommencer la commande
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-fg)] transition-colors hover:bg-[var(--color-surface-sunken)]"
          >
            Retour à l&apos;accueil
          </Link>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-8 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
              Statut du paiement
            </dt>
            <dd className="mt-1 text-sm text-[var(--color-fg)]">Annulé</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
              Montant débité
            </dt>
            <dd className="mt-1 text-sm text-[var(--color-fg)]">0,00&nbsp;€</dd>
          </div>
        </dl>
      </div>

      <p className="mt-6 text-center text-sm text-[var(--color-fg-subtle)]">
        Une question sur votre commande ? Écrivez-nous à{" "}
        <a
          href="mailto:contact@ferme-du-vallon.fr"
          className="font-medium text-[var(--color-accent)] underline-offset-4 hover:underline"
        >
          contact@ferme-du-vallon.fr
        </a>
        .
      </p>
    </main>
  );
}
