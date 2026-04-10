export interface Profession {
  id: string
  name: string
  nameShort: string
  description: string
  icon: string
  color: string
}

export const PROFESSIONS: Profession[] = [
  {
    id: "electricista",
    name: "Electricista",
    nameShort: "Electricista",
    description: "Electricistas autorizados para averias, instalaciones completas y emergencias electricas en tu zona.",
    icon: "Zap",
    color: "#f59e0b",
  },
  {
    id: "fontanero",
    name: "Fontanero",
    nameShort: "Fontanero",
    description: "Fontaneros cualificados para fugas, roturas de tuberia e instalaciones de agua y gas.",
    icon: "Droplets",
    color: "#3b82f6",
  },
  {
    id: "cerrajero",
    name: "Cerrajero",
    nameShort: "Cerrajero",
    description: "Cerrajeros expertos en aperturas, cambios de cerradura y sistemas de seguridad avanzados.",
    icon: "KeyRound",
    color: "#ef4444",
  },
  {
    id: "desatascos",
    name: "Desatascos",
    nameShort: "Desatascos",
    description: "Servicio profesional de desatascos con maquinaria industrial para tuberias, arquetas y bajantes.",
    icon: "Waves",
    color: "#10b981",
  },
  {
    id: "calderas",
    name: "Calderas",
    nameShort: "Calderas",
    description: "Tecnicos de calderas para revisiones obligatorias, averias, instalacion y sustitucion de equipos.",
    icon: "Flame",
    color: "#f97316",
  },
]

export const VALID_PROFESSIONS = PROFESSIONS.map((p) => p.id)
