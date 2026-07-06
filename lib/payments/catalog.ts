export const BASKETS = [
  { id: "petit", name: "Petit Panier", price_cents: 1500 },
  { id: "grand", name: "Grand Panier", price_cents: 2500 },
] as const;

export const ADD_ONS = [
  { id: "eggs", name: "+6 œufs de la ferme", price_cents: 300 },
  { id: "honey", name: "Potiche de miel", price_cents: 600 },
] as const;

export type Basket = (typeof BASKETS)[number];
export type AddOn = (typeof ADD_ONS)[number];

export function getBasketPrice(basketId: string): number {
  const basket = BASKETS.find((b: Basket) => b.id === basketId);
  if (!basket) return 0;
  return basket.price_cents;
}

export function getAddOnPrice(addOnId: string): number {
  const addOn = ADD_ONS.find((a: AddOn) => a.id === addOnId);
  if (!addOn) return 0;
  return addOn.price_cents;
}

export function computeTotal(basketId: string, addOnIds: string[]): number {
  const basket = BASKETS.find((b: Basket) => b.id === basketId);
  if (!basket) return 0;
  const addOnsTotal = addOnIds.reduce((sum: number, id: string) => {
    const addOn = ADD_ONS.find((a: AddOn) => a.id === id);
    return sum + (addOn ? addOn.price_cents : 0);
  }, 0);
  return basket.price_cents + addOnsTotal;
}
