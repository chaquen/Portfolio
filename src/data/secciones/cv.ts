// Textos propios de la hoja de vida en PDF (vienen de la v3): titular, perfil y habilidades.
// La experiencia, la educación, los cursos y los idiomas salen de las demás secciones.
// No escribas aquí teléfono, correo ni ciudad: este repositorio es público (ver docs/adr/0003).
import type { Cv } from '../tipos'

export const cv: Cv = {
  titular: ['Senior Backend Developer (.NET)', 'Magíster en Ingeniería de Sistemas'],
  perfil: 'Ingeniero de Sistemas y Magíster en Ingeniería de Sistemas y Computación (Universidad Nacional de Colombia) con 10 años en desarrollo de software. Desarrollador .NET Senior enfocado en backend, APIs REST e integración entre sistemas sobre AWS. Experiencia en seguridad aplicada (pipelines CI/CD con SAST, SCA y DAST), modernización de sistemas legados hacia .NET, servicios serverless y contenedores Docker, e infraestructura como código con Terraform.',
  habilidades: [
    'Backend y APIs: .NET Core/Framework, C#, PHP (Laravel), Python, Node.js. APIs RESTful, microservicios, arquitectura hexagonal.',
    'Integración y mensajería: AWS SQS, SNS, EventBridge, Step Functions; RabbitMQ (prueba de concepto); Kafka (formación académica).',
    'Seguridad: OWASP, SAST (SonarQube), SCA, DAST (OWASP ZAP) en CI/CD, remediación de vulnerabilidades, login federado.',
    'Nube y DevOps: AWS (Lambda, S3, API Gateway, ECR, CloudWatch), GCP, Docker, CI/CD (Azure DevOps, GitLab CI, Jenkins), Terraform, AWS CDK. Kubernetes (formación académica).',
    'Bases de datos (SQL/NoSQL): SQL Server (procedimientos almacenados, optimización de consultas), MySQL, MongoDB, Redis.',
    'Frontend: React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3 (SASS/LESS), Bootstrap.',
    'IA: Modelos de lenguaje (LLM), arquitecturas agénticas, prototipado (PoC).',
    'Prácticas: Scrum, Kanban, Git (GitFlow), pruebas unitarias, patrones de diseño.',
  ],
}
