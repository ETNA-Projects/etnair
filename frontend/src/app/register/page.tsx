"use client";

import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { register } from "@/redux/slices/userSlice";
import { RegisterRequestDto } from "@/types/registerRequest.dto";
import styles from "./Register.module.css";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { authService } from "@/services/auth.service";
import { showErrorToast, showSuccessToast } from "@/components/Toast/toast.utils";
import { PAGE_URL } from "@/constants/routes";

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!name || !email || !password || !confirmPassword) {
      setErrorMessage("Veuillez remplir tous les champs.");
      resetPasswordFields();
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Le mot de passe doit contenir au moins 6 caractères.");
      resetPasswordFields();
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Les mots de passe ne correspondent pas.");
      resetPasswordFields();
      return;
    }

    try {
      const registerRequest = new RegisterRequestDto(name, email, password);
      const user = await authService.register(registerRequest);

      dispatch(register(user));
      showSuccessToast("Bienvenue sur ETNAir !");
      router.push(PAGE_URL.HOME);
    } catch (error: unknown) {
      console.error("Erreur lors de l'inscription :", error);
      const message = (error instanceof Error) ? error.message : "Une erreur est survenue.";
      setErrorMessage(message);
      showErrorToast(message);
      resetPasswordFields();
    }
  };

  const resetPasswordFields = () => {
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Inscription</h1>
      <form onSubmit={handleRegister} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Nom
          </label>
          <input
            type="text"
            id="name"
            className={styles.input}
            placeholder="Entrez votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email
          </label>
          <input
            type="email"
            id="email"
            className={styles.input}
            placeholder="Entrez votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="password" className={styles.label}>
            Mot de passe
          </label>
          <input
            type="password"
            id="password"
            className={styles.input}
            placeholder="Entrez votre mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="confirmPassword" className={styles.label}>
            Confirmer le mot de passe
          </label>
          <input
            type="password"
            id="confirmPassword"
            className={styles.input}
            placeholder="Confirmez votre mot de passe"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        {errorMessage && (
          <div className={styles.errorMessage}>{errorMessage}</div>
        )}
        <button type="submit" className={styles.button}>
          S&apos;inscrire
        </button>
      </form>
      <ToastContainer />
    </main>
  );
}