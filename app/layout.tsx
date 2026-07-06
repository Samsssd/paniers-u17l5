import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Paniers — Ferme locale",
  description:
    "Commandez vos paniers de fruits et légumes frais directement auprès de notre ferme locale. Suppléments, livraison le vendredi, paiement en ligne sécurisé.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="fr">
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)] font-[var(--font-body)] antialiased flex flex-col">
        <Header user={user ? { email: user.email ?? "" } : null} />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
