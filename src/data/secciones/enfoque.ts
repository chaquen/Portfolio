// Las cuatro tarjetas de "Enfoque": cómo trabajo.
import type { Enfoque, PorIdioma } from '../tipos'

export const enfoque: PorIdioma<Enfoque> = {
  es: {
    titulo: 'Enfoque',
    frase: '10 años de oficio, con la IA a mi favor: la uso para ir más rápido, no para pensar menos.',
    tarjetas: [
      { titulo: 'Modernización', texto: 'Propuse llevar un monolito en PHP a microservicios con .NET Core y migré un módulo central de .NET Framework a .NET.' },
      { titulo: 'La IA en mi flujo de trabajo', texto: 'La IA genera buena parte del código; yo defino las reglas, reviso y valido que funcione.', ia: true },
      { titulo: 'Agentes con LLM', texto: 'Implementé una prueba de concepto con agentes de IA y decidí persistir su estado en DynamoDB para auditoría y trazabilidad.', ia: true },
      { titulo: 'Equipo y entrega', texto: 'Coordino un equipo de 2 desarrolladores, reviso código, gestiono despliegues y doy mentoría a perfiles Junior y Semi-Senior.' },
    ],
  },
  en: {
    titulo: 'Approach',
    frase: '10 years of craft, with AI on my side: I use it to move faster, not to think less.',
    tarjetas: [
      { titulo: 'Modernization', texto: 'I proposed moving a PHP monolith to .NET Core microservices and migrated a core module from .NET Framework to .NET.' },
      { titulo: 'AI in my workflow', texto: 'AI writes much of the code; I set the rules, review it and check that it works.', ia: true },
      { titulo: 'LLM agents', texto: 'I built a proof of concept with AI agents and chose to persist its state in DynamoDB for auditing and traceability.', ia: true },
      { titulo: 'Team and delivery', texto: 'I coordinate a team of 2 developers, review code, manage deployments and mentor junior and mid-level developers.' },
    ],
  },
}
