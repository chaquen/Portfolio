// RGC Activa · 2021 – hoy (empleo actual)
import type { Experiencia, PorIdioma } from '../../tipos'

export const rgcActiva: PorIdioma<Experiencia> = {
  es: {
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
      'Lógica de negocio para otro país: Adapté la aplicación base y su lógica de negocio para operar en otro país, en un equipo de 3 (2 desarrolladores .NET y 1 DBA).',
      'I+D en IA: Implementé una prueba de concepto de resúmenes con agentes de IA (AWS Step Functions y Python) según la arquitectura definida: separé los agentes e integré APIs externas. Como el flujo no guardaba estado y CloudWatch solo daba logs, decidí persistir en DynamoDB para auditoría y trazabilidad.',
    ],
  },
  en: {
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
      'Business logic for another country: Adapted the core application and its business logic to operate in another country, in a team of 3 (2 .NET developers and 1 DBA).',
      'AI R&D: Built a summarization proof of concept with AI agents (AWS Step Functions and Python) following the defined architecture: split the agents and integrated external APIs. Since the workflow kept no state and CloudWatch only gave logs, I chose to persist it in DynamoDB for auditing and traceability.',
    ],
  },
}
