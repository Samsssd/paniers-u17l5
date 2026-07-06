"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { TABLES, OrdersRow } from "@/lib/supabase/tables";
import { orderInputSchema, OrderInput } from "@/lib/schemas/order";
import {
  BASKETS,
  ADD_ONS,
  computeTotal,
} from "@/lib/payments/catalog";
import {
  CheckoutItem,
  createCheckoutSession,
} from "@/lib/payments/checkout";

export type CheckoutState = { url: string } | { error: string };

export async function createOrderCheckout(
  input: OrderInput
): Promise<CheckoutState> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Vous devez être connecté pour commander." };
  }

  const parsed = orderInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      error: parsed.error.issues.map((i) => i.message).join(" "),
    };
  }

  const { basket_type, add_ons, delivery_address } = parsed.data;

  const basket = BASKETS.find((b) => b.id === basket_type);
  if (!basket) {
    return { error: "Type de panier invalide." };
  }

  const addOnIds = (add_ons ?? []).filter((id): id is string =>
    ADD_ONS.some((a) => a.id === id)
  );

  const amountTotal = computeTotal(basket_type, addOnIds);
  if (amountTotal <= 0) {
    return { error: "Le montant total est invalide." };
  }

  const { data: profile } = await supabase
    .from(TABLES.users)
    .select("full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  const customer_name = profile?.full_name ?? null;

  const { data: order, error: insertError } = await supabase
    .from(TABLES.orders)
    .insert({
      user_id: user.id,
      basket_type,
      add_ons: addOnIds.length > 0 ? addOnIds : null,
      delivery_address,
      amount_total: amountTotal,
      stripe_session_id: null,
      payment_status: "pending",
      customer_name,
    })
    .select()
    .single<OrdersRow>();

  if (insertError || !order) {
    return { error: insertError?.message ?? "Création de la commande échouée." };
  }

  const items: CheckoutItem[] = [
    {
      name: basket.name,
      amount: basket.price_cents,
      quantity: 1,
      currency: "eur",
    },
    ...addOnIds.map((id) => {
      const addOn = ADD_ONS.find((a) => a.id === id)!;
      return {
        name: addOn.name,
        amount: addOn.price_cents,
        quantity: 1,
        currency: "eur",
      } as CheckoutItem;
    }),
  ];

  const checkoutResult = await createCheckoutSession({
    items,
    mode: "payment",
    successPath: "/checkout/success",
    cancelPath: "/checkout/cancel",
    customerEmail: profile?.email ?? user.email ?? undefined,
    metadata: {
      orderId: order.id,
    },
  });

  if (!checkoutResult.ok) {
    return { error: checkoutResult.error };
  }

  const { error: updateError } = await supabase
    .from(TABLES.orders)
    .update({ stripe_session_id: checkoutResult.sessionId })
    .eq("id", order.id);

  if (updateError) {
    return { error: updateError.message };
  }

  revalidatePath("/orders");

  return { url: checkoutResult.url };
}
