# Manual Fixes & Human Interventions

This document records every instance where manual intervention was required after AI code generation, what the issue was, and why the AI could not handle it.

## Fix 1: MySQL Port Conflict

**Problem**: `docker compose up --build` failed with:
```
Error response from daemon: ports are not available: exposing port TCP 0.0.0.0:3306 -> 127.0.0.1:0: 
listen tcp 0.0.0.0:3306: bind: Only one usage of each socket address (protocol/network address/port) 
is normally permitted.
```

**Cause**: A local MySQL server was already running on port 3306 on the host machine.

**Fix**: Changed the MySQL port mapping in `docker-compose.yml` from `"3306:3306"` to `"3307:3306"`. The internal container port remains 3306 (backend connects via Docker network), only the host-exposed port changed.

**Why AI couldn't handle it**: The AI agent has no visibility into what ports are occupied on the host machine. Port conflicts are environment-specific and unpredictable.

## Fix 2: Stale Docker Containers

**Problem**: Port 3000 was occupied by a container from a previous project (InterviewLog), preventing the frontend container from starting.

**Fix**: Ran `docker stop interviewlog_api interviewlog_db` to free the ports before starting the eCommerce containers.

**Why AI couldn't handle it**: Cline operates within the project scope and does not inspect or manage containers from other projects.

## Fix 3: Docker Compose Version Warning

**Problem**: Docker Compose displayed a warning:
```
the attribute `version` is obsolete, it will be ignored, please remove it to avoid potential confusion
```

**Cause**: The generated `docker-compose.yml` included `version: '3.8'`, which is deprecated in Docker Compose v2+.

**Impact**: Warning only — did not affect functionality. Left as-is since it does not break the build.

**Why AI couldn't handle it**: The AI's training data likely includes the `version` attribute as standard practice. Docker deprecated it relatively recently.

## Summary

All three interventions were **environment-specific** (host port conflicts, stale containers, Docker version changes) rather than code logic issues. The AI-generated application code, database schema, API endpoints, and frontend components all worked correctly without modification.

| Fix | Type | Severity | AI-Fixable? |
|-----|------|----------|-------------|
| MySQL port conflict | Environment | Blocking | No — host-level |
| Stale containers | Environment | Blocking | No — cross-project |
| Version attribute warning | Deprecation | Non-blocking | Partially — training data lag |
