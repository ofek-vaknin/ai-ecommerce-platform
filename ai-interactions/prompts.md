# Prompts Used During Development

This document logs the actual prompts sent to the AI coding agent (Cline) during project generation.

## Planning Phase (Pre-Generation)

Before starting the timer, architecture and blueprint files were prepared using Claude (claude.ai) to define the project structure, guidelines, and capabilities.

**Prompt to Claude**: "I have a 3-hour take-home assignment to build a full-stack eCommerce platform with React, Node.js/Express, MySQL, and Docker. Help me create the AI blueprint files: initial.md (bootstrap prompt), engineering-guidelines.md (coding standards), and capabilities.md (feature definitions)."

Claude generated the three blueprint files which were reviewed, refined, and placed in the `ai-blueprint/` folder.

## Generation Phase (Cline in VS Code)

### Prompt 1 — Project Scaffolding

```
Read the files in the ai-blueprint folder: initial.md, engineering-guidelines.md, and capabilities.md. 
Then execute the project generation.

Start with Phase 1 - Project Scaffolding:
1. Create docker-compose.yml with mysql, backend (Node.js/Express), and frontend (React/Vite) services
2. Scaffold the backend with Express + TypeScript + Sequelize + JWT
3. Scaffold the frontend with React + Vite + TypeScript + Tailwind CSS
4. Create Dockerfiles for both services
5. Create .env.example

Do NOT generate documentation. Generate only working code files.
```

**Result**: Cline read all blueprint files and generated the full project scaffolding including docker-compose.yml, Dockerfiles, package.json files, MySQL init scripts, backend controllers/routes/middleware, frontend pages/components/context, and configuration files.

### Prompt 2 — Docker Startup

```
docker compose up
```

**Result**: Cline executed docker compose up. Initial run failed due to port 3306 conflict (local MySQL already running). Manually changed port mapping to 3307:3306 in docker-compose.yml. After fix, all three containers started successfully.

## Verification Phase

After generation, the following manual checks were performed:
- Visited http://localhost:3000 — homepage loaded with featured products.
- Registered a new user — confirmed in MySQL database.
- Logged in — JWT token received and stored.
- Browsed products — search, filter, and sort all functional.
- Added product to cart — cart updated correctly.
- Completed checkout — order created with order number.
- Viewed order history — order appeared with correct details.
- Viewed profile — user information displayed correctly.

## Search Queries

No external searches (Google, ChatGPT, Stack Overflow) were used during the implementation phase. The AI blueprint files provided sufficient context for Cline to generate the complete application.

Pre-planning research included reviewing the assignment PDF requirements and Docker Compose documentation.
