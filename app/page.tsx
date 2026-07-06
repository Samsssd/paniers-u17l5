import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  BASKETS,
  ADD_ONS,
  getBasketPrice,
  getAddOnPrice,
} from "@/lib/payments/catalog";
import type { Basket, AddOn } from "@/lib/payments/catalog";
import {
  Leaf,
  ShoppingBasket,
  Truck,
  Check,
  ArrowRight,
  Sparkles,
  Store,
  Package,
} from "lucide-react";

function formatPrice(cents: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

const HERO_TITLE = "Paniers de saison, livrés le vendredi";
const HERO_SUBTITLE =
  "Commandez vos fruits et légumes directement de la ferme. Choisissez votre panier, ajoutez des suppléments, payez en ligne — récupérez votre commande livrée près de chez vous.";

const STEPS: { icon: typeof ShoppingBasket; title: string; text: string }[] = [
  {
    icon: ShoppingBasket,
    title: "Choisissez",
    text: "Sélectionnez votre panier et vos suppléments selon vos envies de la semaine.",
  },
  {
    icon: Check,
    title: "Payez en ligne",
    text: "Règlez votre commande en toute sécurité via notre paiement en ligne.",
  },
  {
    icon: Truck,
    title: "Livraison le vendredi",
    text: "Récupérez votre panier livré près de chez vous tous les vendredis.",
  },
];

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[var(--color-moss-800)] text-[var(--color-cream-50)]">
        <Leaf
          className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 text-[var(--color-moss-700)] opacity-40"
          strokeWidth={1}
        />
        <Leaf
          className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 text-[var(--color-moss-700)] opacity-30"
          strokeWidth={1}
        />
        <div className="relative mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-moss-700)] px-4 py-1.5 text-sm font-medium text-[var(--color-moss-100)]">
            <Sparkles className="h-4 w-4" />
            <span>Ferme locale · Circuit court</span>
          </div>
          <h1
            className="max-w-3xl text-4xl leading-tight font-bold sm:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {HERO_TITLE}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[var(--color-moss-100)] sm:text-xl">
            {HERO_SUBTITLE}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/commander"
              className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-clay-500)] px-6 py-3 font-semibold text-[var(--color-cream-50)] transition-colors hover:bg-[var(--color-clay-600)]"
            >
              <ShoppingBasket className="h-5 w-5" />
              Commander un panier
            </Link>
            {user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-moss-600)] px-6 py-3 font-semibold text-[var(--color-cream-50)] transition-colors hover:bg-[var(--color-moss-700)]"
              >
                Mes commandes
                <ArrowRight className="h-5 w-5" />
              </Link>
            ) : (
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-moss-600)] px-6 py-3 font-semibold text-[var(--color-cream-50)] transition-colors hover:bg-[var(--color-moss-700)]"
              >
                Créer un compte
                <ArrowRight className="h-5 w-5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Baskets ── */}
      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold tracking-wider text-[var(--color-accent)] uppercase">
              Nos paniers
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-[var(--color-fg)] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Choisissez la taille qui vous convient
            </h2>
          </div>
          <div className="space-y-8">
            {BASKETS.map((basket: Basket, i: number) => {
              const price = getBasketPrice(basket.id);
              const reversed = i % 2 === 1;
              return (
                <div
                  key={basket.id}
                  className={`flex flex-col gap-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 sm:flex-row sm:items-center sm:gap-10 ${
                    reversed ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex aspect-square w-full items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-moss-50)] sm:w-48 sm:shrink-0">
                    <ShoppingBasket
                      className="h-20 w-20 text-[var(--color-moss-400)]"
                      strokeWidth={1.2}
                    />
                  </div>
                  <div className="flex-1">
                    <h3
                      className="text-2xl font-bold text-[var(--color-fg)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {basket.name}
                    </h3>

                  </div>
                  <div className="sm:text-right">
                    <p
                      className="text-3xl font-bold text-[var(--color-accent)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {formatPrice(price)}
                    </p>
                    <Link
                      href="/commander"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-highlight)] transition-colors hover:text-[var(--color-highlight-hover)]"
                    >
                      Choisir ce panier
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Add-ons ── */}
      <section className="bg-[var(--color-surface-sunken)] py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold tracking-wider text-[var(--color-highlight)] uppercase">
              Suppléments
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-[var(--color-fg)] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Ajoutez une touche gourmande
            </h2>
            <p className="mt-4 text-[var(--color-fg-muted)]">
              Complétez votre panier avec nos produits fermiers
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ADD_ONS.map((addOn: AddOn) => {
              const price = getAddOnPrice(addOn.id);
              return (
                <div
                  key={addOn.id}
                  className="flex items-start gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-clay-50)]">
                    <Package className="h-5 w-5 text-[var(--color-clay-500)]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[var(--color-fg)]">
                      {addOn.name}
                    </h3>

                  </div>
                  <p className="font-bold text-[var(--color-accent)]">
                    {formatPrice(price)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold tracking-wider text-[var(--color-accent)] uppercase">
              Comment ça marche
            </p>
            <h2
              className="mt-2 text-3xl font-bold text-[var(--color-fg)] sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Trois étapes, c&apos;est tout
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step, i: number) => {
              const Icon = step.icon;
              return (
                <div key={i} className="text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-moss-100)]">
                    <Icon className="h-7 w-7 text-[var(--color-moss-600)]" />
                  </div>
                  <p className="mb-2 text-sm font-bold text-[var(--color-highlight)]">
                    Étape {i + 1}
                  </p>
                  <h3
                    className="text-xl font-bold text-[var(--color-fg)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[var(--color-fg-muted)]">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-[var(--color-clay-500)] py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Store
            className="mx-auto mb-6 h-12 w-12 text-[var(--color-cream-50)]"
            strokeWidth={1.5}
          />
          <h2
            className="text-3xl font-bold text-[var(--color-cream-50)] sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Prêt à manger frais et de saison ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-clay-50)]">
            Rejoignez les riverains qui soutiennent l&apos;agriculture locale
            chaque semaine.
          </p>
          <Link
            href="/commander"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-cream-50)] px-8 py-3.5 font-bold text-[var(--color-clay-700)] transition-colors hover:bg-[var(--color-cream-100)]"
          >
            <ShoppingBasket className="h-5 w-5" />
            Commander maintenant
          </Link>
        </div>
      </section>
    </main>
  );
}
