# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Execution Flow (main)
```
1. Load plan.md from feature directory
   → If not found: ERROR "No implementation plan found"
   → Extract: tech stack, libraries, structure
2. Load optional design documents:
   → data-model.md: Extract entities → model tasks
   → contracts/: Each file → contract test task
   → research.md: Extract decisions → setup tasks
3. Generate tasks by category:
   → Setup: project init, dependencies, linting
   → Tests: contract tests, integration tests
   → Core: models, services, CLI commands
   → Integration: DB, middleware, logging
   → Polish: unit tests, performance, docs
4. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → Tests before implementation (TDD)
5. Number tasks sequentially (T001, T002...)
6. Generate dependency graph
7. Create parallel execution examples
8. Validate task completeness:
   → All contracts have tests?
   → All entities have models?
   → All endpoints implemented?
9. Return: SUCCESS (tasks ready for execution)
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 3.1: Setup
- [ ] T001 Create project structure per implementation plan
- [ ] T002 Initialize React 18+ project with TypeScript and Vite/Next.js
- [ ] T003 [P] Configure ESLint, Prettier, and accessibility linting (eslint-plugin-jsx-a11y)
- [ ] T004 [P] Set up design system foundation (design tokens, component library)
- [ ] T005 [P] Configure performance monitoring (Lighthouse CI, Web Vitals)

## Phase 3.2: Tests First (TDD) ⚠️ MUST COMPLETE BEFORE 3.3
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**
- [ ] T006 [P] Contract test POST /api/users in tests/contract/test_users_post.py
- [ ] T007 [P] Contract test GET /api/users/{id} in tests/contract/test_users_get.py
- [ ] T008 [P] Integration test user registration in tests/integration/test_registration.py
- [ ] T009 [P] Integration test auth flow in tests/integration/test_auth.py
- [ ] T010 [P] Accessibility test suite in tests/accessibility/test_a11y.tsx
- [ ] T011 [P] Performance test suite in tests/performance/test_web_vitals.ts

## Phase 3.3: Core Implementation (ONLY after tests are failing)
- [ ] T012 [P] User model in src/models/user.ts
- [ ] T013 [P] UserService CRUD in src/services/userService.ts
- [ ] T014 [P] Design system components in src/components/ui/
- [ ] T015 [P] Accessible form components in src/components/forms/
- [ ] T016 POST /api/users endpoint
- [ ] T017 GET /api/users/{id} endpoint
- [ ] T018 Input validation with accessibility
- [ ] T019 Error handling and user feedback
- [ ] T020 Responsive layout implementation

## Phase 3.4: Integration
- [ ] T021 Connect UserService to DB
- [ ] T022 Auth middleware with accessibility
- [ ] T023 Request/response logging
- [ ] T024 CORS and security headers
- [ ] T025 [P] Keyboard navigation implementation
- [ ] T026 [P] Screen reader optimization

## Phase 3.5: Polish & Performance
- [ ] T027 [P] Unit tests for validation in tests/unit/test_validation.ts
- [ ] T028 [P] Performance optimization (bundle size, lazy loading)
- [ ] T029 [P] Accessibility audit and fixes
- [ ] T030 [P] Mobile responsiveness testing
- [ ] T031 [P] Cross-browser compatibility testing
- [ ] T032 [P] Update docs/api.md
- [ ] T033 [P] Lighthouse audit and optimization
- [ ] T034 [P] User testing validation

## Dependencies
- Tests (T006-T011) before implementation (T012-T020)
- T012 blocks T013, T021
- T014 blocks T015, T020
- T016 blocks T018
- Implementation before polish (T027-T034)
- Accessibility tests (T010) before UI implementation (T014-T015)
- Performance tests (T011) before optimization (T028, T033)

## Parallel Example
```
# Launch T004-T007 together:
Task: "Contract test POST /api/users in tests/contract/test_users_post.py"
Task: "Contract test GET /api/users/{id} in tests/contract/test_users_get.py"
Task: "Integration test registration in tests/integration/test_registration.py"
Task: "Integration test auth in tests/integration/test_auth.py"
```

## Notes
- [P] tasks = different files, no dependencies
- Verify tests fail before implementing
- Commit after each task
- Avoid: vague tasks, same file conflicts

## Task Generation Rules
*Applied during main() execution*

1. **From Contracts**:
   - Each contract file → contract test task [P]
   - Each endpoint → implementation task
   
2. **From Data Model**:
   - Each entity → model creation task [P]
   - Relationships → service layer tasks
   
3. **From User Stories**:
   - Each story → integration test [P]
   - Quickstart scenarios → validation tasks

4. **Ordering**:
   - Setup → Tests → Models → Services → Endpoints → Polish
   - Dependencies block parallel execution

## Validation Checklist
*GATE: Checked by main() before returning*

- [ ] All contracts have corresponding tests
- [ ] All entities have model tasks
- [ ] All tests come before implementation
- [ ] Parallel tasks truly independent
- [ ] Each task specifies exact file path
- [ ] No task modifies same file as another [P] task