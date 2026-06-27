# Lifecycle Studio — Whoop demo

A five-screen working demo of [Hightouch](https://hightouch.com) Lifecycle Studio, built as a portfolio piece for the **AI Creative Designer, Email** role.

The pitch: most AI-generated lifecycle email *looks* like AI email — off-brand color, clunky layout, the same five templates. This demo argues it doesn't have to. One Whoop win-back campaign flows through the whole product: an agent generates an on-brand email, a designer reviews it, previews it across inboxes, orchestrates the journey, and measures the result — which feeds the next send.

## The five screens

**1 · Generation** — the agent has generated an on-brand Whoop win-back email. Brief + agent activity (left), the email canvas as the hero with a studio glow, Desktop/Mobile + Light/Dark toggles and click-to-select layers (center), and an Inspector with *Variants*, *Brand & Legal*, and *Inbox* tabs (right).

**2 · Brand Context** — where a brand's guidelines become the guardrails the agents obey: connected sources, the extracted brand profile (logo, the color palette as the hero, type, voice), and the enforced guardrail rules.

**3 · Preview** — a QA studio. The send shown in a real inbox list, opened inside client chrome (Gmail / Apple Mail / Outlook), a Litmus-style render grid across client + device combinations, and a deliverability score with checklist.

**4 · Orchestration** — the win-back journey as a node graph (entry → wait → send → branch → A/B → goal) with a config rail. Send nodes show the variant thumbnail and tie back to Brand Context guardrails.

**5 · Measurement** — KPI cards with sparklines, a reactivations area chart (Variant 1 vs control), variant performance bars, and an agent recommendations card that closes the loop back to Generation.

**The connection:** the two guardrails flagged in Generation (`Text contrast ≥ AA`, `Subscription emails include cancellation terms`) appear word-for-word in Brand Context, tagged *Flagged in Generation*; the Orchestration send node and the Generation brief both link back to it. A guardrail in Brand Context is the same check that fires everywhere else — that's the whole idea.

## Design system

Three color lanes, never mixed: **neutral** chrome, **indigo→violet** for anything the AI did (agent activity, the selected-variant ring, recommendations), and **brand color** (Whoop green) only inside the email and the brand palette. Material depth via a subtle canvas gradient + dot-grid and layered card shadows. Tokens are CSS variables in `src/index.css`; all copy lives in `src/data/whoop.ts`.

## Stack

Vite · React · TypeScript · Tailwind CSS · lucide-react · Inter (`@fontsource/inter`). No backend, no router — a single `view` state switches screens, all state in React. Design tokens live as CSS variables in `src/index.css`; all demo copy lives in `src/data/whoop.ts`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

## Deploy

`netlify.toml` is included. Connect the repo in Netlify, or run `npm run build` and drag `dist/` into Netlify.
