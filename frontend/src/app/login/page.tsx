"use client";

import { useState, useEffect } from "react";
import styles from "./LoginPage.module.css";
import { authService } from "@/services/auth.service";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { login } from "@/redux/slices/userSlice";
import { showErrorToast, showSuccessToast } from "@/components/Toast/toast.utils";
import Toast from "@/components/Toast/Toast";
import { useRouter } from "next/navigation";
import { PAGE_URL } from "@/constants/routes";
import { ILoginRequest } from "@/interfaces/loginRequest.interface";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.isLoggedIn);

  useEffect(() => {
    if (user) {
      router.push(PAGE_URL.HOME);
    }
  }, [user, router]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
  
    if (!email || !password) {
      setErrorMessage("Veuillez remplir tous les champs.");
      return;
    }
  
    if (password.length < 6) {
      setErrorMessage("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
  
    try {
      const credentials: ILoginRequest = { email, password };
      const user = await authService.login(credentials);
      dispatch(login(user));
      showSuccessToast("Vous êtes connecté.");
      setTimeout(() => {
        router.push(PAGE_URL.HOME);
      }, 2000);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Une erreur est survenue";
      setErrorMessage(message);
      showErrorToast(message);
    }
  };
  

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Connexion</h1>
      <form onSubmit={handleLogin} className={styles.form}>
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
        {errorMessage && (
          <div className={styles.errorMessage}>{errorMessage}</div>
        )}
        <button type="submit" className={styles.button}>
          Se connecter
        </button>
      </form>
      <p className={styles.link}>
        Pas encore de compte ?{" "}
        <a href="/register" className={styles.linkUnderline}>
          S&apos;inscrire ici
        </a>
      </p>
      <Toast />
    </main>
  );
}