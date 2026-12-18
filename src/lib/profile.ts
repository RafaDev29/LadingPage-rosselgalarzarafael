import type { FigureName } from "@/lib/figures";

/**
 * Fuente única de verdad para tus datos profesionales (sincronizada con tu
 * README de GitHub). Edita este archivo y toda la landing se actualiza.
 */

export const profile = {
  name: "Rafael Andres Rossel Galarza",
  alias: "dev29",
  role: "Desarrollador Full Stack",
  headline: "Desarrollador Full Stack con NestJS, Next.js y AWS",
  tagline:
    "Ingeniero de Sistemas e Informática especializado en el ecosistema Node.js: arquitecturas escalables con DDD, NestJS e infraestructura en AWS.",
  email: "rosselgalarzarafael@gmail.com",
  githubUser: "RafaDev29",
  siteUrl: "https://web29.uk",
  /** Variantes de búsqueda del nombre: cubren "Rafael Rossel", "Rossel Galarza", nombre completo y alias. */
  alternateNames: [
    "Rafael Rossel",
    "Rossel Galarza",
    "Rafael Andrés Rossel Galarza",
    "Rafael Rossel Galarza",
    "dev29",
  ],
  links: {
    github: "https://github.com/RafaDev29",
    gitlab: "https://gitlab.com/rosselgalarzarafael",
    linkedin: "https://www.linkedin.com/in/rosseldev/",
  },
  mainRoles: ["Node.js", "NestJS", "AWS"],
} as const;

/* ─── Tecnologías ─────────────────────────────────────────────────────────── */

export const skills: { title: string; items: string[] }[] = [
  { title: "Backend", items: ["Node.js", "NestJS", "Express", "TypeScript", "JavaScript", "GraphQL", "WebSockets"] },
  { title: "Arquitectura", items: ["Domain-Driven Design", "Microservicios", "APIs REST", "Kafka", "RabbitMQ"] },
  { title: "Frontend y móvil", items: ["Next.js", "React", "React Native", "Vue.js"] },
  { title: "Bases de datos", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"] },
  { title: "Nube y despliegue", items: ["AWS", "Docker", "PM2", "Ubuntu"] },
  { title: "También he usado", items: ["Python", "Java con Spring Boot"] },
];

/* ─── Experiencia Profesional ──────────────────────────────────────────────── */

export type Experience = {
  /** Figura de puntos que acompaña al panel */
  figure: FigureName;
  company: string;
  url?: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  /** Logro insignia que se muestra junto al cargo */
  highlight?: string;
  bullets: string[];
  stack: string[];
};

// Bullets curados con enfoque backend (del CV completo)
export const experience: Experience[] = [
  {
    company: "Perseal",
    figure: "phone",
    role: "Desarrollador Full Stack",
    location: "Lima, Perú",
    period: "ago 2026 — presente",
    current: true,
    bullets: [
      "Desarrollo full stack de aplicaciones web con NestJS en el backend y Next.js en el frontend.",
      "Aplicaciones móviles con React Native publicadas en Google Play Store.",
      "Integraciones de los sistemas con Odoo.",
    ],
    stack: ["NestJS", "Next.js", "React Native", "Odoo"],
  },
  {
    company: "QhatuPE",
    figure: "bag",
    url: "https://qhatupe.com",
    role: "Cofundador & Desarrollador Full Stack",
    location: "Lima, Perú",
    period: "2025 — presente",
    current: true,
    highlight: "+100 tiendas activas",
    bullets: [
      "Cofundé la plataforma SaaS que permite a emprendedores peruanos crear tiendas virtuales en minutos, con integración de WhatsApp, Yape, Plin y Culqi.",
      "Arquitecté el backend con NestJS y el frontend con Next.js: sistema de planes con pasarela de pagos, dominio personalizado y subdominios dinámicos por tienda.",
      "Más de 100 tiendas creadas, con clientes activos generando ventas reales a través de la plataforma.",
    ],
    stack: ["NestJS", "Next.js", "AWS"],
  },
  {
    company: "D&A Intelligent Solutions",
    figure: "cloud",
    role: "Desarrollador Full Stack",
    location: "Madrid, remoto",
    period: "ene 2025 — dic 2025",
    bullets: [
      "Servicios backend con integración de IA en NestJS, desplegados en AWS EC2 tras API Gateway.",
      "Funciones serverless con AWS Lambda para procesamiento de datos de IA y consultas asíncronas.",
      "Contenericé servicios con Docker (imágenes en ECR) e integré ECS con balanceo ALB.",
    ],
    stack: ["NestJS", "AWS Lambda", "Docker", "ECS"],
  },
  {
    company: "SYS & NET del Perú",
    figure: "pin",
    role: "Desarrollador Full Stack",
    location: "Lima, Perú",
    period: "nov 2023 — may 2026",
    bullets: [
      "Plataformas de monitoreo de flotas vehiculares con APIs REST en NestJS, desplegadas en EC2 y API Gateway.",
      "Procesamiento de datos GPS con NestJS y Spring Boot, incluyendo scripts de retransmisión en Python.",
      "WebSockets para monitoreo en tiempo real y arquitectura de almacenamiento distribuido en S3.",
    ],
    stack: ["NestJS", "Spring Boot", "Python", "AWS S3"],
  },
];

export const education = [
  {
    school: "Universidad Tecnológica del Perú",
    degree: "Bachiller en Ingeniería de Sistemas e Informática",
    period: "2018 — 2024",
  },
  {
    school: "Universidad Nacional de Ingeniería",
    degree: "Curso de Modelamiento de Datos",
    period: "ene 2022 — mar 2022",
  },
];

/* ─── Proyectos ───────────────────────────────────────────────────────────── */

export type Project = {
  figure: FigureName;
  name: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "Monitor S4",
    figure: "bell",
    description:
      "Sistema SaaS de gestión de alertas: análisis en tiempo real, integración de APIs de terceros y monitoreo continuo de vehículos con alertas inteligentes.",
    tags: ["NestJS", "WebSockets", "AWS"],
  },
  {
    name: "SIMTRA",
    figure: "bolt",
    description:
      "Monitoreo inteligente de transformadores eléctricos: alertas en tiempo real, detección temprana de fallos y optimización del mantenimiento preventivo.",
    tags: ["Tiempo real", "Alertas"],
  },
  {
    name: "Edispatch",
    figure: "truck",
    description: "Sistema de despacho y asignación inteligente de unidades en campo.",
    tags: ["Node.js", "PostgreSQL"],
  },
  {
    name: "Retranslator",
    figure: "antenna",
    description:
      "Retransmisión de tramas GPS entre plataformas de rastreo: protocolos, sockets y tolerancia a fallos.",
    tags: ["TCP/IP", "Node.js", "Microservicios"],
  },
  {
    name: "Ebeacons",
    figure: "beacon",
    description: "Telemetría de activos con beacons BLE y geocercas.",
    tags: ["IoT", "NestJS"],
  },
];

/* ─── Clientes ────────────────────────────────────────────────────────────── */

export type Client = {
  name: string;
  /** Razón social o nombre completo (se muestra pequeño) */
  fullName?: string;
  sector: string;
  service: string;
  tags: string[];
};

export const clients: Client[] = [
  {
    name: "Palomino Olivares & Asociados",
    fullName: "Abogados Consultores S. Civil de R.L.",
    sector: "legaltech & geoespacial",
    service:
      "CostaTech, plataforma legal para abogados, y una plataforma geoespacial de minas y predios con datos en GeoJSON.",
    tags: ["Next.js", "NestJS", "Docker"],
  },
  {
    name: "Satelitexa",
    fullName: "Satelital Exabyte E.I.R.L.",
    sector: "telemetría satelital",
    service:
      "Servicios de retransmisión GPS con arquitectura tolerante a caídas hacia OSINERGMIN, SUTRAN, Navitel y CarCool.",
    tags: ["Node.js", "TypeScript"],
  },
  {
    name: "Center GPS Perú",
    fullName: "Center GPS Perú S.A.C.",
    sector: "rastreo vehicular",
    service:
      "Retransmisión de tramas GPS en tiempo real con recuperación ante caídas, integrando OSINERGMIN, SUTRAN, Navitel y CarCool.",
    tags: ["Node.js", "TypeScript"],
  },
  {
    name: "CECOM",
    sector: "vigilancia en tiempo real",
    service:
      "Servicios backend en NestJS para vigilancia y monitoreo en tiempo real, con WebSockets y Apache Kafka sobre PostgreSQL.",
    tags: ["NestJS", "Kafka", "WebSockets"],
  },
  {
    name: "Total Chems",
    fullName: "TOTALCHEMS MINING SUPPORT PERU S.A.C.",
    sector: "soporte minero",
    service:
      "Plataforma de monitoreo de flotas: seguimiento GPS en vivo, gestión de eventos en tiempo real y servicios de transporte con confirmación de entrega.",
    tags: ["NestJS", "Next.js", "WebSockets", "PostgreSQL"],
  },
];
