
# Implementation Plan: CS2 Tournament Platform

**Branch**: `001-i-am-building` | **Date**: 2024-10-02 | **Spec**: `/specs/001-i-am-building/spec.md`
**Input**: Feature specification from `/specs/001-i-am-building/spec.md`

## Execution Flow (/plan command scope)
```
1. Load feature spec from Input path
   → If not found: ERROR "No feature spec at {path}"
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   → Detect Project Type from file system structure or context (web=frontend+backend, mobile=app+api)
   → Set Structure Decision based on project type
3. Fill the Constitution Check section based on the content of the constitution document.
4. Evaluate Constitution Check section below
   → If violations exist: Document in Complexity Tracking
   → If no justification possible: ERROR "Simplify approach first"
   → Update Progress Tracking: Initial Constitution Check
5. Execute Phase 0 → research.md
   → If NEEDS CLARIFICATION remain: ERROR "Resolve unknowns"
6. Execute Phase 1 → contracts, data-model.md, quickstart.md, agent-specific template file (e.g., `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, `GEMINI.md` for Gemini CLI, `QWEN.md` for Qwen Code or `AGENTS.md` for opencode).
7. Re-evaluate Constitution Check section
   → If new violations: Refactor design, return to Phase 1
   → Update Progress Tracking: Post-Design Constitution Check
8. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
9. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:
- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary
Build a responsive CS2 tournament platform with Next.js frontend and backend, PostgreSQL database, and Steam authentication. The platform enables 1v1 tournament registration and management with mobile-ready design, deployed via Docker Compose.

## Technical Context
**Language/Version**: TypeScript 5.0+, Node.js 18+  
**Primary Dependencies**: Next.js 14, React 18, Prisma ORM, NextAuth.js, PostgreSQL 15  
**Storage**: PostgreSQL database for persistent data (tournaments, users, registrations)  
**Testing**: Jest, React Testing Library, Playwright for E2E, Prisma test database  
**Target Platform**: Web browsers (desktop and mobile), Docker containers  
**Project Type**: web (frontend + backend)  
**Performance Goals**: <2s page load on 3G, 90+ Lighthouse score, <200KB initial bundle  
**Constraints**: Mobile-first responsive design, WCAG 2.1 AA compliance, Docker deployment  
**Scale/Scope**: 1k+ concurrent users, 100+ tournaments, 10k+ registrations

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### User-Centric Design Validation
- [x] Feature addresses real user need (not just technical requirement) - CS2 players need tournament platform
- [x] User testing plan defined for validation - Acceptance scenarios in spec define testing approach
- [x] Interface complexity justified by measurable user value - 3-click registration process specified
- [x] Primary user tasks completable in 3 clicks or fewer - Registration flow explicitly limited to 3 clicks

### Simplicity & Consistency Validation  
- [x] Single clear purpose per page/screen - Landing, tournaments list, tournament details, user dashboard
- [x] Design system compliance verified - Next.js + modern React patterns ensure consistency
- [x] No one-off UI implementations - Component-based architecture with reusable UI components
- [x] Progressive disclosure for complex features - Tournament details expand from list view

### Modern Web Standards Validation
- [x] Responsive design for all screen sizes - Mobile-first approach specified
- [x] Core Web Vitals performance targets defined - <2s load time, 90+ Lighthouse score
- [x] Modern web technologies selected - Next.js 14, React 18, TypeScript
- [x] No legacy browser compromises - Modern web standards only

### Performance & Accessibility Validation
- [x] Page load time < 2 seconds on 3G - Explicitly specified in technical context
- [x] WCAG 2.1 AA compliance plan - Accessibility scenarios defined in spec
- [x] Keyboard navigation support - Required for all interactive elements
- [x] Screen reader compatibility - Accessibility scenarios include screen reader testing
- [x] Performance budget defined - <200KB initial bundle, Core Web Vitals targets

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
├── plan.md              # This file (/plan command output)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
└── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
```

### Source Code (repository root)
```
# Next.js Full-Stack Application
src/
├── app/                    # Next.js 14 App Router
│   ├── (auth)/            # Auth route group
│   ├── api/               # API routes
│   ├── tournaments/       # Tournament pages
│   ├── dashboard/         # User dashboard
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form components
│   └── layout/           # Layout components
├── lib/                  # Utilities and configurations
│   ├── auth.ts           # NextAuth configuration
│   ├── db.ts             # Database connection
│   └── utils.ts          # Helper functions
├── prisma/               # Database schema and migrations
│   ├── schema.prisma
│   └── migrations/
└── types/                # TypeScript type definitions

tests/
├── __mocks__/            # Test mocks
├── e2e/                  # Playwright E2E tests
├── integration/          # API integration tests
└── unit/                 # Component unit tests

# Docker Configuration
docker-compose.yml        # Multi-service deployment
Dockerfile               # Next.js application container
.dockerignore

# Configuration Files
next.config.js           # Next.js configuration
tailwind.config.js       # Tailwind CSS configuration
tsconfig.json           # TypeScript configuration
package.json            # Dependencies and scripts
```

**Structure Decision**: Next.js full-stack application with App Router, Prisma ORM, and Docker deployment. Single codebase with clear separation between frontend components, API routes, and database layer.

## Phase 0: Outline & Research
1. **Extract unknowns from Technical Context** above:
   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:
   ```
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

## Phase 1: Design & Contracts
*Prerequisites: research.md complete*

1. **Extract entities from feature spec** → `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:
   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Generate contract tests** from contracts:
   - One test file per endpoint
   - Assert request/response schemas
   - Tests must fail (no implementation yet)

4. **Extract test scenarios** from user stories:
   - Each story → integration test scenario
   - Quickstart test = story validation steps

5. **Update agent file incrementally** (O(1) operation):
   - Run `.specify/scripts/bash/update-agent-context.sh cursor`
     **IMPORTANT**: Execute it exactly as specified above. Do not add or remove any arguments.
   - If exists: Add only NEW tech from current plan
   - Preserve manual additions between markers
   - Update recent changes (keep last 3)
   - Keep under 150 lines for token efficiency
   - Output to repository root

**Output**: data-model.md, /contracts/*, failing tests, quickstart.md, agent-specific file

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Specific Task Categories**:

1. **Project Setup Tasks** (5-7 tasks)
   - Next.js project initialization with TypeScript
   - Docker Compose configuration for PostgreSQL
   - Prisma ORM setup and database connection
   - Environment configuration and secrets management
   - Basic project structure and folder organization

2. **Database & Models Tasks** (8-10 tasks)
   - Prisma schema implementation for User, Tournament, Registration entities
   - Database migration scripts
   - Model validation and business rules
   - Database seeding with mock data
   - Database indexes for performance optimization

3. **Authentication Tasks** (6-8 tasks)
   - NextAuth.js configuration with Steam provider
   - Steam OpenID integration
   - Session management and JWT handling
   - User profile management
   - Authentication middleware and route protection

4. **API Implementation Tasks** (10-12 tasks)
   - API route structure setup
   - Tournament CRUD endpoints
   - Registration management endpoints
   - User profile endpoints
   - Error handling and validation middleware
   - API response formatting and status codes

5. **Frontend Component Tasks** (12-15 tasks)
   - Landing page with Steam authentication
   - Tournament list page with filtering and pagination
   - Tournament detail page with registration functionality
   - User dashboard with registration management
   - Responsive design implementation
   - Loading states and error handling

6. **Testing Tasks** (8-10 tasks)
   - Contract tests for all API endpoints
   - Unit tests for components and utilities
   - Integration tests for user flows
   - E2E tests with Playwright
   - Performance testing setup

7. **Deployment Tasks** (4-6 tasks)
   - Docker containerization
   - Docker Compose production configuration
   - Environment-specific configurations
   - Health checks and monitoring setup

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)
- Group related tasks for efficient development

**Estimated Output**: 30-35 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [x] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*
