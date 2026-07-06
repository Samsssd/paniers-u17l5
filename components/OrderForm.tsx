"use client";

import { useMemo, useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShoppingBasket, Truck, Leaf, Sparkles } from "lucide-react";
import { createOrderCheckout } from "@/app/actions/checkout";
import type { Basket, AddOn } from "@/lib/payments/catalog";
import { computeTotal, getBasketPrice, getAddOnPrice } from "@/lib/payments/catalog";

type OrderFormProps = {
  baskets: Basket[];
  addOns: AddOn[];
  defaultName: string;
};

function formatEuro(cents: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function OrderForm({ baskets, addOns, defaultName }: OrderFormProps) {
  const [basketId, setBasketId] = useState<Basket["id"] | "">(baskets[0]?.id ?? "");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [name, setName] = useState<string>(defaultName);
  const [address, setAddress] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [postalCode, setPostalCode] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const totalCents = useMemo(() => {
    if (!basketId) return 0;
    return computeTotal(basketId, selectedAddOns);
  }, [basketId, selectedAddOns]);

  const basketPriceCents = basketId ? getBasketPrice(basketId) : 0;
  const addOnsTotalCents = selectedAddOns.reduce(
    (sum: number, id: string) => sum + getAddOnPrice(id),
    0,
  );

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!basketId) {
      setError("Veuillez choisir un panier.");
      return;
    }
    const fullAddress = [address, postalCode, city].filter(Boolean).join(", ");
    if (!fullAddress.trim()) {
      setError("Veuillez indiquer une adresse de livraison.");
      return;
    }

    startTransition(async () => {
      const result = await createOrderCheckout({
        basket_type: basketId,
        add_ons: selectedAddOns,
        delivery_address: fullAddress,
      });
      if ("error" in result) {
        setError(result.error);
        return;
      }
      window.location.href = result.url;
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_380px]">
      {/* ── Sélection ── */}
      <div className="space-y-8">
        {/* Paniers */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <ShoppingBasket className="h-5 w-5 text-[var(--color-accent)]" />
            <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--color-fg)]">
              Votre panier
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {baskets.map((basket: Basket) => {
              const isSelected = basketId === basket.id;
              return (
                <button
                  key={basket.id}
                  type="button"
                  onClick={() => setBasketId(basket.id)}
                  className={`relative overflow-hidden rounded-[var(--radius-lg)] border-2 p-5 text-left transition-all ${
                    isSelected
                      ? "border-[var(--color-accent)] bg-[var(--color-moss-50)] shadow-sm"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-fg)]">
                        {basket.name}
                      </h3>
                    </div>
                    <span className="whitespace-nowrap font-mono text-sm font-semibold text-[var(--color-fg)]">
                      {formatEuro(getBasketPrice(basket.id))}
                    </span>
                  </div>
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)]"
                      >
                        <Check className="h-4 w-4" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </section>

        {/* Suppléments */}
        {addOns.length > 0 && (
          <section>
            <div className="mb-4 flex items-center gap-2">
              <Leaf className="h-5 w-5 text-[var(--color-accent)]" />
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--color-fg)]">
                Suppléments
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {addOns.map((addOn: AddOn) => {
                const isSelected = selectedAddOns.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-md)] border-2 p-4 transition-all ${
                      isSelected
                        ? "border-[var(--color-highlight)] bg-[var(--color-clay-50)]"
                        : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border-2 transition-colors ${
                          isSelected
                            ? "border-[var(--color-highlight)] bg-[var(--color-highlight)] text-white"
                            : "border-[var(--color-border-strong)] bg-transparent"
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <div>
                        <p className="font-medium text-[var(--color-fg)]">
                          {addOn.name}
                        </p>
                      </div>
                    </div>
                    <span className="whitespace-nowrap font-mono text-sm font-semibold text-[var(--color-fg)]">
                      +{formatEuro(getAddOnPrice(addOn.id))}
                    </span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleAddOn(addOn.id)}
                      className="sr-only"
                    />
                  </label>
                );
              })}
            </div>
          </section>
        )}

        {/* Adresse de livraison */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Truck className="h-5 w-5 text-[var(--color-accent)]" />
            <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--color-fg)]">
              Livraison
            </h2>
          </div>
          <div className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div>
              <label
                htmlFor="customer-name"
                className="mb-1.5 block text-sm font-medium text-[var(--color-fg)]"
              >
                Nom
              </label>
              <input
                id="customer-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Votre nom"
                className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-[var(--color-fg)] outline-none transition-colors focus:border-[var(--color-accent)]"
              />
            </div>
            <div>
              <label
                htmlFor="address"
                className="mb-1.5 block text-sm font-medium text-[var(--color-fg)]"
              >
                Adresse
              </label>
              <input
                id="address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="12 chemin des Vignes"
                required
                className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-[var(--color-fg)] outline-none transition-colors focus:border-[var(--color-accent)]"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="postal-code"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-fg)]"
                >
                  Code postal
                </label>
                <input
                  id="postal-code"
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="33000"
                  required
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-[var(--color-fg)] outline-none transition-colors focus:border-[var(--color-accent)]"
                />
              </div>
              <div>
                <label
                  htmlFor="city"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-fg)]"
                >
                  Ville
                </label>
                <input
                  id="city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Bordeaux"
                  required
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-[var(--color-fg)] outline-none transition-colors focus:border-[var(--color-accent)]"
                />
              </div>
            </div>
            <p className="text-xs text-[var(--color-fg-subtle)]">
              Livraison le vendredi. Vous recevrez un e-mail de confirmation
              après le paiement.
            </p>
          </div>
        </section>
      </div>

      {/* ── Récapitulatif ── */}
      <aside className="lg:sticky lg:top-8 lg:self-start">
        <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
          <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-sunken)] px-5 py-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--color-highlight)]" />
              <h2 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-fg)]">
                Récapitulatif
              </h2>
            </div>
          </div>

          <div className="space-y-4 px-5 py-5">
            {basketId && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-fg-muted)]">
                  Panier
                </span>
                <span className="font-mono text-sm text-[var(--color-fg)]">
                  {formatEuro(basketPriceCents)}
                </span>
              </div>
            )}

            {selectedAddOns.length > 0 && (
              <div className="space-y-2 border-t border-[var(--color-border)] pt-3">
                {selectedAddOns.map((id: string) => {
                  const addOn = addOns.find((a: AddOn) => a.id === id);
                  if (!addOn) return null;
                  return (
                    <div
                      key={id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-[var(--color-fg-muted)]">
                        {addOn.name}
                      </span>
                      <span className="font-mono text-[var(--color-fg)]">
                        +{formatEuro(getAddOnPrice(id))}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-4">
              <span className="font-[var(--font-display)] text-base font-semibold text-[var(--color-fg)]">
                Total
              </span>
              <motion.span
                key={totalCents}
                initial={{ opacity: 0.6, y: -2 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-accent)]"
              >
                {formatEuro(totalCents)}
              </motion.span>
            </div>

            {error && (
              <p className="rounded-[var(--radius-sm)] bg-[var(--color-clay-50)] px-3 py-2 text-sm text-[var(--color-danger)]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending || !basketId}
              className="w-full rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-3 font-semibold text-[var(--color-accent-fg)] transition-colors hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Redirection…" : "Payer ma commande"}
            </button>

            <p className="text-center text-xs text-[var(--color-fg-subtle)]">
              Paiement sécurisé via Stripe
            </p>
          </div>
        </div>
      </aside>
    </form>
  );
}
