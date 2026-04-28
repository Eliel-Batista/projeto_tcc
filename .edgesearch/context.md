# Project Context Bank

> Arquivo gerado automaticamente pelo EdgeSearch. Não delete manualmente.
> Última atualização: 2026-04-28

## Visão Geral do Projeto

- **Nome:** SIAOA
- **Objetivo:** Sistema de Informação e Acompanhamento de Orientações Acadêmicas (TCC)
- **Stack principal:** Java Spring Boot (backend) + React + TypeScript + Vite (frontend)
- **Banco de dados:** Postgres 15 (prod), H2 in-memory (dev / tests)
- **Cloud / infra:** Docker Compose local para desenvolvimento; imagens multi-stage para produção

## Decisões Arquiteturais

| # | Decisão | Motivo | Data |
|---|---|---|---|
| 1 | Clean Architecture em camadas (domain, application, adapters) | Separação de responsabilidades e facilidade de testes | 2026-04-XX |
| 2 | JWT para autenticação com JJWT (api + impl + jackson no classpath) | Simplicidade e compatibilidade com Spring Security e STOMP | 2026-04-XX |

## Libs Adotadas

| Lib | Versão | Propósito | Alternativas Consideradas |
|---|---|---|---|
| Spring Boot | 3.2.4 | Framework backend | Quarkus (avaliado, não adotado) |
| jjwt | 0.12.3 (+impl/jackson) | JWT handling | jjwt-api isolado (causou erros) |
| React | 18.2 | Frontend UI | Next.js (não necessário) |
| Vite | 5.x | Build/Dev frontend | CRA (descontinuado) |

## O Que Já Foi Tentado (Não Repetir)

| Tentativa | Resultado | Causa do Problema | O Que Fazer Em Vez |
|---|---|---|---|
| Usar apenas `jjwt-api` com `jjwt-impl` em runtime | Compilação falhou (métodos não encontrados) | `jjwt-impl` e `jjwt-jackson` não estavam em escopo de compilação | Incluir `jjwt-impl` e `jjwt-jackson` no `pom.xml` (scope compile) |
| Mudança de tela de login (corrompida) | Build frontend falhou com erros TypeScript/JSX | Arquivo `Login.tsx` continha JSX dentro de `useEffect` e duplicações | Restaurar/reescrever `Login.tsx` com componente válido |

## Estado Atual das Camadas

### Banco de Dados
- Status: Concluído (migrations aplicadas via Flyway em prod)
- Migrations aplicadas: sim (schema público atualizado)
- Pendente: validacões E2E de integração com dados reais

### Backend
- Status: Concluído (endpoints de auth, notificações, tarefas, entregáveis)
- Endpoints implementados: `/api/auth/*`, `/api/tasks/*`, `/api/deliverables/*`, `/api/notifications/*`
- Pendente: cobertura de testes automatizados e hardening para produção

### Frontend
- Status: Em andamento → build frontend funciona, UI principal implementada
- Telas implementadas: Login, Register, Dashboard, Tasks, Deliverables, NotificationsBell
- Pendente: testes manuais E2E e ajustes finos de UX

### Infra / SRE
- Status: Em andamento
- Artefatos gerados: `docker-compose.yml`, Dockerfiles (frontend e backend), configuração de profiles Spring
- Observação: `JWT_SECRET` precisa ser fornecido em produção (env/secret manager)

## Resumo da Sessão (2026-04-28)

### O que foi feito
- Corrigido `Login.tsx` corrompido; reconstrução do componente de login com validação
- Corrigido uso do `BrowserRouter`: movido para `main.tsx` para que `useNavigate` funcione
- Ajustes no backend: `GlobalExceptionHandler` e `JwtProvider` corrigidos; `pom.xml` atualizado para JJWT
- Docker: frontend e backend builds reproduzidos e corrigidos; imagens geradas

### Decisões tomadas
- Manter JJWT (`jjwt-api` + `jjwt-impl` + `jjwt-jackson`) em escopo de compilação
- Usar Docker Compose para desenvolvimento local e validação de integração

### Problemas encontrados e soluções
- Erros de TypeScript na build frontend causados por `Login.tsx` corrompido → reescrever o componente
- Erros de classe/método JJWT → alinhar dependências no `pom.xml` e adaptar `JwtProvider`
- Placeholder `${JWT_SECRET}` em profile `prod` exigiu adicionar valor default no `docker-compose.yml` para testes locais

## Próximos Passos
1. Executar testes E2E manuais (registro, login, fluxo de criação de task/entregável, verificar notificações via STOMP)
2. Automatizar testes de integração e E2E (Cypress / Playwright)
3. Atualizar README e gerar checklist de release
4. Mover `JWT_SECRET` para secrets manager em ambiente de CI/CD antes do deploy

## Log de Sessões

### 2026-04-28 — Correções e build
**O que foi feito:**
- Corrigido Login.tsx
- Ajustado Router e inicialização do app
- Rebuild Docker frontend e backend

**Proximos passos definidos:**
- Testes manuais E2E (smoke)
- Commitar e preparar branch para revisão
# Project Context Bank

> Arquivo gerado automaticamente pelo EdgeSearch. Não delete manualmente.
> Última atualização: 2026-04-24

## Visão Geral do Projeto

- **Nome:** SIAOA
- **Objetivo:** Plataforma para gestão e acompanhamento de orientações acadêmicas entre orientadores e orientandos.
- **Stack principal:** Java Spring Boot para backend; React (TypeScript) para frontend
- **Banco de dados:** PostgreSQL 15 para produção
- **Cloud / infra:** Docker + Docker Compose (em desenvolvimento)

## Decisões Arquiteturais

| # | Decisão | Motivo | Data |
|---|---|---|---|
| 1 | Usar Java Spring Boot no backend e React em TypeScript no frontend | Equipe de uma pessoa, prazo crítico e necessidade de separar frontend/backend com alta produtividade e familiaridade | 2026-04-20 |
| 2 | Implementar JWT authentication com Spring Security | Segurança stateless, compatível com REST API e frontend moderno | 2026-04-23 |
| 3 | Clean Architecture no backend com camadas domain, application, adapters, infra | Isolamento de regras de negócio, testabilidade e manutenibilidade | 2026-04-20 |

## Libs Adotadas

| Lib | Versão | Propósito | Alternativas Consideradas |
|---|---|---|---|
| Spring Boot | 3.x | Backend REST, camadas de aplicação e integração com dados | Micronaut, Quarkus |
| Spring Security + JWT | 3.2.4 | Autenticação e autorização baseada em tokens | OAuth2, Session-based auth |
| React | 18.x | Frontend interativo e SPA com fácil manutenção | Angular, Vue |
| TypeScript | 5.2 | Type safety no frontend | Flow, JSDoc |
| Vite | 5.x | Build rápido para React | Create React App, Webpack |
| Zustand | 4.4 | State management leve e performático | Redux, Jotai |
| Tailwind CSS | Latest | Estilização com utilitários | Styled Components, Sass |
| PostgreSQL | 15.x | Banco relacional para projetos e histórico de orientações | MySQL, SQLite |
| Flyway | Latest | Versionamento de migrations SQL | Liquibase |

## Estado Atual das Camadas

### Banco de Dados ✅
- Status: Implementado com Flyway
- Migrations: 7 arquivos (users, projects, tasks, deliverables, notifications, meetings, seed data)
- Tabelas: users, projects, project_orientandos, tasks, deliverables, notifications, meetings
- Estado: Pronto para produção

### Backend ✅ (95% completo)
- Status: Implementado com Clean Architecture
- **Autenticação:** JWT completo (register, login, me, token validation)
  - Controllers: AuthController (3 endpoints)
  - Services: AuthenticationService
  - Security: SecurityConfig, JwtAuthenticationFilter
- **Projetos (Projects):** CRUD via REST
  - Controller: ProjectController
  - Service: ProjectManagementService
  - Repository: InMemoryProjectRepository (dev) / JPA (prod)
- **Tarefas (Tasks):** CRUD via REST
  - Controller: TaskController (6 endpoints)
  - Service: TaskManagementService com autorização
  - Repository: TaskJpaRepository + TaskRepositoryAdapter
  - Enums: TaskType, TaskStatus, Priority
  - Migrations: Tabela tasks com FKs, índices e triggers
- **Entregas (Deliverables):** CRUD via REST ✨ NOVO
  - Controller: DeliverableController (7 endpoints)
  - Service: DeliverableManagementService
  - Repository: DeliverableJpaRepository + DeliverableRepositoryAdapter
  - Entity: Deliverable (imutável com builder pattern)
  - Enum: DeliverableStatus (PENDING, SUBMITTED, APPROVED, REJECTED, REVISION_NEEDED)
  - DTOs: DeliverableSubmitRequest, DeliverableFeedbackRequest, DeliverableResponse

### Frontend ✅ (90% completo)
- Status: React + TypeScript + Vite configurado
- **Autenticação:** Completa com JWT
  - Login page com validação
  - Register page com perfil (ORIENTADOR/ORIENTANDO)
  - AuthStore (Zustand) com persistência em localStorage
  - Auth interceptor no Axios
- **Projetos:** Dashboard com lista
  - ProjectService (API client)
  - Dashboard page com cards de projetos
- **Tarefas:** CRUD completo
  - TaskService (API client com 6 métodos)
  - TaskStore (Zustand) com filters e sorting
  - Tasks page com filtros, sorting, create/edit/delete
  - TaskItem, TaskDetailModal, TaskForm, TaskStatusBadge componentes
- **Entregas:** CRUD completo ✨ NOVO
  - DeliverableService (API client com 8 métodos)
  - Deliverables page com submit e feedback forms
  - Status badges e feedback visualization
  - Rota integrada em App.tsx
- **Routing:** Completo com PrivateRoute guards

### Infra / SRE ✅
- Status: Docker + Docker Compose
- Artefatos: Dockerfile backend (multi-stage), Dockerfile frontend (multi-stage), docker-compose.yml
- Serviços: PostgreSQL, Backend (Spring Boot), Frontend (React)
- Health checks: Configurados para todos os serviços
- Volumes: postgres_data persistente
- Networking: Bridge network siaoa-network

## Restrições e Convenções

- Usar Clean Architecture: regras de negócio independentes de frameworks
- Separar backend e frontend em monorepo com contratos claros de API
- Priorizar MVP funcional devido ao prazo crítico
- Evitar acoplamento de lógica de domínio ao Spring Boot ou ao React
- JWT com 24h expiração
- Passwords hashadas com BCrypt (cost 12)
- Immutabilidade em entidades de domínio

## O Que Já Foi Tentado (Não Repetir)

| Tentativa | Resultado | Causa do Problema | O Que Fazer Em Vez |
|---|---|---|---|
| TypeScript JSX sem "jsx" compiler option | ❌ FALHA | tsconfig.json não tinha jsx: "react-jsx" | Adicionar jsx: "react-jsx" em tsconfig.json |
| Task creation sem TaskStore | ⚠️ Parcial | Estado não persistido entre renders | Implementar Zustand store para Task state |

## Próximos Passos

1. ⏳ Implementar notificações em tempo real (WebSocket ou Server-Sent Events)
   - Backend: WebSocket endpoint para notificações live
   - Frontend: Real-time listener com React hooks
   - Database: Notificações já modeladas em V6__create_notifications_and_meetings_table.sql

2. ⏳ Integrar Calendar/Meetings (endpoints já existem, UI não)
   - Backend: MeetingController (CRUD)
   - Frontend: Calendar component para agendamentos

3. 🎯 Testes automatizados
   - Backend: JUnit + Mockito
   - Frontend: Jest + React Testing Library

4. 📊 Dashboard analytics
   - Gráficos de progresso
   - Estatísticas por projeto
   - Reports de entregas

5. 📧 Email notifications
   - SMTP integration
   - Email templates
   - Reminders automáticos

6. 🔍 Busca avançada
   - Full-text search em tasks
   - Filtros complexos

7. 🚀 Produção
   - Manifests Kubernetes
   - CI/CD pipeline
   - Monitoring e logging
   - Backup e disaster recovery

## Endpoints Implementados

### Autenticação
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Projetos
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/{id}` - Get project

### Tarefas
- `GET /api/projects/{projectId}/tasks` - List project tasks
- `POST /api/projects/{projectId}/tasks` - Create task
- `GET /api/tasks/{taskId}` - Get task
- `PUT /api/tasks/{taskId}` - Update task
- `DELETE /api/tasks/{taskId}` - Delete task
- `GET /api/user/tasks` - List user's tasks

### Entregas (NEW)
- `POST /api/deliverables?taskId={taskId}` - Submit deliverable
- `GET /api/deliverables?taskId={taskId}` - List task deliverables
- `GET /api/deliverables/{deliverableId}` - Get deliverable
- `GET /api/deliverables/user/submissions` - List user deliverables
- `POST /api/deliverables/{deliverableId}/feedback` - Provide feedback
- `PATCH /api/deliverables/{deliverableId}/status` - Update status
- `DELETE /api/deliverables/{deliverableId}` - Delete deliverable
- `GET /api/deliverables/pending` - List pending deliverables

### Health Check
- `GET /api/health` - Backend health status
