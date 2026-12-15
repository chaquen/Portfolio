// Todo el contenido del sitio sale de aquí. Fuente: CV 2026.
// El sitio resalta la experiencia (10+ años) y el uso de la IA a favor del trabajo.
export type Idioma = 'es' | 'en'

export const usuarioGithub = 'chaquen'

// Si algún repo tiene este topic en GitHub, solo se muestran los que lo tengan.
export const topicPortafolio = 'portafolio'

// Repos que nunca se muestran en la sección de proyectos.
export const reposExcluidos = ['chaquen', 'Portfolio']

// Dirección pública del sitio: se usa en canonical, hreflang, sitemap y llms.txt.
export const sitioUrl = 'https://portfolio-adrian-guzman-s-projects.vercel.app'

export const rutas: Record<Idioma, string> = { es: '/', en: '/en/' }

export const enlaces = {
  linkedin: 'https://www.linkedin.com/in/eaguzmanv',
  github: 'https://github.com/chaquen',
}

export const nombre = 'Edgar Adrián Guzmán Vargas'
export const anioInicio = 2015

type Dato = { valor: string; unidad: string; texto: string; ia?: boolean }
type TarjetaEnfoque = { titulo: string; texto: string; ia?: boolean }
export type Experiencia = {
  cargo: string
  empresa: string
  lugar: string
  inicio: number
  fin: number | null // null = actual
  resumen: string
  logros: string[]
}
type Capa = { nombre: string; items: string[] }
type Hito = { anio: string; texto: string }

export type Contenido = {
  nav: { enfoque: string; experiencia: string; habilidades: string; proyectos: string; formacion: string; contacto: string }
  saltar: string
  menu: string
  idioma: string
  titulo: string
  descripcion: string
  ceja: string
  rol: string
  lema: string
  sobreMi: string
  ubicacion: string
  datos: Dato[]
  enfoque: { titulo: string; frase: string; tarjetas: TarjetaEnfoque[] }
  experiencia: { titulo: string; escala: string; actual: string; hoy: string; verLogros: string; cota: string; items: Experiencia[] }
  habilidades: { titulo: string; nota: string; capa: string; tambien: string; capas: Capa[]; otras: string[] }
  proyectos: { titulo: string; nota: string; intro: string; verCodigo: string; verSitio: string; cargando: string; error: string; verTodos: string; actualizado: string; meses: string[] }
  formacion: { titulo: string; educacionTitulo: string; educacion: Hito[]; certificacionesTitulo: string; certificaciones: Hito[]; idiomasTitulo: string; idiomas: string }
  contacto: { titulo: string; texto: string; boton: string }
  cajetin: { autor: string; oficio: string; oficioValor: string; escala: string }
  pie: string
}

// Las capas van de abajo hacia arriba, igual que en la maqueta del fondo.
const capasComunes = {
  backend: ['C# / .NET Core', '.NET Framework', 'Python', 'Node.js', 'TypeScript', 'PHP (Laravel)', 'Docker', 'CI/CD (Azure DevOps, GitLab CI, Jenkins)', 'Terraform', 'Git'],
  datos: ['SQL Server', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB', 'AWS SQS', 'SNS', 'EventBridge', 'Step Functions'],
}

export const contenido: Record<Idioma, Contenido> = {
  es: {
    nav: { enfoque: 'Enfoque', experiencia: 'Experiencia', habilidades: 'Habilidades', proyectos: 'Proyectos', formacion: 'Formación', contacto: 'Contacto' },
    saltar: 'Saltar al contenido',
    menu: 'Menú',
    idioma: 'Idioma',
    titulo: 'Edgar Adrián Guzmán Vargas · Desarrollador .NET Senior · Backend, AWS y DevSecOps',
    descripcion: 'Desarrollador .NET Senior con más de 10 años de experiencia. Backend y APIs sobre AWS, pipelines CI/CD con análisis de seguridad, modernización hacia .NET e infraestructura como código con Terraform.',
    ceja: 'Plano Nº 01 · Ingeniería de software',
    rol: 'Desarrollador .NET Senior · Backend, AWS y DevSecOps',
    lema: 'Más de 10 años desarrollando software. Trabajo con la IA como parte del equipo para explorar, prototipar y entregar más rápido; las reglas, la revisión y la validación las pongo yo.',
    sobreMi: 'Ingeniero de software con más de 10 años de trayectoria y Magíster en Ingeniería de Sistemas y Computación de la Universidad Nacional de Colombia. Soy desarrollador .NET Senior enfocado en backend, APIs REST e integración entre sistemas sobre AWS. Senté las bases de los pipelines CI/CD con análisis de seguridad (SAST, SCA y DAST) que hoy usa mi equipo, participo en la modernización de sistemas legados hacia .NET e impulso la adopción de infraestructura como código con Terraform.',
    ubicacion: 'Bogotá, Colombia',
    datos: [
      { valor: '10+', unidad: 'años', texto: 'desarrollando software, de 2015 a hoy' },
      { valor: 'CI/CD', unidad: 'seguro', texto: 'senté las bases de los pipelines con SonarQube, SCA y OWASP ZAP que hoy usa todo el equipo' },
      { valor: 'Magíster', unidad: '', texto: 'en Ingeniería de Sistemas y Computación · U. Nacional, 2026' },
      { valor: 'IA', unidad: 'aplicada', texto: 'prueba de concepto de resúmenes con agentes sobre AWS Step Functions y Python', ia: true },
    ],
    enfoque: {
      titulo: 'Enfoque',
      frase: '10 años de oficio, con la IA a mi favor: la uso para ir más rápido, no para pensar menos.',
      tarjetas: [
        { titulo: 'Modernización', texto: 'Propuse llevar un monolito en PHP a microservicios con .NET Core y migré un módulo central de .NET Framework a .NET.' },
        { titulo: 'La IA en mi flujo de trabajo', texto: 'La IA genera buena parte del código; yo defino las reglas, reviso y valido que funcione.', ia: true },
        { titulo: 'Agentes con LLM', texto: 'Implementé una prueba de concepto con agentes de IA y decidí persistir su estado en DynamoDB para auditoría y trazabilidad.', ia: true },
        { titulo: 'Equipo y entrega', texto: 'Coordino un equipo de 2 desarrolladores, reviso código, gestiono despliegues y doy mentoría a perfiles Junior y Semi-Senior.' },
      ],
    },
    experiencia: {
      titulo: 'Experiencia',
      escala: 'escala: 1 columna = 1 año',
      actual: 'Actual',
      hoy: 'Hoy',
      verLogros: 'Ver logros',
      cota: '10+ años de oficio',
      items: [
        {
          cargo: 'Desarrollador Junior',
          empresa: 'Freelance',
          lugar: 'Bogotá',
          inicio: 2015,
          fin: 2019,
          resumen: 'Aplicaciones web a la medida, del requerimiento al despliegue.',
          logros: [
            'Desarrollé aplicaciones web para clientes finales, desde el levantamiento de requerimientos hasta el despliegue, entre ellas integraciones con APIs de criptomonedas y con datos de SECOP, y un sistema de registro de ganado.',
            'Administré sitios WordPress.',
          ],
        },
        {
          cargo: 'Desarrollador de software',
          empresa: 'Big Pass',
          lugar: 'Bogotá',
          inicio: 2019,
          fin: 2021,
          resumen: 'Propuse llevar un monolito en PHP a microservicios con .NET Core.',
          logros: [
            'Migración de arquitectura: Propuse llevar la aplicación monolítica en PHP hacia microservicios con .NET Core y participé en la migración, de la que salieron los primeros servicios, entre ellos el de pagos.',
            'Soporte y optimización: Di soporte al CRM interno de la empresa y optimicé procesos lentos: identifiqué los cuellos de botella, agregué registros (logs) para medirlos y fui mejorando su rendimiento.',
          ],
        },
        {
          cargo: 'Desarrollador .NET Senior',
          empresa: 'RGC Activa',
          lugar: 'Bogotá',
          inicio: 2021,
          fin: null,
          resumen: 'Ascendido por concurso interno desde Desarrollador .NET Semi-Senior (2021). Seguridad en CI/CD · Modernización · Nube e IaC · Liderazgo técnico · I+D en IA.',
          logros: [
            'Integración y mensajería: Participé en la migración del sistema de reportes de MSMQ a AWS SQS. Implementé desde cero tareas programadas con EventBridge y un flujo con Step Functions para una prueba de concepto de IA.',
            'Seguridad aplicada (DevSecOps): Senté las bases de los pipelines CI/CD con SAST (SonarQube), SCA y DAST (OWASP ZAP) desde mi trabajo de maestría: evalué Jenkins y GitLab y diseñé un piloto en 4 proyectos core (.NET 8, .NET Core 3 y .NET Framework) que hoy el equipo extendió a todos los proyectos en Azure DevOps. Los despliegues pasaron de publicaciones manuales desde Visual Studio, que dejaban servidores sin actualizar, a unos 5 minutos en todos los servidores. Implementé login federado.',
            'Modernización de sistemas: Migré un módulo central del negocio de .NET Framework a .NET, con su lógica en una API nueva y funciones AWS Lambda, según la arquitectura definida. Participé en el primer paso para llevar la sesión de IIS a Redis, que permitió balancear carga y publicar sin cortar la sesión.',
            'Nube y despliegue continuo: Desarrollo servicios en AWS y en algunos casos los diseño; implementé servicios en GCP para el plan de recuperación ante desastres (DRP). Impulso la adopción de Terraform, que el equipo no manejaba: defino las reglas y valido el código con el que hoy se crean servicios y funciones Lambda.',
            'Liderazgo técnico: Coordino un equipo de 2 desarrolladores, reviso código (pull requests), gestiono despliegues y doy mentoría a perfiles Junior y Semi-Senior. Llevo las definiciones de arquitectura a planes de implementación: acoto el alcance y defino reglas técnicas para las migraciones y tareas del equipo.',
            'Adaptación a otro país: Adapté la aplicación base y su lógica de negocio para operar en otro país, en un equipo de 3 (2 desarrolladores .NET y 1 DBA).',
            'I+D en IA: Implementé una prueba de concepto de resúmenes con agentes de IA (AWS Step Functions y Python) según la arquitectura definida: separé los agentes e integré APIs externas. Como el flujo no guardaba estado y CloudWatch solo daba logs, decidí persistir en DynamoDB para auditoría y trazabilidad.',
          ],
        },
      ],
    },
    habilidades: {
      titulo: 'Habilidades',
      nota: 'cada capa del plano es un grupo',
      capa: 'Capa',
      tambien: 'También',
      capas: [
        { nombre: 'Backend y entrega', items: capasComunes.backend },
        { nombre: 'Datos e integración', items: [...capasComunes.datos, 'Mensajería asíncrona'] },
        { nombre: 'Seguridad', items: ['OWASP', 'SAST (SonarQube)', 'SCA', 'DAST (OWASP ZAP)', 'Login federado'] },
        { nombre: 'Arquitectura', items: ['Microservicios', 'Orientada a eventos', 'Hexagonal', 'APIs REST', 'Patrones de diseño'] },
        { nombre: 'IA · agentes', items: ['Modelos de lenguaje (LLM)', 'Arquitecturas agénticas', 'AWS Step Functions', 'Pruebas de concepto'] },
      ],
      otras: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Scrum', 'Kanban', 'Pruebas unitarias', 'Mentoría'],
    },
    proyectos: {
      titulo: 'Proyectos',
      nota: 'en vivo desde github.com/chaquen',
      intro: 'Proyectos personales donde exploro arquitectura, datos e IA. Esta lista se actualiza sola desde GitHub.',
      verCodigo: 'Ver código',
      verSitio: 'Ver sitio',
      cargando: 'Cargando proyectos desde GitHub…',
      error: 'No pude cargar los proyectos en este momento.',
      verTodos: 'Ver todos mis repositorios en GitHub',
      actualizado: 'Actualizado',
      meses: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    },
    formacion: {
      titulo: 'Formación',
      educacionTitulo: 'Educación',
      educacion: [
        { anio: '2026', texto: 'Magíster en Ingeniería de Sistemas y Computación — Universidad Nacional de Colombia' },
        { anio: '2022', texto: 'Ingeniería de Sistemas — Fundación Universitaria del Área Andina' },
        { anio: '2016', texto: 'Especialización Técnica en Aplicaciones Móviles — SENA' },
        { anio: '2015', texto: 'Tecnología en Análisis y Desarrollo de Sistemas de Información — SENA' },
      ],
      certificacionesTitulo: 'Cursos y certificaciones',
      certificaciones: [
        { anio: '2026', texto: 'Fundamentos de Construcción de Agentes — Universidad de los Andes' },
        { anio: '2025', texto: 'Diplomado: DevOps, Arquitectura a Gran Escala y Transformación Digital — U. Nacional' },
        { anio: '2024', texto: 'Diplomado: Agilismo, Cloud Computing y Procesos de Negocio — U. Nacional' },
        { anio: '2023', texto: 'AWS Certified Cloud Practitioner' },
        { anio: '—', texto: 'Microsoft Certified: Programming in HTML5 with JavaScript & CSS3' },
      ],
      idiomasTitulo: 'Idiomas',
      idiomas: 'Español (nativo) · Inglés (B1)',
    },
    contacto: {
      titulo: 'Contacto',
      texto: '¿Tienes un proyecto o una oportunidad en mente?',
      boton: 'Escríbeme por LinkedIn',
    },
    cajetin: { autor: 'Autor', oficio: 'Oficio', oficioValor: '10+ años · IA', escala: 'Escala' },
    pie: 'Hecho con React y Vite.',
  },
  en: {
    nav: { enfoque: 'Approach', experiencia: 'Experience', habilidades: 'Skills', proyectos: 'Projects', formacion: 'Education', contacto: 'Contact' },
    saltar: 'Skip to content',
    menu: 'Menu',
    idioma: 'Language',
    titulo: 'Edgar Adrián Guzmán Vargas · Senior .NET Developer · Backend, AWS and DevSecOps',
    descripcion: 'Senior .NET developer with 10+ years of experience. Backend and APIs on AWS, CI/CD pipelines with security testing, modernization to .NET and infrastructure as code with Terraform.',
    ceja: 'Drawing Nº 01 · Software engineering',
    rol: 'Senior .NET Developer · Backend, AWS and DevSecOps',
    lema: '10+ years building software. I work with AI as part of the team to explore, prototype and ship faster; the rules, the review and the validation are mine.',
    sobreMi: 'Software engineer with 10+ years of experience and an MSc in Systems and Computer Engineering from the National University of Colombia. I am a senior .NET developer focused on backend, REST APIs and system integration on AWS. I laid the groundwork for the CI/CD pipelines with security testing (SAST, SCA and DAST) that my team uses today, I take part in modernizing legacy systems to .NET, and I drive the adoption of infrastructure as code with Terraform.',
    ubicacion: 'Bogotá, Colombia',
    datos: [
      { valor: '10+', unidad: 'years', texto: 'building software, from 2015 to today' },
      { valor: 'CI/CD', unidad: 'secure', texto: 'laid the groundwork for pipelines with SonarQube, SCA and OWASP ZAP that the whole team uses today' },
      { valor: 'MSc', unidad: '', texto: 'in Systems and Computer Engineering · National University of Colombia, 2026' },
      { valor: 'AI', unidad: 'applied', texto: 'summarization proof of concept with AI agents on AWS Step Functions and Python', ia: true },
    ],
    enfoque: {
      titulo: 'Approach',
      frase: '10 years of craft, with AI on my side: I use it to move faster, not to think less.',
      tarjetas: [
        { titulo: 'Modernization', texto: 'I proposed moving a PHP monolith to .NET Core microservices and migrated a core module from .NET Framework to .NET.' },
        { titulo: 'AI in my workflow', texto: 'AI writes much of the code; I set the rules, review it and check that it works.', ia: true },
        { titulo: 'LLM agents', texto: 'I built a proof of concept with AI agents and chose to persist its state in DynamoDB for auditing and traceability.', ia: true },
        { titulo: 'Team and delivery', texto: 'I coordinate a team of 2 developers, review code, manage deployments and mentor junior and mid-level developers.' },
      ],
    },
    experiencia: {
      titulo: 'Experience',
      escala: 'scale: 1 column = 1 year',
      actual: 'Current',
      hoy: 'Today',
      verLogros: 'See highlights',
      cota: '10+ years of craft',
      items: [
        {
          cargo: 'Junior Developer',
          empresa: 'Freelance',
          lugar: 'Bogotá',
          inicio: 2015,
          fin: 2019,
          resumen: 'Custom web applications, from requirements to deployment.',
          logros: [
            'Built web applications for end clients, from requirements gathering to deployment, including integrations with cryptocurrency APIs and with SECOP public procurement data, and a cattle registry system.',
            'Managed WordPress sites.',
          ],
        },
        {
          cargo: 'Software Developer',
          empresa: 'Big Pass',
          lugar: 'Bogotá',
          inicio: 2019,
          fin: 2021,
          resumen: 'Proposed moving a PHP monolith to .NET Core microservices.',
          logros: [
            'Architecture migration: Proposed moving the monolithic PHP application to .NET Core microservices and took part in the migration, which produced the first services, including payments.',
            "Support and optimization: Supported the company's internal CRM and sped up slow processes: found the bottlenecks, added logs to measure them and improved their performance.",
          ],
        },
        {
          cargo: 'Senior .NET Developer',
          empresa: 'RGC Activa',
          lugar: 'Bogotá',
          inicio: 2021,
          fin: null,
          resumen: 'Promoted from mid-level .NET developer through an internal competition (2021). CI/CD security · Modernization · Cloud and IaC · Technical leadership · AI R&D.',
          logros: [
            'Integration and messaging: Took part in migrating the reporting system from MSMQ to AWS SQS. Built from scratch scheduled jobs with EventBridge and a Step Functions workflow for an AI proof of concept.',
            'Applied security (DevSecOps): Laid the groundwork for CI/CD pipelines with SAST (SonarQube), SCA and DAST (OWASP ZAP) from my master\'s work: evaluated Jenkins and GitLab and designed a pilot on 4 core projects (.NET 8, .NET Core 3 and .NET Framework) that the team has since extended to every project on Azure DevOps. Deployments went from manual publishing from Visual Studio, which left servers out of date, to about 5 minutes across all servers. Implemented federated login.',
            'Systems modernization: Migrated a core business module from .NET Framework to .NET, moving its logic to a new API and AWS Lambda functions, following the defined architecture. Took part in the first step of moving the IIS session to Redis, which enabled load balancing and releases without dropping sessions.',
            'Cloud and continuous delivery: Build services on AWS and design some of them; implemented services on GCP for the disaster recovery plan (DRP). Drive the adoption of Terraform, which the team did not use: I set the rules and validate the code that now creates services and Lambda functions.',
            'Technical leadership: Coordinate a team of 2 developers, review code (pull requests), manage deployments and mentor junior and mid-level developers. Turn architecture definitions into implementation plans: I narrow the scope and set technical rules for the team\'s migrations and tasks.',
            'Adaptation for another country: Adapted the core application and its business logic to operate in another country, in a team of 3 (2 .NET developers and 1 DBA).',
            'AI R&D: Built a summarization proof of concept with AI agents (AWS Step Functions and Python) following the defined architecture: split the agents and integrated external APIs. Since the workflow kept no state and CloudWatch only gave logs, I chose to persist it in DynamoDB for auditing and traceability.',
          ],
        },
      ],
    },
    habilidades: {
      titulo: 'Skills',
      nota: 'each layer of the drawing is a group',
      capa: 'Layer',
      tambien: 'Also',
      capas: [
        { nombre: 'Backend & delivery', items: capasComunes.backend },
        { nombre: 'Data & integration', items: [...capasComunes.datos, 'Async messaging'] },
        { nombre: 'Security', items: ['OWASP', 'SAST (SonarQube)', 'SCA', 'DAST (OWASP ZAP)', 'Federated login'] },
        { nombre: 'Architecture', items: ['Microservices', 'Event-driven', 'Hexagonal', 'REST APIs', 'Design patterns'] },
        { nombre: 'AI · agents', items: ['Large language models (LLM)', 'Agentic architectures', 'AWS Step Functions', 'Proofs of concept'] },
      ],
      otras: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Scrum', 'Kanban', 'Unit testing', 'Mentoring'],
    },
    proyectos: {
      titulo: 'Projects',
      nota: 'live from github.com/chaquen',
      intro: 'Personal projects where I explore architecture, data and AI. This list updates itself from GitHub.',
      verCodigo: 'View code',
      verSitio: 'View site',
      cargando: 'Loading projects from GitHub…',
      error: 'I could not load the projects right now.',
      verTodos: 'See all my repositories on GitHub',
      actualizado: 'Updated',
      meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    formacion: {
      titulo: 'Education',
      educacionTitulo: 'Degrees',
      educacion: [
        { anio: '2026', texto: 'MSc in Systems and Computer Engineering — National University of Colombia' },
        { anio: '2022', texto: 'BSc in Systems Engineering — Fundación Universitaria del Área Andina' },
        { anio: '2016', texto: 'Technical Specialization in Mobile Applications — SENA' },
        { anio: '2015', texto: 'Technologist in Information Systems Analysis and Development — SENA' },
      ],
      certificacionesTitulo: 'Courses and certifications',
      certificaciones: [
        { anio: '2026', texto: 'Foundations of Building Agents — Universidad de los Andes' },
        { anio: '2025', texto: 'Diploma: DevOps, Large-Scale Architecture and Digital Transformation — National University of Colombia' },
        { anio: '2024', texto: 'Diploma: Agile, Cloud Computing and Business Processes — National University of Colombia' },
        { anio: '2023', texto: 'AWS Certified Cloud Practitioner' },
        { anio: '—', texto: 'Microsoft Certified: Programming in HTML5 with JavaScript & CSS3' },
      ],
      idiomasTitulo: 'Languages',
      idiomas: 'Spanish (native) · English (B1)',
    },
    contacto: {
      titulo: 'Contact',
      texto: 'Have a project or an opportunity in mind?',
      boton: 'Message me on LinkedIn',
    },
    cajetin: { autor: 'Author', oficio: 'Craft', oficioValor: '10+ years · AI', escala: 'Scale' },
    pie: 'Built with React and Vite.',
  },
}
