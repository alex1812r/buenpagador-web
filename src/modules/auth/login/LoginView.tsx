"use client";	

import { useAuth } from '@/shared/contexts'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

export default function LoginView() {
  const { login } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 500))

    router.push("/panel")

    // const success = login(email, password)
    // if (!success) {
    //   setError("Credenciales incorrectas. Intenta de nuevo.")
    //   setIsLoading(false)
    // }
  }

  const quickLogin = (userEmail: string, userPassword: string) => {
    setEmail(userEmail)
    setPassword(userPassword)
  }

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
            <h2 className="text-2xl font-bold text-white mb-6">Iniciar Sesión</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-white/80 mb-2 font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400/50 transition-all"
                  placeholder="tu@email.com"
                  required
                  disabled={isLoading}
                  autoComplete="email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-white/80 mb-2 font-medium">
                  Contraseña
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400/50 transition-all"
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                  autoComplete="current-password"
                />
              </div>

              {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-yellow py-3 rounded-xl text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </button>
            </form>

            {/* Test Credentials Info 
            <div className="mt-6 p-4 glass rounded-xl">
              <p className="text-white/60 text-sm mb-3 font-semibold">Credenciales de prueba:</p>
              <div className="space-y-3 text-sm">
                <div className="glass-strong p-3 rounded-lg">
                  <div className="text-white/80 mb-2">
                    <span className="font-medium text-yellow-400">Usuario:</span>
                    <br />
                    Email: user@buenpagador.com
                    <br />
                    Contraseña: user123
                  </div>
                  <button
                    type="button"
                    onClick={() => quickLogin("user@buenpagador.com", "user123")}
                    className="text-xs px-3 py-1 rounded-lg bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30 transition-colors"
                  >
                    Usar estas credenciales
                  </button>
                </div>
                <div className="glass-strong p-3 rounded-lg">
                  <div className="text-white/80 mb-2">
                    <span className="font-medium text-purple-400">Admin:</span>
                    <br />
                    Email: admin@buenpagador.com
                    <br />
                    Contraseña: admin123
                  </div>
                  <button
                    type="button"
                    onClick={() => quickLogin("admin@buenpagador.com", "admin123")}
                    className="text-xs px-3 py-1 rounded-lg bg-purple-400/20 text-purple-400 hover:bg-purple-400/30 transition-colors"
                  >
                    Usar estas credenciales
                  </button>
                </div>
              </div>
            </div>*/}

            <div className="mt-6 text-center">
              <Link href="/panel" className="text-white/60 hover:text-white transition-colors text-sm">
                ← Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
