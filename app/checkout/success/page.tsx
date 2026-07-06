import Link from "next/link";
import { getCheckoutStatus } from "@/lib/payments/checkout";
import { createClient } from "@/lib/supabase/server";
import { TABLES, OrdersRow } from "@/lib/supabase/tables";
import { CheckoutSuccess } from "@/components/CheckoutSuccess";

type SearchParams = Promise<{ session_id?: string }>;

function formatEuro(cents: number | null): string {
  if (cents == null) return "—";
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { session_id } = await searchParams;

  if (!session_id) {
    return (
      <main className="min-h-[70vh] bg-[var(--color-bg)] px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="font-[var(--font-display)] text-3xl text-[var(--color-fg)]">
            Session de paiement introuvable
          </h1>
          <p className="mt-4 text-[var(--color-fg-muted)]">
            Aucun identifiant de session n&apos;a été fourni. Si vous venez de
            payer, votre commande est bien enregistrée — retrouvez-la sur votre
            tableau de bord.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-block rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-5 py-3 text-[var(--color-accent-fg)] hover:bg-[var(--color-accent-hover)]"
          >
            Voir mon tableau de bord
          </Link>
        </div>
      </main>
    );
  }

  const result = await getCheckoutStatus(session_id);

  if (!result.ok) {
    return (
      <main className="min-h-[70vh] bg-[var(--color-bg)] px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="font-[var(--font-display)] text-3xl text-[var(--color-fg)]">
            Paiement en cours de vérification
          </h1>
          <p className="mt-4 text-[var(--color-fg-muted)]">
            Notre service de paiement n&apos;a pas encore confirmé votre
            transaction. Rafraîchissez la page dans quelques instants — votre
            commande n&apos;est pas perdue.
          </p>
          <Link
            href="/commander"
            className="mt-8 inline-block rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] px-5 py-3 text-[var(--color-fg)] hover:bg-[var(--color-surface-sunken)]"
          >
            Retour à la commande
          </Link>
        </div>
      </main>
    );
  }

  if (!result.paid) {
    return (
      <main className="min-h-[70vh] bg-[var(--color-bg)] px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="font-[var(--font-display)] text-3xl text-[var(--color-fg)]">
            Paiement non finalisé
          </h1>
          <p className="mt-4 text-[var(--color-fg-muted)]">
            La session de paiement n&apos;a pas été réglée. Vous pouvez
            réessayer sans risque : aucune commande ne sera dupliquée.
          </p>
          <Link
            href="/commander"
            className="mt-8 inline-block rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-5 py-3 text-[var(--color-accent-fg)] hover:bg-[var(--color-accent-hover)]"
          >
            Recommencer la commande
          </Link>
        </div>
      </main>
    );
  }

  // Paid — idempotently flip the matching order to "paid".
  const supabase = await createClient();
  const { data: order } = await supabase
    .from(TABLES.orders)
    .select("*")
    .eq("stripe_session_id", session_id)
    .maybeSingle();

  let confirmedOrder: OrdersRow | null = order;
  if (order && order.payment_status !== "paid") {
    const { data: updated } = await supabase
      .from(TABLES.orders)
      .update({ payment_status: "paid" })
      .eq("id", order.id)
      .select("*")
      .single();
    confirmedOrder = updated ?? order;
  }

  const basketLabel = confirmedOrder?.basket_type ?? "Panier de la ferme";
  const addOns: string[] = Array.isArray(confirmedOrder?.add_ons)
    ? confirmedOrder.add_ons
    : [];
  const address = confirmedOrder?.delivery_address ?? null;
  const amount = confirmedOrder?.amount_total ?? null;

  return (
    <main className="min-h-[70vh] bg-[var(--color-bg)] px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <CheckoutSuccess
          basketLabel={basketLabel}
          addOns={addOns}
          address={address}
          amountLabel={formatEuro(amount)}
        />

        <section className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
          <h2 className="font-[var(--font-display)] text-xl text-[var(--color-fg)]">
            Et maintenant&nbsp;?
          </h2>
          <ul className="mt-4 space-y-3 text-[var(--color-fg-muted)]">
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]" />
              <span>
                Votre panier est préparé à la ferme et livré le vendredi
                prochain à l&apos;adresse indiquée.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]" />
              <span>
                Vous recevrez un e-mail de confirmation récapitulant votre
                commande.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]" />
              <span>
                Retrouvez l&apos;ensemble de vos commandes sur votre tableau de
                bord.
              </span>
            </li>
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-5 py-3 text-[var(--color-accent-fg)] hover:bg-[var(--color-accent-hover)]"
          >
            Mes commandes
          </Link>
          <Link
            href="/commander"
            className="rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] px-5 py-3 text-[var(--color-fg)] hover:bg-[var(--color-surface-sunken)]"
          >
            Commander un autre panier
          </Link>
        </div>
      </div>
    </main>
  );
}
