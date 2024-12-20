"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { showErrorToast, showSuccessToast } from "@/components/Toast/toast.utils";
import { authService } from "@/services/auth.service";
import styles from "./ForgotPasswordPage.module.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email || !email.includes("@") || !email.includes(".")) {
      setErrorMessage("Veuillez entrer votre email valide.");
      return;
    }

    try {
      await authService.ForgotPassword(email);
      showSuccessToast("Email de réinitialisation envoyé avec succès.");
      setTimeout(() => {
        router.push("/login");
      }, 3000);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Une erreur est survenue";
      setErrorMessage(message);
      showErrorToast(message);
    }
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Réinitialisation du mot de passe</h1>
      <form onSubmit={handleForgotPassword} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input
            type="email"
            id="email"
            className={styles.input}
            placeholder="Entrez votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        {errorMessage && <div className={styles.errorMessage}>{errorMessage}</div>}
        <button type="submit" className={styles.button}>Réinitialiser le mot de passe</button>
      </form>
    </main>
  );
}
