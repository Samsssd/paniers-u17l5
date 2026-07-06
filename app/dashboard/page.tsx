import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TABLES, OrdersRow } from "@/lib/supabase/tables";
import { BASKETS, ADD_ONS } from "@/lib/payments/catalog";
import { Leaf, MapPin, Euro, Package, Check, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

function formatEuro(cents: number | null): string {
  if (cents == null) return "—";
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function basketLabel(basketType: string): string {
  const b = BASKETS.find((x) => x.id === basketType);
  return b ? b.name : basketType;
}

function addOnLabels(addOns: string[] | null): string[] {
  if (!addOns || addOns.length === 0) return [];
  return addOns
    .map((id: string) => {
      const a = ADD_ONS.find((x) => x.id === id);
      return a ? a.name : id;
    });
}

function StatusBadge({ status }: { status: string | null }) {
  const paid = status === "paid";
  const pending = status === "pending";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
        paid
          ? "bg-[var(--color-moss-100)] text-[var(--color-moss-700)]"
          : pending
            ? "bg-[var(--color-clay-100)] text-[var(--color-clay-700)]"
            : "bg-[var(--color-bark-100)] text-[var(--color-bark-600)]"
      }`}
    >
      {paid ? <Check className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
      {paid ? "Payée" : pending ? "En attente" : status ?? "Inconnu"}
    </span>
  );
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data: orders } = await supabase
    .from(TABLES.orders)
    .select("*")
    .order("created_at", { ascending: false });

  const rows: OrdersRow[] = (orders ?? []) as OrdersRow[];
  const paidOrders = rows.filter((o) => o.payment_status === "paid");
  const totalRevenue = paidOrders.reduce(
    (sum: number, o: OrdersRow) => sum + (o.amount_total ?? 0),
    0,
  );

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:py-16">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[var(--color-moss-100)] px-3 py-1 text-xs font-medium text-[var(--color-moss-700)]">
              <Leaf className="h-3.5 w-3.5" />
              Espace fermier
            </div>
            <h1
              className="font-[var(--font-display)] text-4xl text-[var(--color-fg)] sm:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tableau de bord
            </h1>
            <p className="mt-2 max-w-xl text-[var(--color-fg-muted)]">
              Suivez les commandes payées et préparez les livraisons du vendredi.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3">
              <p className="text-xs uppercase tracking-wide text-[var(--color-fg-subtle)]">
                Commandes payées
              </p>
              <p
                className="mt-1 text-2xl text-[var(--color-fg)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {paidOrders.length}
              </p>
            </div>
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3">
              <p className="text-xs uppercase tracking-wide text-[var(--color-fg-subtle)]">
                Revenus
              </p>
              <p
                className="mt-1 text-2xl text-[var(--color-accent)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {formatEuro(totalRevenue)}
              </p>
            </div>
          </div>
        </div>

        {/* Orders list */}
        {rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-20 text-center">
            <Package className="mb-4 h-12 w-12 text-[var(--color-fg-subtle)]" />
            <h2
              className="text-xl text-[var(--color-fg)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Aucune commande pour le moment
            </h2>
            <p className="mt-2 max-w-sm text-sm text-[var(--color-fg-muted)]">
              Les commandes des clients apparaîtront ici dès qu&apos;elles seront passées.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
            {/* Desktop table header */}
            <div className="hidden grid-cols-12 gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface-sunken)] px-6 py-4 text-xs font-semibold uppercase tracking-wide text-[var(--color-fg-muted)] lg:grid">
              <div className="col-span-3">Client</div>
              <div className="col-span-2">Panier</div>
              <div className="col-span-2">Suppléments</div>
              <div className="col-span-3">Adresse de livraison</div>
              <div className="col-span-1 text-right">Montant</div>
              <div className="col-span-1">Statut</div>
            </div>

            <ul className="divide-y divide-[var(--color-border)]">
              {rows.map((order: OrdersRow) => {
                const supplements = addOnLabels(
                  typeof order.add_ons === "string" ? [order.add_ons] : order.add_ons,
                );
                return (
                  <li
                    key={order.id}
                    className="grid grid-cols-1 gap-4 px-6 py-5 lg:grid-cols-12 lg:items-start"
                  >
                    {/* Client */}
                    <div className="lg:col-span-3">
                      <p className="text-sm font-medium text-[var(--color-fg)]">
                        {order.customer_name ?? "Client"}
                      </p>
                      <p className="mt-1 text-xs text-[var(--color-fg-subtle)]">
                        {formatDate(order.created_at)}
                      </p>
                    </div>

                    {/* Panier */}
                    <div className="lg:col-span-2">
                      <p className="text-xs uppercase tracking-wide text-[var(--color-fg-subtle)] lg:hidden">
                        Panier
                      </p>
                      <p className="text-sm text-[var(--color-fg)]">
                        {basketLabel(order.basket_type)}
                      </p>
                    </div>

                    {/* Suppléments */}
                    <div className="lg:col-span-2">
                      <p className="text-xs uppercase tracking-wide text-[var(--color-fg-subtle)] lg:hidden">
                        Suppléments
                      </p>
                      {supplements.length === 0 ? (
                        <p className="text-sm text-[var(--color-fg-subtle)]">—</p>
                      ) : (
                        <ul className="flex flex-wrap gap-1.5">
                          {supplements.map((s: string, i: number) => (
                            <li
                              key={`${order.id}-add-${i}`}
                              className="rounded-full bg-[var(--color-cream-200)] px-2.5 py-0.5 text-xs text-[var(--color-bark-700)]"
                            >
                              {s}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Adresse */}
                    <div className="lg:col-span-3">
                      <p className="text-xs uppercase tracking-wide text-[var(--color-fg-subtle)] lg:hidden">
                        Adresse de livraison
                      </p>
                      <div className="flex items-start gap-1.5">
                        <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-highlight)]" />
                        <p className="text-sm text-[var(--color-fg-muted)]">
                          {order.delivery_address ?? "—"}
                        </p>
                      </div>
                    </div>

                    {/* Montant */}
                    <div className="flex items-center gap-1.5 lg:col-span-1 lg:justify-end">
                      <Euro className="h-4 w-4 text-[var(--color-fg-subtle)] lg:hidden" />
                      <p className="text-sm font-semibold text-[var(--color-fg)]">
                        {formatEuro(order.amount_total)}
                      </p>
                    </div>

                    {/* Statut */}
                    <div className="lg:col-span-1">
                      <StatusBadge status={order.payment_status} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Friday delivery note */}
        {paidOrders.length > 0 && (
          <div className="mt-8 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-moss-200)] bg-[var(--color-moss-50)] px-5 py-4">
            <Leaf className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--color-moss-600)]" />
            <div>
              <p className="text-sm font-medium text-[var(--color-moss-800)]">
                Préparation de la livraison du vendredi
              </p>
              <p className="mt-1 text-sm text-[var(--color-moss-700)]">
                {paidOrders.length} commande{paidOrders.length > 1 ? "s" : ""} à préparer et livrer ce vendredi. Vérifiez les adresses ci-dessus.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
