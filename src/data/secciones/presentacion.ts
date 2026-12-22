// Quién soy: título de la página, rol, lema, "sobre mí" y los datos destacados.
// El título y la descripción también alimentan el SEO.
import type { PorIdioma, Presentacion } from '../tipos'

export const presentacion: PorIdioma<Presentacion> = {
  es: {
    titulo: 'Edgar Adrián Guzmán Vargas · Desarrollador .NET Senior · Backend, AWS y DevSecOps',
    descripcion: 'Desarrollador .NET Senior con más de 10 años de experiencia. Backend y APIs sobre AWS, pipelines CI/CD con análisis de seguridad, modernización hacia .NET e infraestructura como código con Terraform.',
    rol: 'Desarrollador .NET Senior · Backend, AWS y DevSecOps',
    lema: 'Más de 10 años desarrollando software. Trabajo con la IA como parte del equipo para explorar, prototipar y entregar más rápido; las reglas, la revisión y la validación las pongo yo.',
    sobreMi: 'Ingeniero de software con más de 10 años de trayectoria y Magíster en Ingeniería de Sistemas y Computación de la Universidad Nacional de Colombia. Soy desarrollador .NET Senior enfocado en backend, APIs REST e integración entre sistemas sobre AWS. Senté las bases de los pipelines CI/CD con análisis de seguridad (SAST, SCA y DAST) que hoy usa mi equipo, participo en la modernización de sistemas legados hacia .NET e impulso la adopción de infraestructura como código con Terraform.',
    ubicacion: 'Bogotá, Colombia · Trabajo remoto',
    datos: [
      { valor: '~5', unidad: 'min', texto: 'por despliegue en todos los servidores; antes eran publicaciones manuales desde Visual Studio' },
      { valor: 'CI/CD', unidad: 'seguro', texto: 'senté las bases de los pipelines con SonarQube, SCA y OWASP ZAP que hoy usa todo el equipo' },
      { valor: 'Magíster', unidad: '', texto: 'en Ingeniería de Sistemas y Computación · U. Nacional, 2026' },
      { valor: 'IA', unidad: 'aplicada', texto: 'prueba de concepto de resúmenes con agentes sobre AWS Step Functions y Python', ia: true },
    ],
  },
  en: {
    titulo: 'Edgar Adrián Guzmán Vargas · Senior .NET Developer · Backend, AWS and DevSecOps',
    descripcion: 'Senior .NET developer with 10+ years of experience. Backend and APIs on AWS, CI/CD pipelines with security testing, modernization to .NET and infrastructure as code with Terraform.',
    rol: 'Senior .NET Developer · Backend, AWS and DevSecOps',
    lema: '10+ years building software. I work with AI as part of the team to explore, prototype and ship faster; the rules, the review and the validation are mine.',
    sobreMi: 'Software engineer with 10+ years of experience and an MSc in Systems and Computer Engineering from the National University of Colombia. I am a senior .NET developer focused on backend, REST APIs and system integration on AWS. I laid the groundwork for the CI/CD pipelines with security testing (SAST, SCA and DAST) that my team uses today, I take part in modernizing legacy systems to .NET, and I drive the adoption of infrastructure as code with Terraform.',
    ubicacion: 'Bogotá, Colombia · Remote work',
    datos: [
      { valor: '~5', unidad: 'min', texto: 'per deployment across all servers; it used to be manual publishing from Visual Studio' },
      { valor: 'CI/CD', unidad: 'secure', texto: 'laid the groundwork for pipelines with SonarQube, SCA and OWASP ZAP that the whole team uses today' },
      { valor: 'MSc', unidad: '', texto: 'in Systems and Computer Engineering · National University of Colombia, 2026' },
      { valor: 'AI', unidad: 'applied', texto: 'summarization proof of concept with AI agents on AWS Step Functions and Python', ia: true },
    ],
  },
}
