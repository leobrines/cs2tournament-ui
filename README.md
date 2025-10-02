# CS2 Tournament Platform (MVP)

A responsive tournament management system for Counter-Strike 2 1v1 tournaments, built using the **spec-kit** methodology for specification-driven development.

## 🎯 About This Project

This is an MVP (Minimum Viable Product) version of a CS2 tournament platform that demonstrates **[spec-kit](https://github.com/github/spec-kit)**, GitHub's open-source toolkit for specification-driven development. The project follows a structured process from specification to implementation, with all design documents tracked in the `/specs` directory.

Spec-kit enables teams to build software systematically by defining clear specifications before writing code, ensuring alignment between requirements and implementation. This approach is particularly effective when working with AI coding assistants.

### Key Features

- **Steam Authentication**: Users register and login using Steam OpenID
- **Tournament Management**: View and manage 1v1 CS2 tournaments
- **Tournament Registration**: Players can register for upcoming tournaments
- **Tournament Information**: Display tournament details including:
  - Registration deadlines
  - Check-in dates
  - Tournament start dates
  - Registered players
  - Map information
- **Responsive Design**: Mobile-ready interface built with Tailwind CSS

## 🏗️ Built With Spec-Kit

This project was developed using **[spec-kit](https://github.com/github/spec-kit)**, an official GitHub toolkit for **Spec-Driven Development**. Spec-kit is a structured methodology that helps teams build software through clear specifications before implementation, ensuring alignment between requirements and code.

### What is Spec-Kit?

Spec-kit is a comprehensive toolkit maintained by GitHub (30.1k+ ⭐) that provides:

- **Templates and workflows** for specification-driven development
- **Constitution-driven approach** ensuring projects follow established principles
- **AI agent integration** supporting Claude, GitHub Copilot, and other AI coding assistants
- **Structured commands** (`/specify`, `/clarify`, `/plan`, `/tasks`, `/implement`)
- **TDD-first methodology** with contract testing and parallel task execution

### Spec-Kit Development Workflow

This project follows the official spec-kit workflow:

1. **`/specify`** - Create feature specification (WHAT to build, WHY it matters)
2. **`/clarify`** - Structured clarification process to resolve ambiguities
3. **`/plan`** - Generate technical implementation plan (HOW to build)
4. **`/tasks`** - Break down into parallelizable, dependency-aware tasks
5. **Validate** - Review against constitution and acceptance criteria
6. **`/implement`** - Execute implementation following TDD principles

### Spec-Kit Directory Structure

This project follows the standard spec-kit structure:

```
cs2tournament-ui/
├── .specify/
│   ├── templates/         # Spec-kit templates (spec, plan, tasks)
│   └── memory/
│       └── constitution.md # Project principles and constraints
├── specs/
│   └── 001-i-am-building/
│       ├── spec.md        # Feature specification (WHAT to build)
│       ├── plan.md        # Implementation plan (HOW to build)
│       ├── tasks.md       # Task breakdown with dependencies
│       ├── data-model.md  # Database schema and entities
│       ├── research.md    # Technology decisions and research
│       ├── quickstart.md  # Quick start guide
│       └── contracts/     # API contracts and test specifications
└── src/                   # Implementation code
```

## 🛠️ Tech Stack

- **Frontend & Backend**: Next.js 14 (App Router) with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with Steam OpenID
- **Styling**: Tailwind CSS with responsive design
- **Testing**: Jest, React Testing Library, Playwright
- **Containerization**: Docker Compose

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- Steam API key (for authentication)

### Environment Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd cs2tournament-ui
```

2. Copy the environment variables file:
```bash
cp .env.example .env
```

3. Configure your `.env` file with:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cs2tournament"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
STEAM_API_KEY="your-steam-api-key"
```

### Running with Docker

Start the entire stack (database + application):

```bash
docker-compose up
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Running Locally (Development)

1. Start the PostgreSQL database:
```bash
docker-compose up db
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npm run db:generate
npm run db:push
npm run db:seed
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:e2e` | Run E2E tests with Playwright |
| `npm run test:e2e:ui` | Run E2E tests with UI |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio |
| `npm run type-check` | Run TypeScript type checking |

## 🗄️ Database Management

Access Prisma Studio for database management:

```bash
npm run db:studio
```

Prisma Studio will open at [http://localhost:5555](http://localhost:5555)

## 🧪 Testing

This project includes comprehensive testing following TDD principles:

```bash
# Run all unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

## 📚 Project Structure

```
cs2tournament-ui/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── (auth)/         # Auth-related pages
│   │   ├── api/            # API routes
│   │   ├── dashboard/      # Dashboard page
│   │   └── tournaments/    # Tournament pages
│   ├── components/         # React components
│   │   ├── layout/         # Layout components
│   │   └── ui/             # UI components
│   └── lib/                # Utility functions
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Database seeding
├── specs/                  # Spec-kit specifications
│   └── 001-i-am-building/
├── docker-compose.yml      # Docker configuration
└── package.json
```

## 🎮 Features Roadmap

### ✅ Implemented (MVP)
- Steam authentication
- Tournament listing page
- Tournament detail page
- User registration for tournaments
- Responsive UI
- Database seeding with mock data

### 🔄 Future Enhancements
- Tournament bracket generation
- Match result reporting
- Player statistics and rankings
- Admin tournament management
- Real-time match updates
- Tournament chat/forums

## 📖 Learn More About Spec-Kit

Spec-kit is an open-source toolkit for specification-driven development, maintained by GitHub under the MIT license.

### Official Resources

- **[GitHub Repository](https://github.com/github/spec-kit)** - Official spec-kit toolkit (30.1k+ stars)
- **[Spec-Driven Development Guide](https://github.com/github/spec-kit/blob/main/spec-driven.md)** - Comprehensive methodology documentation
- **[AGENTS.md](https://github.com/github/spec-kit/blob/main/AGENTS.md)** - AI agent integration guide

### This Project's Spec-Kit Files

- **Templates**: `.specify/templates/` - Spec, plan, and task templates
- **Constitution**: `.specify/memory/constitution.md` - Project principles and constraints
- **Specifications**: `/specs/001-i-am-building/` - Complete feature specification
  - `spec.md` - Feature requirements and user scenarios
  - `plan.md` - Technical implementation strategy
  - `tasks.md` - Task breakdown with parallel execution markers
  - `research.md` - Technology research and decisions
  - `contracts/` - API contracts and test specifications

### Key Principles

Spec-kit emphasizes:
- **Specification before implementation** - Know WHAT before HOW
- **Constitution-driven development** - Follow established project principles
- **Test-Driven Development (TDD)** - Write tests before implementation
- **Parallel execution** - Independent tasks can run simultaneously
- **AI-assisted development** - Optimized for AI coding assistants

## 🤝 Contributing

This is an MVP project built with spec-kit methodology. Contributions are welcome! Please:

1. Review the spec-kit documentation in `/specs` and [official spec-kit guide](https://github.com/github/spec-kit)
2. Follow the spec-driven development workflow (`/specify` → `/clarify` → `/plan` → `/tasks` → `/implement`)
3. Update specifications before implementing features
4. Write tests following TDD principles
5. Update relevant specification documents in `/specs`

### About Spec-Kit

Spec-kit is maintained by GitHub team members **Den Delimarsky** ([@localden](https://github.com/localden)) and **John Lam** ([@jflam](https://github.com/jflam)), with contributions from the open-source community.

## 📄 License

This project is built as an MVP demonstration.

## 🔗 Resources

### Spec-Kit
- [Spec-Kit GitHub Repository](https://github.com/github/spec-kit) - Official toolkit for spec-driven development
- [Spec-Driven Development Guide](https://github.com/github/spec-kit/blob/main/spec-driven.md) - Complete methodology

### Technology Stack
- [Next.js Documentation](https://nextjs.org/docs) - React framework
- [Prisma Documentation](https://www.prisma.io/docs) - Database ORM
- [NextAuth.js Documentation](https://next-auth.js.org) - Authentication
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Styling
- [Steam Web API](https://steamcommunity.com/dev) - Steam integration
