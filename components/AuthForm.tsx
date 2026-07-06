"use client";
import { useActionState, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Mail, Lock, User, Loader2, Sprout } from "lucide-react";
import { signIn, signUp, AuthState } from "@/app/actions/auth";

type Mode = "signin" | "signup";

export function AuthForm() {
  const [mode, setMode] = useState<Mode>("signin");

  const [signInState, signInAction, signInPending] = useActionState<
    AuthState,
    FormData
  >(signIn, null);
  const [signUpState, signUpAction, signUpPending] = useActionState<
    AuthState,
    FormData
  >(signUp, null);

  const isSignIn = mode === "signin";
  const pending = isSignIn ? signInPending : signUpPending;
  const error = isSignIn ? signInState?.error : signUpState?.error;
  const formAction = isSignIn ? signInAction : signUpAction;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-sm overflow-hidden"
    >
      {/* Banner */}
      <div className="bg-[var(--color-moss-700)] px-8 py-7 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sprout className="w-6 h-6 text-[var(--color-moss-100)]" />
          <Leaf className="w-5 h-5 text-[var(--color-moss-200)]" />
        </div>
        <h1 className="font-[var(--font-display)] text-2xl text-[var(--color-cream-50)] tracking-tight">
          {isSignIn ? "Bon retour à la ferme" : "Rejoignez la ferme"}
        </h1>
        <p className="text-sm text-[var(--color-moss-100)] mt-1">
          {isSignIn
            ? "Connectez-vous pour commander vos paniers"
            : "Créez un compte pour commencer vos commandes"}
        </p>
      </div>

      {/* Mode toggle */}
      <div className="flex border-b border-[var(--color-border)]">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            isSignIn
              ? "text-[var(--color-accent)] border-b-2 border-[var(--color-accent)] bg-[var(--color-moss-50)]"
              : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
          }`}
        >
          Connexion
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            !isSignIn
              ? "text-[var(--color-accent)] border-b-2 border-[var(--color-accent)] bg-[var(--color-moss-50)]"
              : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
          }`}
        >
          Inscription
        </button>
      </div>

      {/* Form */}
      <div className="px-8 py-7">
        <form action={formAction} className="space-y-5">
          <AnimatePresence mode="wait">
            {!isSignIn && (
              <motion.div
                key="name-field"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <label
                  htmlFor="full_name"
                  className="block text-sm font-medium text-[var(--color-fg)] mb-1.5"
                >
                  Nom complet
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-fg-subtle)]" />
                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    placeholder="Marie Dubois"
                    className="w-full pl-10 pr-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-fg)] placeholder:text-[var(--color-fg-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--color-fg)] mb-1.5"
            >
              Adresse e-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-fg-subtle)]" />
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="marie@exemple.fr"
                className="w-full pl-10 pr-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-fg)] placeholder:text-[var(--color-fg-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[var(--color-fg)] mb-1.5"
            >
              Mot de passe
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-fg-subtle)]" />
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-fg)] placeholder:text-[var(--color-fg-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="rounded-[var(--radius-sm)] bg-[var(--color-clay-50)] border border-[var(--color-clay-200)] px-4 py-2.5"
              >
                <p className="text-sm text-[var(--color-danger)]">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={pending}
            className="w-full flex items-center justify-center gap-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-60 disabled:cursor-not-allowed text-[var(--color-accent-fg)] font-medium py-2.5 rounded-[var(--radius-sm)] transition-colors"
          >
            {pending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Veuillez patienter…</span>
              </>
            ) : (
              <span>{isSignIn ? "Se connecter" : "Créer mon compte"}</span>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--color-fg-muted)]">
          {isSignIn
            ? "Pas encore de compte\u00a0? "
            : "Déjà un compte\u00a0? "}
          <button
            type="button"
            onClick={() => setMode(isSignIn ? "signup" : "signin")}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] font-medium underline underline-offset-2"
          >
            {isSignIn ? "Inscrivez-vous" : "Connectez-vous"}
          </button>
        </p>
      </div>
    </motion.div>
  );
}
