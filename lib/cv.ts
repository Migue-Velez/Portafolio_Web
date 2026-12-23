// Todo el contenido del portafolio vive aquí. Para cambiar un texto, se cambia en este
// archivo y no en los componentes.

export const perfil = {
  nombre: "Miguel Ángel Vélez Martínez",
  nombreCorto: "Miguel Vélez",
  rol: "Ingeniero en Informática · Desarrollador Backend y Datos",
  ubicacion: "Caldas, Antioquia, Colombia",
  email: "miguevelez0307@gmail.com",
  github: "https://github.com/Migue-Velez",
  githubTexto: "github.com/Migue-Velez",
  linkedin: "https://www.linkedin.com/in/miguel-velez-martinez/",
  linkedinTexto: "linkedin.com/in/miguel-velez-martinez",
  gancho:
    "Diseño la lógica que hay detrás de una aplicación: APIs, bases de datos y reglas de negocio que mantienen los datos correctos, seguros y listos para usarse.",
  sobreMi: [
    "Soy Ingeniero en Informática de Unilasallista, enfocado en el desarrollo backend y en los datos: APIs REST, modelado de bases de datos, reglas de negocio en el servidor e integración con servicios externos.",
    "Trabajo con bases de datos relacionales y no relacionales: PostgreSQL y MongoDB en local, y Supabase, Firebase y Atlas en la nube. También limpio, transformo y migro datos: en CORANTIOQUIA depuré más de 45.000 registros con Power Query y migré más de 115 planes con scripts de Python.",
    "La carrera me dio además bases en redes, servidores, contenedores y nube, y puedo llevar una idea hasta el frontend cuando el producto lo necesita.",
    "Me identifica la clean architecture y una prioridad sencilla: que el sistema funcione correctamente para el cliente. Me apoyo en agentes de IA, y por eso reviso y pruebo todo lo que generan antes de dar mi aprobación.",
  ],
};

export const terminal = [
  { comando: "whoami", salida: "Miguel Ángel Vélez Martínez" },
  { comando: "cat rol.txt", salida: "Ingeniero en Informática · Desarrollador Backend y Datos" },
  {
    comando: "ls stack/",
    salida: "python  sql  typescript  javascript  next.js  postgresql  mongodb  supabase  firebase  docker",
  },
  { comando: "cat enfoque.txt", salida: "lógica clara, datos confiables y que funcione para el cliente" },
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
    nombre: "InvestFlow",
    tipo: "Proyecto propio · desplegado en Vercel",
    resumen:
      "Aplicación para seguir un portafolio de inversiones en dólares y pesos colombianos a partir de los extractos del bróker.",
    puntos: [
      "API REST en Go que valida el token JWT en cada petición; con la seguridad a nivel de fila (RLS) de PostgreSQL, cada usuario ve solo sus datos.",
      "Reglas de negocio en el servidor: una venta no supera lo que se tenía ese día y ningún saldo queda negativo.",
      "Precios y TRM desde APIs externas, con caché en la base de datos para no descargar dos veces lo mismo.",
      "Funciones SQL, transacciones, migraciones versionadas y un cierre diario programado.",
    ],
    stack: ["Go", "PostgreSQL", "Supabase", "Next.js", "TypeScript"],
  },
  {
    nombre: "Citea",
    tipo: "Proyecto en equipo · en desarrollo",
    resumen:
      "SaaS y marketplace de citas para barberías, peluquerías y spas: agenda, reservas y gestión del negocio, con cuatro roles.",
    puntos: [
      "Participé en las decisiones clave del modelo de datos en PostgreSQL, alineadas con la lógica del negocio.",
      "Monté la integración continua con GitHub Actions: tipos, linter, reglas de las migraciones y pruebas de seguridad por rol.",
      "Dejé el entorno local reproducible con Docker, separado de producción.",
    ],
    stack: ["PostgreSQL", "Supabase", "Docker", "GitHub Actions", "Next.js", "TypeScript"],
  },
];

type Habilidad = { grupo: string; items: string[]; nota?: string };

export const habilidades: Habilidad[] = [
  {
    grupo: "Backend",
    items: [
      "APIs REST",
      "Lógica de negocio",
      "Validación en servidor",
      "Autenticación JWT",
      "Control de acceso por rol",
      "Integración de APIs",
      "Tareas programadas",
      "Clean architecture",
    ],
  },
  {
    grupo: "Bases de datos",
    items: [
      "PostgreSQL",
      "SQL",
      "Modelado de datos",
      "Funciones y transacciones",
      "Migraciones",
      "MongoDB",
      "MongoDB Atlas",
      "Supabase",
      "Firebase",
    ],
    nota: "Relacionales y no relacionales, en local y en la nube.",
  },
  {
    grupo: "Datos y automatización",
    items: ["Python", "Limpieza y migración de datos", "Power Query (ETL)", "Power Automate", "Excel avanzado"],
  },
  {
    grupo: "Lenguajes y web",
    items: ["Python", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS"],
  },
  {
    grupo: "Infraestructura",
    items: ["Git · GitHub", "GitHub Actions", "Docker", "Kubernetes", "AWS S3", "Windows Server", "Linux Ubuntu"],
  },
  {
    grupo: "Agentes de IA",
    items: ["Claude", "ChatGPT", "Ingeniería de prompts y de contexto", "Spec-driven development", "Flujos agénticos", "MCP"],
  },
];

export const formacion = [
  {
    titulo: "Ingeniero en Informática",
    lugar: "Corporación Universitaria Unilasallista",
    fechas: "2022 – 2026",
    nota: "Graduado en noviembre de 2026.",
  },
  {
    titulo: "Python: de principiante a avanzado",
    lugar: "Udemy",
    fechas: "2025",
    nota: "Curso de junio a noviembre de 2025.",
  },
];

// Datos tomados de las resoluciones del Consejo Académico.
export const reconocimientos = [
  {
    valor: "4.5",
    unidad: "promedio acumulado de la carrera",
    titulo: "Honor al Mérito",
    detalle:
      "Distinción de grado de Ingeniería en Informática por excelente desempeño académico, sentido de pertenencia y calidad humana.",
    fecha: "Octubre de 2026",
    resolucion: "Resolución CA-1401",
  },
  {
    valor: "4.6",
    unidad: "promedio del año 2025",
    titulo: "Reconocimiento a la Excelencia Académica",
    detalle:
      "Por el mejor promedio del programa de Ingeniería en Informática en 2025. Se concede una vez al año a un estudiante por programa.",
    fecha: "Abril de 2026",
    resolucion: "Resolución CA-1360",
  },
];

export const idiomas = "Español nativo · Inglés intermedio-avanzado (conversacional)";
