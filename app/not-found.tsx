import Link from "next/link"
import { PHONE, PHONE_DISPLAY } from "@/lib/constants"

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-7xl font-bold text-brand-800 mb-4">404</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Pagina no encontrada</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Lo sentimos, la pagina que buscas no existe o ha sido movida.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-brand-800 hover:bg-brand-900 text-white px-6 py-3 rounded-full font-semibold transition-colors"
          >
            Ir al inicio
          </Link>
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-2 text-brand-800 hover:text-brand-900 font-semibold transition-colors"
          >
            Llamar: {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </main>
  )
}
