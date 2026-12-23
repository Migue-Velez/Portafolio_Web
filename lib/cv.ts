// Todo el contenido del portafolio vive aquí. Para cambiar un texto, se cambia en este
// archivo y no en los componentes.

export const perfil = {
  nombre: "Miguel Ángel Vélez Martínez",
  nombreCorto: "Miguel Vélez",
  rol: "Ingeniero en Informática · Desarrollador Full Stack",
  ubicacion: "Caldas, Antioquia, Colombia",
  email: "miguevelez0307@gmail.com",
  github: "https://github.com/Migue-Velez",
  githubTexto: "github.com/Migue-Velez",
  linkedin: "https://www.linkedin.com/in/miguel-velez-martinez/",
  linkedinTexto: "linkedin.com/in/miguel-velez-martinez",
  gancho:
    "Construyo software de punta a punta apoyado en agentes de IA: desde la lógica y los datos del backend hasta una interfaz que la gente entiende.",
  sobreMi: [
    "Soy Ingeniero en Informática de Unilasallista y desarrollo software full stack. Apoyado en agentes de IA, llevo un producto desde la lógica y las conexiones del backend hasta las peticiones del frontend y una UI/UX cuidada.",
    "Me muevo con la misma soltura en bases de datos relacionales y no relacionales: PostgreSQL y MongoDB en local, y Supabase, Firebase y Atlas en la nube.",
    "Me identifica la clean architecture y una prioridad sencilla: que el sistema funcione correctamente para el cliente. Por eso reviso y pruebo todo lo que generan los agentes antes de dar mi aprobación.",
  ],
};

export const terminal = [
  { comando: "whoami", salida: "Miguel Ángel Vélez Martínez" },
  { comando: "cat rol.txt", salida: "Ingeniero en Informática · Desarrollador Full Stack" },
  {
    comando: "ls stack/",
    salida: "html  css  javascript  typescript  next.js  python  postgresql  mongodb  supabase  firebase  docker",
  },
  { comando: "cat enfoque.txt", salida: "clean architecture + agentes de IA, y que funcione para el cliente" },
];

type Logro = { valor: string; titulo: string; detalle: string; herramienta: string };

type Experiencia = {
  cargo: string;
  lugar: string;
  fechas: string;
  resumen?: string;
  logros?: Logro[];
  puntos?: string[];
};

export const experiencia: Experiencia[] = [
  {
    cargo: "Practicante · Oficina de Control Interno",
    lugar: "CORANTIOQUIA, Medellín",
    fechas: "Ene 2026 – Jun 2026",
    resumen:
      "Seis meses automatizando el seguimiento y ordenando los datos de la oficina. Esto fue lo que dejé funcionando:",
    logros: [
      {
        valor: "115+",
        titulo: "planes de mejoramiento migrados",
        detalle:
          "Los llevé al aplicativo MEJORA (MEGAPPS – MEGATESO), limpiando los datos y consolidando las plantillas en Excel.",
        herramienta: "Python",
      },
      {
        valor: "45.000+",
        titulo: "registros depurados",
        detalle:
          "Depuré y analicé las bases de datos institucionales que alimentaron el Informe de Evaluación a Dependencias.",
        herramienta: "Power Query",
      },
      {
        valor: "9",
        titulo: "alertas semestrales automatizadas",
        detalle:
          "El seguimiento del Plan de Acción dejó de depender del envío manual de cada alerta.",
        herramienta: "Power Automate",
      },
      {
        valor: "10",
        titulo: "requerimientos de auditoría a tiempo",
        detalle:
          "Organicé y cargué las evidencias de la Auditoría Financiera 2025 de la Contraloría General de la República, dentro de los plazos.",
        herramienta: "Auditoría 2025",
      },
    ],
  },
  {
    cargo: "Monitor académico de Ciencias Básicas",
    lugar: "Corporación Universitaria Unilasallista, Caldas",
    fechas: "Feb 2023 – Nov 2023",
    puntos: [
      "Acompañé a estudiantes en matemáticas, álgebra, cálculo y geometría.",
      "Expliqué conceptos y resolví problemas paso a paso, adaptando la explicación a cada estudiante.",
    ],
  },
];

// Pendiente: demo de cómo funciona cada proyecto.
export const proyectos = [
  {
    nombre: "Citea",
    resumen:
      "SaaS y marketplace de citas para barberías, peluquerías y spas: agenda, reservas y gestión del negocio.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    nombre: "InvestFlow",
    resumen:
      "Aplicación para seguir un portafolio de inversiones en dólares y pesos colombianos a partir de los extractos del bróker.",
    stack: ["Next.js", "TypeScript", "Go", "Supabase", "Vercel"],
  },
];

type Habilidad = { grupo: string; items: string[]; nota?: string; ancho?: boolean };

export const habilidades: Habilidad[] = [
  {
    grupo: "Desarrollo web",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "Next.js", "APIs REST", "UI/UX", "Clean architecture"],
    ancho: true,
  },
  {
    grupo: "Bases de datos",
    items: ["PostgreSQL", "SQL", "MongoDB", "Supabase", "Firebase", "MongoDB Atlas"],
    nota: "Relacionales y no relacionales, en local y en la nube.",
  },
  {
    grupo: "Python y automatización",
    items: ["Python", "Automatización de procesos y datos", "Power Automate", "Power Query", "Excel avanzado"],
  },
  {
    grupo: "Agentes de IA",
    items: ["Claude", "ChatGPT", "Ingeniería de prompts y de contexto", "Spec-driven development", "Flujos agénticos", "MCP"],
  },
  {
    grupo: "Infraestructura",
    items: ["Git · GitHub", "Docker", "Kubernetes", "AWS S3", "Windows Server", "Linux Ubuntu"],
  },
];

export const formacion = [
  {
    titulo: "Ingeniero en Informática",
    lugar: "Corporación Universitaria Unilasallista",
    fechas: "2022 – 2026",
    nota: "Honor al Mérito, con promedio acumulado de 4.5, y Reconocimiento a la Excelencia Académica por el mejor promedio del programa en 2025 (4.6).",
  },
  {
    titulo: "Python: de principiante a avanzado",
    lugar: "Udemy",
    fechas: "2025",
    nota: "",
  },
];

export const idiomas = "Español nativo · Inglés intermedio-avanzado (conversacional)";
