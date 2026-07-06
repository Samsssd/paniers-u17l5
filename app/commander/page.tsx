import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import { BASKETS, ADD_ONS, type Basket, type AddOn } from "@/lib/payments/catalog";
import { OrderForm } from "@/components/OrderForm";

export default async function CommanderPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data: profile } = await supabase
    .from(TABLES.users)
    .select("full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  const baskets: Basket[] = [...BASKETS];
  const addOns: AddOn[] = [...ADD_ONS];

  const prefilledName = profile?.full_name ?? profile?.email ?? "";

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Commander
          </p>
          <h1 className="mt-2 font-[var(--font-display)] text-4xl font-semibold text-[var(--color-fg)] sm:text-5xl">
            Composez votre panier de la semaine
          </h1>
          <p className="mt-4 text-[var(--color-fg-muted)]">
            Choisissez un panier de fruits et légumes de saison, ajoutez des
            suppléments gourmands, indiquez votre adresse de livraison puis
            réglez en ligne. Livraison le vendredi.
          </p>
        </header>

        <OrderForm baskets={baskets} addOns={addOns} defaultName={prefilledName} />
      </div>
    </main>
  );
}
