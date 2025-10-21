import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export  default function Footer() {
  return (
    <footer className="glass border-t border-white/10 mt-auto">
      <div className="container mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="font-semibold text-white mb-4">Buen Pagador</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              La lotería más confiable de Venezuela. Resultados en vivo, sorteos
              populares y premios garantizados.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/wallet"
                  className="text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                >
                  Mi Billetera
                </Link>
              </li>
              <li>
                <Link
                  href="#resultados"
                  className="text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                >
                  Resultados
                </Link>
              </li>
              <li>
                <Link
                  href="#sorteos"
                  className="text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                >
                  Sorteos
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/terminos"
                  className="text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                >
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidad"
                  className="text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/juego-responsable"
                  className="text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                >
                  Juego Responsable
                </Link>
              </li>
              <li>
                <Link
                  href="/ayuda"
                  className="text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                >
                  Ayuda
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contacto</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2 text-white/70 text-sm">
                <Mail className="w-4 h-4" />
                <a
                  href="mailto:info@buenpagador.com"
                  className="hover:text-[#FFD700] transition-colors"
                >
                  info@buenpagador.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/70 text-sm">
                <Phone className="w-4 h-4" />
                <a
                  href="tel:+582121234567"
                  className="hover:text-[#FFD700] transition-colors"
                >
                  +58 212 123 4567
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70 text-sm">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Caracas, Venezuela</span>
              </li>
            </ul>

            <h4 className="font-semibold text-white mb-3 text-sm">Síguenos</h4>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/70 hover:text-[#FFD700] hover:border-[#FFD700] border border-white/20 transition-all"
              >
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/70 hover:text-[#FFD700] hover:border-[#FFD700] border border-white/20 transition-all"
              >
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/70 hover:text-[#FFD700] hover:border-[#FFD700] border border-white/20 transition-all"
              >
                <Twitter className="w-5 h-5" />
                <span className="sr-only">Twitter</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-white/60 text-sm">
            © 2025 Buen Pagador. Todos los derechos reservados. Juega con
            responsabilidad. +18
          </p>
        </div>
      </div>
    </footer>
  );
}
