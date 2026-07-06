"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";

export type AuthState = { error: string } | null;

export async function signIn(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const supabase = await createClient();

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Veuillez renseigner votre e-mail et votre mot de passe." };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  const user = data.user;
  if (user) {
    const fullName = String(formData.get("full_name") ?? "");
    const { error: pErr } = await supabase
      .from(TABLES.users)
      .upsert(
        {
          id: user.id,
          email: user.email ?? email,
          full_name: fullName || (user.user_metadata?.full_name as string | undefined) || null,
        },
        { onConflict: "id" }
      );

    if (pErr) {
      return { error: pErr.message };
    }
  }

  revalidateLayout();
  redirect("/dashboard");
}

export async function signUp(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const supabase = await createClient();

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const fullName = String(formData.get("full_name") ?? "");

  if (!email || !password) {
    return { error: "Veuillez renseigner votre e-mail et votre mot de passe." };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  const user = data.user;
  if (user) {
    const { error: pErr } = await supabase
      .from(TABLES.users)
      .upsert(
        {
          id: user.id,
          email: user.email ?? email,
          full_name: fullName || null,
        },
        { onConflict: "id" }
      );

    if (pErr) {
      return { error: pErr.message };
    }
  }

  revalidateLayout();
  redirect("/dashboard");
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/auth");
}

import { revalidatePath } from "next/cache";

function revalidateLayout(): void {
  revalidatePath("/", "layout");
}
