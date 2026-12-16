// Habilidades por capas, de abajo hacia arriba, igual que en la maqueta del fondo.
import type { Habilidades, PorIdioma } from '../tipos'

// Listas que no se traducen: se comparten entre los dos idiomas.
const backend = ['C# / .NET Core', '.NET Framework', 'Python', 'Node.js', 'TypeScript', 'PHP (Laravel)', 'Docker', 'CI/CD (Azure DevOps, GitLab CI, Jenkins)', 'Terraform', 'Git']
const datos = ['SQL Server', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB', 'AWS SQS', 'SNS', 'EventBridge', 'Step Functions']

export const habilidades: PorIdioma<Habilidades> = {
  es: {
    titulo: 'Habilidades',
    nota: 'cada capa del plano es un grupo',
    capa: 'Capa',
    tambien: 'También',
    capas: [
      { nombre: 'Backend y entrega', items: backend },
      { nombre: 'Datos e integración', items: [...datos, 'Mensajería asíncrona'] },
      { nombre: 'Seguridad', items: ['OWASP', 'SAST (SonarQube)', 'SCA', 'DAST (OWASP ZAP)', 'Login federado'] },
      { nombre: 'Arquitectura', items: ['Microservicios', 'Orientada a eventos', 'Hexagonal', 'APIs REST', 'Patrones de diseño'] },
      { nombre: 'IA · agentes', items: ['Modelos de lenguaje (LLM)', 'Arquitecturas agénticas', 'AWS Step Functions', 'Pruebas de concepto'] },
    ],
    otras: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Scrum', 'Kanban', 'Pruebas unitarias', 'Mentoría'],
  },
  en: {
    titulo: 'Skills',
    nota: 'each layer of the drawing is a group',
    capa: 'Layer',
    tambien: 'Also',
    capas: [
      { nombre: 'Backend & delivery', items: backend },
      { nombre: 'Data & integration', items: [...datos, 'Async messaging'] },
      { nombre: 'Security', items: ['OWASP', 'SAST (SonarQube)', 'SCA', 'DAST (OWASP ZAP)', 'Federated login'] },
      { nombre: 'Architecture', items: ['Microservices', 'Event-driven', 'Hexagonal', 'REST APIs', 'Design patterns'] },
      { nombre: 'AI · agents', items: ['Large language models (LLM)', 'Agentic architectures', 'AWS Step Functions', 'Proofs of concept'] },
    ],
    otras: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Scrum', 'Kanban', 'Unit testing', 'Mentoring'],
  },
}
