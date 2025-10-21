"use client";

import { useAuth } from "@/shared/contexts";
import { Button, TextField } from "@/shared/components/ui";
import { TestCredentials } from "./components";
import { useLoginForm } from "./useLoginForm";
import { type LoginFormData } from "./login.schema";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LoginView() {
  const { signIn, isSigningIn, user } = useAuth();
  const router = useRouter();
  const [errorSigningIn, setErrorSigningIn] = useState("");

  const { register, handleSubmit, errors, isSubmitting, quickLogin } =
    useLoginForm();

  const onSubmit = async (data: LoginFormData) => {
    setErrorSigningIn("");
    try {
      await signIn(data.email, data.password);
      router.push("/panel");
    } catch (error: any) {
      setErrorSigningIn(error.message || "Credenciales incorrectas. Intenta de nuevo.");
    }
  };

  return (
    <div className="min-h-screen nebula-bg flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Image
                src="/images/buen-pagador-logo.png"
                alt="Buen Pagador"
                width={64}
                height={64}
                className="rounded-full"
              />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                BUEN PAGADOR
              </h1>
            </div>
            <p className="text-white/60">Inicia sesión para continuar</p>
          </div>

          {/* Login Card */}
          <div className="glass-strong rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Iniciar Sesión
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <TextField
                {...register("email")}
                type="email"
                label="Email"
                placeholder="tu@email.com"
                disabled={isSubmitting}
                autoComplete="email"
                error={errors.email?.message}
              />

              <TextField
                {...register("password")}
                type="password"
                label="Contraseña"
                placeholder="••••••••"
                disabled={isSubmitting}
                autoComplete="current-password"
                error={errors.password?.message}
              />

              {errorSigningIn && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl text-sm">
                  {errorSigningIn}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isSubmitting}
              >
                {isSubmitting ? "Iniciando sesión..." : "Iniciar Sesión"}
              </Button>
            </form>

            {/* Test Credentials Info */}
            <TestCredentials onQuickLogin={quickLogin} />

            <div className="mt-6 text-center">
              <Link
                href="/panel"
                className="text-white/60 hover:text-white transition-colors text-sm"
              >
                ← Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
