"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { showErrorToast, showSuccessToast } from "@/components/Toast/toast.utils";
import { authService } from "@/services/auth.service";
import styles from "./ResetPasswordPage.module.css";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!password || !confirmPassword) {
      setErrorMessage("Veuillez remplir tous les champs.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      await authService.resetPassword(token, password);
      showSuccessToast("Mot de passe réinitialisé avec succès.");
      setTimeout(() => {
        router.push("/login"); // Rediriger vers la page de connexion après succès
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
      <form onSubmit={handleResetPassword} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="password" className={styles.label}>Nouveau mot de passe</label>
          <input
            type="password"
            id="password"
            className={styles.input}
            placeholder="Entrez votre nouveau mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="confirmPassword" className={styles.label}>Confirmez le mot de passe</label>
          <input
            type="password"
            id="confirmPassword"
            className={styles.input}
            placeholder="Confirmez votre nouveau mot de passe"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        {errorMessage && <div className={styles.errorMessage}>{errorMessage}</div>}
        <button type="submit" className={styles.button}>Réinitialiser</button>
      </form>
    </main>
  );
}
