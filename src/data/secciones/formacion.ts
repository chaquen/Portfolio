// Educación, cursos, certificaciones e idiomas. Del más reciente al más antiguo.
import type { Formacion, PorIdioma } from '../tipos'

export const formacion: PorIdioma<Formacion> = {
  es: {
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
  en: {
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
}
