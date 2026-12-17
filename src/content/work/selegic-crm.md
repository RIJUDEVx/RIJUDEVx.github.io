---
area: "SaaS platform"
title: "Selegic CRM"
order: 1
summary: "A multi-tenant CRM platform with generative AI built in. I created it from scratch, built v1 on my own and own its architecture."
status: pilot
role: "Created it, own the architecture"
years: "Aug 2024 – Present"
live: "https://crm.selegic.app"
stack: ["TypeScript", "React", "Hono", "PostgreSQL", "Anthropic Claude", "Cloudflare Workers", "TanStack Start", "TanStack AI", "pgvector", "Prisma", "Docker", "GitHub Actions"]
stats:
  - value: "5 months"
    label: "to v1.0.0, solo"
  - value: "2–7 s → <0.3 s"
    label: "server response time"
  - value: "~48 s → ~2–4 s"
    label: "new workspace setup"
  - value: "283"
    label: "of my PRs merged since Jul 2026"
  - value: "487/786"
    label: "commits in the codebase"
---

## Why it exists

Selegic needed its own CRM platform. It is multi-tenant, so many customers run on one codebase, each in a separate workspace. I started it in August 2024 with an empty repo. The first server and web app had only my commits.

## What I built

The current version is `selegic-core`, a TypeScript monorepo on Cloudflare Workers and Neon PostgreSQL. I rebuilt the first version into it using TanStack Start, Hono and Prisma.

Access is built around workspace roles, an admin tier, permission inheritance, field-level write guards and invite links.

Formulas and validation rules are JavaScript. They run in a sandbox on every write, and recalculation is batched. The flow automation engine has a typed contract and a draft-as-version editor, and flows run durably.

The AI layer answers questions about records, writes briefings and suggests changes for a person to approve. There is more on it below.

I started the extension platform in March 2026. It has a public `@selegic/extension-sdk` with agent skills that customers can edit, a `scrm` CLI, versioned publishing, server code isolated per version, and outbound HTTP that needs consent.

I also set up the cloud infrastructure: Google Cloud, AWS (S3 and routing) and Cloudflare (CDN and security), with Docker and GitHub Actions.

## The AI layer

I built it on TanStack AI and Anthropic Claude.

- **Ask** is a chat panel that streams answers about CRM records. Its agent has five tools that work on every record type.
- **Briefings** sum up a record, cite their sources and suggest one next step.
- **Proposals** are record updates, tasks and notes the AI suggests. A person accepts, rejects or undoes each one.
- **Skills** are versioned, each with its own prompt, tools and limits.
- **Search** uses PostgreSQL full-text search, with a pgvector store and an HNSW index as the base for semantic retrieval (RAG) over records.

## The hard parts

### 1. An agent that can't overstep

The tools read through the same permission checks as the rest of the app, so the agent only sees records the signed-in user can see. The model has no way to write: every change is a proposal that goes through the normal save path after a person accepts it. Some things, such as prices, approvals and permissions, can never be proposed.

Record text is treated as data, not instructions, to defend against prompt injection. Each task is routed to a suitable model, and token costs are metered with a monthly cap per workspace.

### 2. Pre-warmed workspaces

A new customer workspace has to be ready quickly. I keep a pool of pre-warmed tenant schemas, run by durable Cloudflare Workflows, so a workspace can be handed out without waiting for setup. A new workspace went from about 48 seconds to 2–4 seconds, and later work cut its setup queries from 55 to 10.

### 3. Making it fast

The backend used to be a separate server. I merged it into one Cloudflare Worker with the web app, cached schema metadata per instance and removed an auth check that cost about 400 ms on every request. On the cloud stage, time to first byte went from 2–7 seconds to under 0.3 seconds. Notifications moved from polling to server-sent events, cutting their database load by about 83%.

### 4. Formulas on every write

Formulas run on every write, so they have to be safe to run and cheap to keep up to date. Rules run in a sandbox, and recalculation is batched.

### 5. Releases nobody has to hold their breath for

Deploys are stage-aware. Every pull request gets its own preview environment, releases are driven by tags, and 5,400+ tests, Playwright end-to-end tests included, gate each release. Secrets are kept in the Cloudflare Secrets Store.

## What changed

I took it to 1.0.0 in January 2025, five months after I started. It is now in pilot with industry users, and it runs on the `selegic-core` monorepo.

The AI layer was merged in December 2026. Since July 2026, 283 of my CRM pull requests have been merged, and I wrote 487 of the 786 commits in the codebase.
