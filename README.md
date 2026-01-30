# Ghost QC - Unified Frontend Platform

> **Centralized UI for Autonomous QA Platform**

Ghost QC Frontend is a React-based single-page application that provides a unified control plane for autonomous quality assurance operations across UI testing, API testing, performance monitoring, visual validation, and analytics.

---

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development](#development)
- [Architecture](#architecture)
- [Contributing](#contributing)

---

## ✨ Features

### Core Capabilities

- **🔐 Authentication & Authorization**: Role-based access control (Admin, Project Owner, QA Engineer, Developer, Viewer)
- **📁 Project Management**: Multi-project support with context-aware navigation
- **🎯 Test Generation**: AI-powered test case generation from user stories
- **📦 Artifacts Library**: Centralized repository for feature files and API specifications
- **🚀 Test Execution**: Autonomous UI, API, and combined test execution with self-healing
- **🔌 API Testing**: Autonomous API validation with breaking change detection
- **⚡ Performance Monitoring**: API and UI network performance tracking with regression detection
- **👁️ Visual Validation**: Image-to-image comparison with intelligent diff classification
- **📊 Reports & Bugs**: Auto-generated reports and bug tracking with external integrations
- **📈 Analytics**: Intelligence dashboard with healing rates, stability indices, and trends

### Technical Features

- 🎨 Ant Design UI components with custom design system
- 🔄 Real-time execution monitoring with polling
- 📱 Responsive design (desktop-first for Phase F1)
- ♿ WCAG 2.1 AA accessibility compliance
- 🗂️ Deep linking support for all entities
- 💾 Smart caching with React Query
- 🎭 Role-based component rendering
- 🔒 Security best practices (no secrets exposure, masked sensitive data)

---

## 🛠️ Technology Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 18+ with TypeScript |
| **Build Tool** | Vite |
| **UI Library** | Ant Design 5.x |
| **Routing** | React Router v6 |
| **State Management** | React Context + TanStack Query (React Query) |
| **HTTP Client** | Axios |
| **Date Handling** | Day.js |
| **Code Quality** | ESLint + Prettier + TypeScript strict mode |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher (or yarn/pnpm equivalent)
- **Git**: For version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ghost-qc-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and configure:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   VITE_APP_ENV=development
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`

### Quick Commands

```bash
# Development
npm run dev              # Start dev server with HMR
npm run build            # Production build
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues
npm run format           # Format code with Prettier
npm run type-check       # TypeScript type checking
```

---

## 📁 Project Structure

```
ghost-qc-frontend/
├── src/
│   ├── app/                  # App initialization & routing
│   ├── features/             # Feature modules (auth, dashboard, execution, etc.)
│   ├── layouts/              # Layout components (Header, Sidebar, AppLayout)
│   ├── shared/               # Shared components, hooks, utils
│   ├── services/             # API services & HTTP client
│   ├── contexts/             # React contexts (Auth, Project)
│   ├── guards/               # Route guards (Auth, Role, Project)
│   ├── config/               # Configuration files
│   └── main.tsx              # Entry point
├── public/                   # Static assets
├── ARCHITECTURE.md           # Architecture documentation
├── DESIGN_SYSTEM.md          # Design system specification
└── PROJECT_STRUCTURE.md      # Detailed structure documentation
```

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for complete folder and file organization.

---

## 💻 Development

### Development Workflow

1. **Feature Development**:
   - Create feature branch: `git checkout -b feature/module-name`
   - Develop in `src/features/{module}/`
   - Follow component patterns in ARCHITECTURE.md
   - Ensure TypeScript types are defined

2. **Code Style**:
   - ESLint + Prettier enforce code style automatically
   - Use conventional commit messages
   - Components: PascalCase
   - Hooks: camelCase with `use` prefix
   - Services: camelCase with `Service` suffix

3. **Testing** (Future):
   - Unit tests: `npm run test`
   - E2E tests: `npm run test:e2e`

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8000` |
| `VITE_APP_NAME` | Application name | `Ghost QC` |
| `VITE_APP_ENV` | Environment (development/staging/production) | `development` |
| `VITE_RUN_POLL_INTERVAL` | Execution polling interval (ms) | `5000` |
| `VITE_DASHBOARD_REFRESH_INTERVAL` | Dashboard refresh interval (ms) | `30000` |
| `VITE_MAX_FILE_SIZE_MB` | Max file upload size (MB) | `50` |

### Path Aliases

Use path aliases for clean imports:

```typescript
import { DataTable } from '@/shared/components';
import { useAuth } from '@/features/auth/hooks';
import { apiClient } from '@/services/api/client';
```

---

## 🏗️ Architecture

### Routing Structure

All routes follow a project-centric structure:

```
/login                                    # Authentication
/projects                                 # Project selection
/p/:projectId/dashboard                   # Project dashboard (landing)
/p/:projectId/generation                  # Test generation
/p/:projectId/artifacts                   # Artifacts library
/p/:projectId/execution                   # Execution launcher
/p/:projectId/runs                        # Runs list
/p/:projectId/runs/:runId                 # Run detail
/p/:projectId/runs/:runId/steps/:stepId   # Step detail (deep link)
/p/:projectId/api                         # API testing
/p/:projectId/performance                 # Performance monitoring
/p/:projectId/visual                      # Visual validation
/p/:projectId/reports                     # Reports
/p/:projectId/bugs                        # Bugs
/p/:projectId/analytics                   # Analytics
/admin                                    # Admin (platform governance)
```

### State Management Strategy

- **Server State**: React Query for API data, caching, polling
- **Global State**: React Context for auth, project selection, theme
- **Local State**: React useState/useReducer for component state

### Role-Based Access Control

5 user roles with hierarchical permissions:

1. **Admin**: Full platform control, user management
2. **Project Owner**: Full project control, configurations
3. **QA Engineer**: Upload artifacts, trigger runs, deep results access
4. **Developer**: View failures, bugs, evidence (read-only execution)
5. **Viewer**: Read-only dashboards and reports

Components conditionally render based on user role using `useAuth()` hook.

---

## 📐 Design System

Ghost QC uses a custom design system built on Ant Design foundations:

- **Color Palette**: Semantic colors (primary, success, warning, error) + status colors
- **Typography**: System font stack with defined scale (14px base)
- **Spacing**: 8px base unit with consistent scale
- **Components**: 20+ reusable components with consistent patterns

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for complete design guidelines.

---

## 🔒 Security

- **Authentication**: JWT token-based with secure storage
- **Authorization**: Role-based access control (UI + backend validation)
- **Data Protection**: No secrets displayed, sensitive data masked
- **File Upload**: Type and size validation
- **XSS Prevention**: React's built-in escaping + DOMPurify (if needed)
- **HTTPS**: Required for production deployments

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

Output: `dist/` directory containing optimized static assets.

### Hosting Options

1. **Static Hosting**: Vercel, Netlify, AWS S3 + CloudFront
2. **Container**: Docker + Nginx
3. **CDN**: CloudFront, Cloudflare for global distribution

### Environment Configuration

Set environment variables in your hosting provider:

```env
VITE_API_BASE_URL=https://api.ghostqc.com
VITE_APP_ENV=production
```

---

## 🤝 Contributing

### Git Workflow

1. Create feature branch from `develop`
2. Commit with conventional commit messages:
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation
   - `style:` Formatting
   - `refactor:` Code restructuring
   - `test:` Tests
   - `chore:` Maintenance
3. Open pull request to `develop`
4. Ensure CI passes (linting, type-checking, tests)

### Code Review Checklist

- [ ] TypeScript types defined (no `any`)
- [ ] Components follow design system
- [ ] Role-based rendering implemented (if applicable)
- [ ] Error handling implemented
- [ ] Loading states handled
- [ ] Responsive design verified
- [ ] Accessibility requirements met
- [ ] No console.logs left in code

---

## 📄 Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - System architecture and technical decisions
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) - Design guidelines and component patterns
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Folder structure and organization
- [Frontend_arshad.md](./Frontend_arshad.md) - Product requirements document (PRD)

---

## 📝 License

Proprietary - Ghost QC Platform

---

## 📞 Support

For technical support or questions:
- **Internal Wiki**: [Link to wiki]
- **Slack Channel**: #ghost-qc-frontend
- **Email**: support@ghostqc.com

---

**Version**: 1.0.0 (Phase F1)
**Last Updated**: 2026-01-09
**Maintained By**: Frontend Team
