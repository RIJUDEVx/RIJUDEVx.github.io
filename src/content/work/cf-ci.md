---
area: "Open source"
title: "cf-ci"
order: 9
summary: "Self-hosted CI that runs on your own Cloudflare account, with pipelines written in TypeScript."
status: experimental
role: "Built it"
years: "Dec 2026 – Present"
live: "https://github.com/RIJUDEVx/cf-ci"
stack: ["TypeScript", "Effect", "Cloudflare Workers", "Cloudflare Containers", "Durable Objects", "R2"]
stats: []
---

## Why it exists

I wanted CI where I own the machines and the bill, and where a pipeline is code I can type-check.

## What I built

You write a pipeline in Effect TypeScript inside your repository. A Worker on your own Cloudflare account picks up each push or pull request, runs every job in a Cloudflare Container and reports the result back to GitHub.

- **Dependency snapshots**, so a job starts with its packages already installed.
- **Run reuse**, so work that hasn't changed isn't run again.
- **Test splitting** across machines, based on timings from earlier runs, with a retry for flaky tests.

## Where it stands

It is early and experimental. So far I have only used it on a test repository.
