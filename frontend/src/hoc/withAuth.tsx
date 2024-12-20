// src/hoc/withAuth.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { PAGE_URL } from "@/constants/routes";
import LoadingScreen from "@/components/LoadingScreen/LoadingScreen";

export const withAuth = (Component: React.ComponentType) => {
  const AuthenticatedComponent: React.FC = (props) => {
    const router = useRouter();
    const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);

    React.useEffect(() => {
      if (!isLoggedIn) {
        router.push(PAGE_URL.LOGIN); // Redirige si non connecté
      }
    }, [isLoggedIn, router]);

    if (!isLoggedIn) {
      return <LoadingScreen />;
    }

    return <Component {...props} />;
  };

  return AuthenticatedComponent;
};