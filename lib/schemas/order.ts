import { z } from "zod";
import { ADD_ONS, AddOn } from "@/lib/payments/catalog";

const ADD_ON_IDS: string[] = ADD_ONS.map((a: AddOn) => a.id);

export const orderInputSchema = z.object({
  basket_type: z.enum(["petit", "grand"]),
  add_ons: z
    .array(z.string())
    .refine(
      (ids: string[]) => ids.every((id: string) => ADD_ON_IDS.includes(id)),
      "Supplément invalide"
    )
    .default([]),
  delivery_address: z.string().min(1, "L'adresse de livraison est requise"),
});

export type OrderInput = z.infer<typeof orderInputSchema>;
