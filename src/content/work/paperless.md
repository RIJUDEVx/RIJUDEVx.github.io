---
area: "Generative AI"
title: "Paperless"
order: 10
summary: "An LLM pulls values out of PDFs, quotes the exact source for each one, and a person reviews them."
status: opensource
role: "Built it"
years: "Nov 2026"
live: "https://github.com/RIJUDEVx/paperless"
stack: ["TypeScript", "React", "Hono", "Vercel AI SDK", "PostgreSQL", "Redis", "Docker"]
stats: []
---

## Why it exists

An LLM can read an invoice, but you can't trust a number without seeing where it came from.

## What I built

A PDF goes in and the model extracts the fields its type expects. Each value comes with a word-for-word quote that is checked against the document. A reviewer approves or corrects every value.

When a revised PDF arrives, only what changed comes back for review.

## The hard parts

### 1. Evidence, not guesses

If a value can't be found, it is shown as a gap with a reason instead of a made-up answer.

### 2. Runs that survive a crash

PostgreSQL holds every fact and Redis only wakes the workers up. Parsed text and the model's reply are saved along the way, so a run can resume. A late or duplicate run writes nothing.

## Where it stands

It runs locally with one Docker command. By default it uses scripted model replies for the sample PDFs; add an API key to use a real model. It isn't deployed as a service.
