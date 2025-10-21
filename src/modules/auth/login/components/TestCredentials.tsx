"use client";

import { Button } from "@/shared/components/ui";

interface TestCredentialsProps {
  onQuickLogin: (email: string, password: string) => void;
}

export default function TestCredentials({ onQuickLogin }: TestCredentialsProps) {
  return (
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
          <Button
            type="button"
            onClick={() => onQuickLogin("user@buenpagador.com", "user123")}
            variant="secondary"
            size="sm"
            className="text-xs bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30"
          >
            Usar estas credenciales
          </Button>
        </div>
        <div className="glass-strong p-3 rounded-lg">
          <div className="text-white/80 mb-2">
            <span className="font-medium text-purple-400">Admin:</span>
            <br />
            Email: admin@buenpagador.com
            <br />
            Contraseña: admin123
          </div>
          <Button
            type="button"
            onClick={() => onQuickLogin("admin@buenpagador.com", "admin123")}
            variant="secondary"
            size="sm"
            className="text-xs bg-purple-400/20 text-purple-400 hover:bg-purple-400/30"
          >
            Usar estas credenciales
          </Button>
        </div>
      </div>
    </div>
  );
}
