"use client";
import { motion } from "framer-motion";
import { Check, Leaf, MapPin, ShoppingBasket } from "lucide-react";

type CheckoutSuccessProps = {
  basketLabel: string;
  addOns: string[];
  address: string | null;
  amountLabel: string;
};

export function CheckoutSuccess({
  basketLabel,
  addOns,
  address,
  amountLabel,
}: CheckoutSuccessProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
      <div className="bg-[var(--color-moss-50)] px-8 py-10 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)]"
        >
          <Check className="h-8 w-8" strokeWidth={3} />
        </motion.div>
        <motion.h1
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-5 font-[var(--font-display)] text-3xl text-[var(--color-fg)]"
        >
          Merci, votre commande est confirmée&nbsp;!
        </motion.h1>
        <motion.p
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-3 text-[var(--color-fg-muted)]"
        >
          Votre paiement a bien été reçu. La ferme prépare votre panier avec
          soin.
        </motion.p>
      </div>

      <div className="px-8 py-6">
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="flex items-start gap-4 border-b border-[var(--color-border)] pb-5"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-surface-raised)] text-[var(--color-accent)]">
            <ShoppingBasket className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm uppercase tracking-wide text-[var(--color-fg-subtle)]">
              Panier
            </p>
            <p className="mt-1 font-[var(--font-display)] text-lg text-[var(--color-fg)]">
              {basketLabel}
            </p>
            {addOns.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-2">
                {addOns.map((a: string, i: number) => (
                  <li
                    key={`${a}-${i}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--color-moss-50)] px-3 py-1 text-sm text-[var(--color-moss-700)]"
                  >
                    <Leaf className="h-3.5 w-3.5" />
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>

        {address && (
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex items-start gap-4 border-b border-[var(--color-border)] py-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-surface-raised)] text-[var(--color-highlight)]">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm uppercase tracking-wide text-[var(--color-fg-subtle)]">
                Livraison prévue le vendredi
              </p>
              <p className="mt-1 whitespace-pre-line text-[var(--color-fg)]">
                {address}
              </p>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="flex items-center justify-between pt-5"
        >
          <span className="text-sm uppercase tracking-wide text-[var(--color-fg-subtle)]">
            Total réglé
          </span>
          <span className="font-[var(--font-display)] text-2xl text-[var(--color-fg)]">
            {amountLabel}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
