# AI Models & Tools Used

## Models

### 1. Claude (Anthropic) — via claude.ai

**Used for**: Pre-planning and blueprint creation.

**Tasks**:
- Analyzing the assignment PDF requirements.
- Creating the three AI blueprint files (`initial.md`, `engineering-guidelines.md`, `capabilities.md`).
- Reviewing generated code structure.
- Debugging Docker port conflict issues.
- Preparing documentation files.

**Why chosen**: Strong architectural reasoning, precise instruction following, and ability to produce structured technical documents that serve as effective prompts for code generation agents.

### 2. Cline Extension (VS Code) — via OpenRouter API

**Used for**: Code generation and project scaffolding.

**Model accessed through OpenRouter**: Selected via the Cline extension settings.

**Tasks**:
- Reading the AI blueprint files and understanding requirements.
- Generating the complete project structure (frontend, backend, database).
- Writing all source code: React components, Express routes, controllers, services, middleware.
- Creating Docker configuration files.
- Creating MySQL schema and seed data.
- Running docker compose to verify the build.

**Why chosen**: Provided by the assignment as the designated AI coding tool. Direct VS Code integration allowed the agent to create and edit files, run terminal commands, and iterate on the codebase in place.

## Tools

| Tool | Purpose |
|------|---------|
| VS Code | Primary IDE |
| Cline Extension | AI coding agent in VS Code |
| Docker Desktop | Container runtime |
| Chrome | Testing the application |
| claude.ai | Planning, debugging, documentation |

## Workflow

1. **Claude (claude.ai)**: Analyzed requirements → produced blueprint files.
2. **Cline (VS Code)**: Read blueprints → generated full codebase in one pass.
3. **Manual**: Fixed port conflicts → verified all features in browser.
4. **Claude (claude.ai)**: Reviewed documentation → prepared final submission files.
