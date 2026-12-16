// Big Pass · 2019 – 2021
import type { Experiencia, PorIdioma } from '../../tipos'

export const bigPass: PorIdioma<Experiencia> = {
  es: {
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
  en: {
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
}
