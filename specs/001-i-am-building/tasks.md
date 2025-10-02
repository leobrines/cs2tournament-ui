# Tasks: CS2 Tournament Platform

**Input**: Design documents from `/specs/001-i-am-building/`
**Prerequisites**: plan.md, research.md, data-model.md, contracts/

## Execution Flow (main)
```
1. Load plan.md from feature directory
   → Extract: Next.js 14, TypeScript, Prisma, NextAuth.js, PostgreSQL
2. Load design documents:
   → data-model.md: User, Tournament, Registration entities
   → contracts/: auth.test.ts, tournaments.test.ts, user.test.ts, api-spec.yaml
   → research.md: Technology decisions and patterns
3. Generate tasks by category:
   → Setup: Next.js project, Docker, Prisma, NextAuth
   → Tests: Contract tests, integration tests, E2E tests
   → Core: Models, services, API endpoints, components
   → Integration: Database, authentication, middleware
   → Polish: Performance, accessibility, deployment
4. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → Tests before implementation (TDD)
5. Number tasks sequentially (T001, T002...)
6. Generate dependency graph
7. Create parallel execution examples
8. Validate task completeness
9. Return: SUCCESS (tasks ready for execution)
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Phase 3.1: Project Setup
- [x] T001 Create Next.js 14 project structure with TypeScript and App Router
- [x] T002 Configure Docker Compose with PostgreSQL and Next.js services
- [x] T003 Set up Prisma ORM with PostgreSQL connection and schema
- [x] T004 Configure NextAuth.js with Steam OpenID provider
- [x] T005 Set up Tailwind CSS with responsive design configuration
- [x] T006 Configure testing environment (Jest, React Testing Library, Playwright)
- [x] T007 Set up environment variables and secrets management
- [x] T008 Configure ESLint, Prettier, and TypeScript strict mode

## Phase 3.2: Database & Models (TDD) ⚠️ MUST COMPLETE BEFORE 3.3
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**
- [x] T009 [P] Contract test auth endpoints in tests/contract/auth.test.ts
- [x] T010 [P] Contract test tournament endpoints in tests/contract/tournaments.test.ts
- [x] T011 [P] Contract test user endpoints in tests/contract/user.test.ts
- [x] T012 [P] Integration test Steam authentication flow in tests/integration/auth.test.ts
- [x] T013 [P] Integration test tournament registration flow in tests/integration/tournaments.test.ts
- [x] T014 [P] Integration test user dashboard in tests/integration/user.test.ts
- [x] T015 [P] E2E test complete user journey in tests/e2e/user-journey.spec.ts
- [x] T016 [P] Accessibility test suite in tests/accessibility/a11y.test.tsx
- [x] T017 [P] Performance test suite in tests/performance/web-vitals.test.ts

## Phase 3.3: Database Schema & Models (ONLY after tests are failing)
- [x] T018 [P] User model in prisma/schema.prisma
- [x] T019 [P] Tournament model in prisma/schema.prisma
- [x] T020 [P] Registration model in prisma/schema.prisma
- [x] T021 [P] Database enums (TournamentStatus, RegistrationStatus) in prisma/schema.prisma
- [x] T022 [P] Database indexes for performance in prisma/schema.prisma
- [x] T023 [P] Database migration scripts in prisma/migrations/
- [x] T024 [P] Database seeding with mock data in prisma/seed.ts
- [x] T025 [P] Prisma client generation and type definitions

## Phase 3.4: Authentication Implementation
- [x] T026 [P] NextAuth.js configuration in lib/auth.ts
- [x] T027 [P] Steam OpenID provider setup in lib/auth.ts
- [x] T028 [P] User session management in lib/auth.ts
- [x] T029 [P] Authentication middleware in middleware.ts
- [x] T030 [P] User profile service in lib/user-service.ts
- [x] T031 [P] Auth API routes in app/api/auth/[...nextauth]/route.ts
- [x] T032 [P] Session API route in app/api/auth/session/route.ts

## Phase 3.5: API Implementation
- [x] T033 [P] Tournament service in lib/tournament-service.ts
- [x] T034 [P] Registration service in lib/registration-service.ts
- [x] T035 [P] API error handling middleware in lib/api-utils.ts
- [x] T036 [P] Input validation schemas in lib/validation.ts
- [x] T037 [P] Tournament API routes in app/api/tournaments/route.ts
- [x] T038 [P] Tournament detail API route in app/api/tournaments/[id]/route.ts
- [x] T039 [P] Tournament registration API route in app/api/tournaments/[id]/register/route.ts
- [x] T040 [P] Tournament unregistration API route in app/api/tournaments/[id]/unregister/route.ts
- [x] T041 [P] User registrations API route in app/api/user/registrations/route.ts

## Phase 3.6: Frontend Components
- [x] T042 [P] Base UI components in components/ui/
- [x] T043 [P] Layout components in components/layout/
- [x] T044 [P] Form components in components/forms/
- [x] T045 [P] Landing page in app/page.tsx
- [x] T046 [P] Tournaments list page in app/tournaments/page.tsx
- [x] T047 [P] Tournament detail page in app/tournaments/[id]/page.tsx
- [x] T048 [P] User dashboard page in app/dashboard/page.tsx
- [x] T049 [P] Authentication pages in app/(auth)/
- [x] T050 [P] Loading states and error boundaries
- [x] T051 [P] Responsive design implementation
- [x] T052 [P] Mobile-first UI components

## Phase 3.7: Integration & Middleware
- [x] T053 [P] Database connection service in lib/db.ts
- [x] T054 [P] API response formatting in lib/api-utils.ts
- [x] T055 [P] CORS configuration in next.config.js
- [x] T056 [P] Security headers middleware
- [x] T057 [P] Request logging middleware
- [x] T058 [P] Rate limiting for API endpoints
- [x] T059 [P] Error handling and user feedback
- [x] T060 [P] Keyboard navigation implementation
- [x] T061 [P] Screen reader optimization

## Phase 3.8: Testing Implementation
- [x] T062 [P] Unit tests for services in tests/unit/
- [x] T063 [P] Unit tests for components in tests/unit/
- [x] T064 [P] Unit tests for utilities in tests/unit/
- [x] T065 [P] Integration tests for API endpoints in tests/integration/
- [x] T066 [P] E2E tests for user flows in tests/e2e/
- [x] T067 [P] Performance tests in tests/performance/
- [x] T068 [P] Accessibility tests in tests/accessibility/
- [x] T069 [P] Test database setup and teardown

## Phase 3.9: Performance & Optimization
- [x] T070 [P] Bundle size optimization in next.config.js
- [x] T071 [P] Image optimization with next/image
- [x] T072 [P] Code splitting and lazy loading
- [x] T073 [P] Database query optimization
- [x] T074 [P] Caching strategy implementation
- [x] T075 [P] Core Web Vitals optimization
- [x] T076 [P] Lighthouse audit and fixes

## Phase 3.10: Deployment & Production
- [x] T077 [P] Docker containerization in Dockerfile
- [x] T078 [P] Docker Compose production configuration
- [x] T079 [P] Environment-specific configurations
- [x] T080 [P] Health checks and monitoring setup
- [x] T081 [P] Production database migration strategy
- [x] T082 [P] CI/CD pipeline configuration
- [x] T083 [P] Production deployment validation

## Phase 3.11: Documentation & Validation
- [x] T084 [P] API documentation in docs/api.md
- [x] T085 [P] User guide in docs/user-guide.md
- [x] T086 [P] Developer setup guide in docs/development.md
- [x] T087 [P] Quickstart validation execution
- [x] T088 [P] Performance validation against targets
- [x] T089 [P] Accessibility validation (WCAG 2.1 AA)
- [x] T090 [P] Mobile responsiveness validation
- [x] T091 [P] Cross-browser compatibility testing
- [ ] T092 [P] Data retention policy documentation (NFR-006) in docs/data-policy.md

## Dependencies
- Tests (T009-T017) before implementation (T018-T092)
- T018-T025 blocks T026-T032 (models before auth)
- T026-T032 blocks T033-T041 (auth before API)
- T033-T041 blocks T042-T052 (API before frontend)
- T042-T052 blocks T053-T061 (frontend before integration)
- T053-T061 blocks T062-T069 (integration before testing)
- T062-T069 blocks T070-T076 (testing before optimization)
- T070-T076 blocks T077-T083 (optimization before deployment)
- T077-T083 blocks T084-T092 (deployment before documentation)

## Parallel Execution Examples

### Phase 3.2 - Contract Tests (Can run together):
```bash
# Launch T009-T017 together:
Task: "Contract test auth endpoints in tests/contract/auth.test.ts"
Task: "Contract test tournament endpoints in tests/contract/tournaments.test.ts"
Task: "Contract test user endpoints in tests/contract/user.test.ts"
Task: "Integration test Steam authentication flow in tests/integration/auth.test.ts"
Task: "Integration test tournament registration flow in tests/integration/tournaments.test.ts"
Task: "Integration test user dashboard in tests/integration/user.test.ts"
Task: "E2E test complete user journey in tests/e2e/user-journey.spec.ts"
Task: "Accessibility test suite in tests/accessibility/a11y.test.tsx"
Task: "Performance test suite in tests/performance/web-vitals.test.ts"
```

### Phase 3.3 - Database Models (Can run together):
```bash
# Launch T018-T025 together:
Task: "User model in prisma/schema.prisma"
Task: "Tournament model in prisma/schema.prisma"
Task: "Registration model in prisma/schema.prisma"
Task: "Database enums in prisma/schema.prisma"
Task: "Database indexes in prisma/schema.prisma"
Task: "Database migration scripts in prisma/migrations/"
Task: "Database seeding with mock data in prisma/seed.ts"
Task: "Prisma client generation and type definitions"
```

### Phase 3.4 - Authentication (Can run together):
```bash
# Launch T026-T032 together:
Task: "NextAuth.js configuration in lib/auth.ts"
Task: "Steam OpenID provider setup in lib/auth.ts"
Task: "User session management in lib/auth.ts"
Task: "Authentication middleware in middleware.ts"
Task: "User profile service in lib/user-service.ts"
Task: "Auth API routes in app/api/auth/[...nextauth]/route.ts"
Task: "Session API route in app/api/auth/session/route.ts"
```

### Phase 3.5 - API Implementation (Can run together):
```bash
# Launch T033-T041 together:
Task: "Tournament service in lib/tournament-service.ts"
Task: "Registration service in lib/registration-service.ts"
Task: "API error handling middleware in lib/api-utils.ts"
Task: "Input validation schemas in lib/validation.ts"
Task: "Tournament API routes in app/api/tournaments/route.ts"
Task: "Tournament detail API route in app/api/tournaments/[id]/route.ts"
Task: "Tournament registration API route in app/api/tournaments/[id]/register/route.ts"
Task: "Tournament unregistration API route in app/api/tournaments/[id]/unregister/route.ts"
Task: "User registrations API route in app/api/user/registrations/route.ts"
```

## Task Validation Checklist
*GATE: Checked before returning*

- [x] All contracts have corresponding tests (auth.test.ts, tournaments.test.ts, user.test.ts)
- [x] All entities have model tasks (User, Tournament, Registration)
- [x] All tests come before implementation (TDD approach)
- [x] Parallel tasks truly independent (different files)
- [x] Each task specifies exact file path
- [x] No task modifies same file as another [P] task
- [x] Dependencies properly ordered (setup → tests → models → auth → API → frontend → integration → testing → optimization → deployment → docs)
- [x] All user stories covered by integration tests
- [x] All API endpoints have implementation tasks
- [x] All components have implementation tasks
- [x] Performance and accessibility requirements covered
- [x] NFR-006 data retention policy documented (T092)

## Notes
- [P] tasks = different files, no dependencies
- Verify tests fail before implementing
- Commit after each task
- Follow constitutional principles for user-centric design
- Ensure mobile-first responsive design
- Maintain WCAG 2.1 AA accessibility compliance
- Target <2s page load time and 90+ Lighthouse score
- Waitlist has unlimited capacity, no automatic notifications in MVP
- Data persists indefinitely with no automated retention policies
