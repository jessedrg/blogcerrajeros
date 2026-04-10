import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PROFESSIONS, VALID_PROFESSIONS } from "@/lib/professions"
import { CITIES, getCityName, getProvinceName } from "@/lib/cities"
import { BASE_URL, PHONE, PHONE_DISPLAY, SITE_NAME } from "@/lib/constants"
import { PROFESSION_CONTENT } from "@/lib/profession-content"

interface PageProps {
  params: Promise<{ profession: string; city: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { profession: professionId, city: citySlug } = await params

  if (!VALID_PROFESSIONS.includes(professionId) || !CITIES.includes(citySlug)) {
    return { title: "No encontrado" }
  }

  const profession = PROFESSIONS.find((p) => p.id === professionId)
  if (!profession) return {}

  const cityName = getCityName(citySlug)
  const province = getProvinceName(citySlug)

  const title = `${profession.name} en ${cityName} | Servicio Profesional | ${SITE_NAME}`
  const description = `${profession.name} profesional en ${cityName}${province ? ` (${province})` : ""}. ${profession.description} Presupuesto sin compromiso. Llama al ${PHONE_DISPLAY}.`

  return {
    title,
    description,
    alternates: { canonical: `${BASE_URL}/${professionId}/${citySlug}` },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/${professionId}/${citySlug}`,
      siteName: SITE_NAME,
      locale: "es_ES",
      type: "website",
    },
  }
}

export default async function CityPage({ params }: PageProps) {
  const { profession: professionId, city: citySlug } = await params

  if (!VALID_PROFESSIONS.includes(professionId) || !CITIES.includes(citySlug)) {
    notFound()
  }

  const profession = PROFESSIONS.find((p) => p.id === professionId)!
  const content = PROFESSION_CONTENT[professionId]
  const cityName = getCityName(citySlug)
  const province = getProvinceName(citySlug)

  const otherProfessions = PROFESSIONS.filter((p) => p.id !== professionId)

  const faqSchema = content ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((item) => ({
      "@type": "Question",
      name: item.q.replace(/tu zona/gi, cityName),
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  } : null

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${profession.name} en ${cityName}`,
    description: `Servicio profesional de ${profession.name.toLowerCase()} en ${cityName}${province ? `, ${province}` : ""}.`,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_NAME,
      telephone: PHONE,
      url: BASE_URL,
      areaServed: {
        "@type": "City",
        name: cityName,
        ...(province ? { containedInPlace: { "@type": "AdministrativeArea", name: province } } : {}),
      },
    },
    serviceType: profession.name,
    areaServed: {
      "@type": "City",
      name: cityName,
    },
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Hero */}
      <section className="relative text-white overflow-hidden" style={{ backgroundColor: '#134e4a' }}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <nav className="flex items-center gap-2 text-sm text-teal-200 mb-8 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <svg className="w-4 h-4 text-teal-300/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href={`/${professionId}`} className="hover:text-white transition-colors">{profession.name}</Link>
            <svg className="w-4 h-4 text-teal-300/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white">{cityName}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">
            {profession.name} en {cityName}
          </h1>
          {province && (
            <p className="text-teal-200 text-lg mb-6">Provincia de {province}</p>
          )}
          {content && (
            <p className="text-lg text-teal-100/90 mb-10 max-w-3xl leading-relaxed">
              {content.heroSubtitle} Servicio disponible en {cityName} y alrededores.
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Llamar: {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-12">
            {/* City intro */}
            {content && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{profession.name} en {cityName}</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {content.cityIntro(cityName, province || cityName)}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {content.cityServices(cityName)}
                </p>
              </section>
            )}

            {/* Services */}
            {content && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Servicios en {cityName}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.services.map((svc) => (
                    <div key={svc.title} className="p-5 rounded-xl border border-gray-200 hover:border-transparent hover:shadow-lg transition-all">
                      <h3 className="font-semibold text-gray-900 mb-2">{svc.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{svc.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Situations */}
            {content && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Situaciones habituales en {cityName}</h2>
                <div className="space-y-4">
                  {content.situations.map((sit) => (
                    <div key={sit.title} className="p-5 rounded-xl border border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-2">{sit.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{sit.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Emergency tips */}
            {content && (
              <section className="bg-accent-50 p-6 rounded-2xl border border-accent-100">
                <h2 className="text-xl font-bold text-accent-900 mb-4">Que hacer en caso de emergencia</h2>
                <div className="space-y-3">
                  {content.emergencyTips.map((tip, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-7 h-7 rounded-full bg-accent-500 text-white flex items-center justify-center font-bold text-xs shrink-0">
                        !
                      </div>
                      <p className="text-sm text-accent-900 leading-relaxed pt-0.5">{tip}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Pricing */}
            {content && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Precios en {cityName}</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-3 pr-4 text-sm font-semibold text-gray-900">Servicio</th>
                        <th className="text-right py-3 pl-4 text-sm font-semibold text-gray-900">Precio estimado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {content.pricing.map((row) => (
                        <tr key={row.service} className="border-b border-gray-100">
                          <td className="py-3 pr-4 text-gray-700 text-sm">{row.service}</td>
                          <td className="py-3 pl-4 text-brand-800 font-semibold text-right text-sm">{row.range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-500 mt-4 leading-relaxed">{content.pricingNote}</p>
              </section>
            )}

            {/* FAQ */}
            {content && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Preguntas frecuentes</h2>
                <div className="space-y-5">
                  {content.faq.map((item, i) => (
                    <div key={i} className="border-b border-gray-200 pb-5">
                      <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Contact card */}
            <div className="sticky top-24 space-y-6">
              <div className="p-6 rounded-2xl border-2 border-brand-800 bg-brand-50">
                <h3 className="text-lg font-bold text-brand-900 mb-3">Contactar ahora</h3>
                <p className="text-sm text-brand-800 mb-5 leading-relaxed">
                  {profession.name} disponible en {cityName}. Presupuesto sin compromiso.
                </p>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-white font-semibold transition-colors"
                  style={{ backgroundColor: '#134e4a' }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {PHONE_DISPLAY}
                </a>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-brand-700">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Presupuesto gratuito
                  </div>
                  <div className="flex items-center gap-2 text-sm text-brand-700">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Garantia por escrito
                  </div>
                  <div className="flex items-center gap-2 text-sm text-brand-700">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Disponible 24/7
                  </div>
                </div>
              </div>

              {/* Other professions in this city */}
              <div className="p-6 rounded-2xl bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Otros servicios en {cityName}</h3>
                <ul className="space-y-3">
                  {otherProfessions.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/${p.id}/${citySlug}`}
                        className="flex items-center gap-3 text-sm text-gray-700 hover:text-brand-800 transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs shrink-0" style={{ backgroundColor: `${p.color}12`, color: p.color }}>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                        <span className="group-hover:underline">{p.name} en {cityName}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Back to profession */}
              <Link
                href={`/${professionId}`}
                className="flex items-center gap-2 text-sm font-medium text-brand-800 hover:text-brand-900 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Ver {profession.name} en toda Espana
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* SEO text */}
      {content && (
        <section className="py-10 bg-gray-50 border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm text-gray-500 leading-relaxed">{content.seoText}</p>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 text-white" style={{ backgroundColor: '#134e4a' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 tracking-tight">
            {profession.name} en {cityName}
          </h2>
          <p className="text-teal-100/90 mb-8">Presupuesto sin compromiso. Profesionales en tu zona.</p>
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-600 text-white px-10 py-4 rounded-full text-xl font-semibold shadow-lg transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </main>
  )
}
