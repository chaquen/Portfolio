// Freelance · 2015 – 2019
import type { Experiencia, PorIdioma } from '../../tipos'

export const freelance: PorIdioma<Experiencia> = {
  es: {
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
  en: {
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
}
