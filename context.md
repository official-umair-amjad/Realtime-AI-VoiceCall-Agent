# Next.js Realtime Voice Agent — Step-by-Step

> A complete, copy‑ready step‑by‑step reference you can paste into Cursor or your code assistant. This document guides you from zero → a working local Next.js voice call agent using the OpenAI Realtime API + Agents SDK (speech-in, speech-out, ephemeral auth). It focuses on clarity and reproducibility so a code‑assistant (like Cursor) can generate the project files for you.

---

## Goal

Build a local web app (Next.js) where **you** and the **AI agent** can speak naturally in realtime using OpenAI's Realtime API (gpt‑realtime or other realtime-capable model). The app will run on `localhost` and will include:

* A Next.js frontend page that captures microphone audio and plays agent audio replies.
* A Next.js API route that generates ephemeral client credentials (server-only code, uses your permanent `OPENAI_API_KEY`).
* Minimal UI to Start/Stop conversation and show a text transcript.
* Clear instructions for testing, debugging, and extending (supervisor pattern, tools, handoffs).

This doc is organized so Cursor (or another code agent) can **generate files** from the instructions.

---

## Quick architecture (one paragraph)

1. Browser requests an **ephemeral key** from your Next.js API route.
2. Browser uses that ephemeral key to establish a **realtime connection** with the OpenAI Realtime API (WebRTC or SDK helper).
3. Browser streams mic audio to the model and receives model audio in real time.
4. The Agents SDK manages agent instructions, tools, and handoffs; the frontend logs transcripts and events.

---

## Prerequisites

* Node.js v18+ (LTS recommended)
* npm or yarn
* An OpenAI account with Realtime API access (and a permanent API key for server use)
* Basic familiarity with Next.js / React

---

## Project skeleton / file list Cursor should create

```
personalCallAgent/
├─ .env.local
├─ package.json
├─ next.config.js (optional)
├─ ├─ app/
│  │  ├─ page.tsx            # Client UI + connection logic
│  │  └─ globals.css
│  ├─ lib/
│  │  └─ openai.ts          # optional server helper wrapper
│  └─ api/
│     └─ get-ephemeral-key/route.ts   # Next.js API route to mint ephemeral key
├─ README.md
```

---

## Step 0 — account & API access

1. Ensure the OpenAI Realtime API (or `gpt-realtime` model) is enabled on your account.
2. Copy your permanent server API key (starts with `sk-...`) and **never** commit it. Use `.env.local` for local dev.

`.env.local`

```
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_HOST=http://localhost:3000
```

> Keep only server secrets in `.env.local`. The browser will only see ephemeral keys returned by the API route.

---

## Step 1 — create Next.js app

Commands Cursor should run (or generate files for):

```bash
npx create-next-app@latest voice-agent-nextjs --typescript --app
cd voice-agent-nextjs
npm install @openai/agents @openai/agents-realtime zod
# (optional) npm i axios
```

> `@openai/agents` and `@openai/agents-realtime` provide the agent primitives and realtime helpers used in the example agent configs and client.

---

## Step 2 — API route: mint ephemeral key (server only)

Create `src/app/api/get-ephemeral-key/route.ts` (Next.js App Router). Cursor should make this file exactly as shown.

```ts
// src/app/api/get-ephemeral-key/route.ts
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const r = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // session type: "realtime" to get a realtime ephemeral key
        session: {
          type: "realtime",
          model: "gpt-realtime"
        }
      }),
    });

    const body = await r.json();
    if (!r.ok) {
      return NextResponse.json({ error: body }, { status: r.status });
    }

    // body.value contains the ephemeral key in typical responses
    return NextResponse.json({ apiKey: body.value });
  } catch (err) {
    console.error("ephemeral key error", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
```

**Notes & alternatives**

* Some older examples call `/v1/realtime/sessions`. If the API for your account expects that, you can swap the endpoint — check the OpenAI docs for your account and error messages returned from the server.
* The server must keep `OPENAI_API_KEY` secret. The ephemeral key returned in the response is safe for short-lived client use.

---

## Step 3 — basic agent config (server or client side)

You can store agent definitions in `src/app/agentConfigs/` (see repo examples). A tiny example that Cursor can create:

```ts
// src/app/agentConfigs/simpleExample.ts
import { RealtimeAgent } from "@openai/agents/realtime";

export const greeterAgent = new RealtimeAgent({
  name: "greeter",
  handoffDescription: "Greets the user and optionally hands off to a writer",
  instructions: "Greet the user warmly and ask how you can help. Keep answers short and conversational.",
  tools: [],
  handoffs: [],
});

export default [greeterAgent];
```

> The demo repo uses richer patterns (chat-supervisor and sequential handoffs). Use `agentConfigs` to set tone, tools, and permitted handoffs.

---

## Step 4 — the client page (high-level, copyable)

Create `src/app/page.tsx` (client component). Cursor should generate this as a React client component.

**`src/app/page.tsx`**

```tsx
"use client";

import React, { useState, useEffect } from "react";
import { RealtimeAgent } from "@openai/agents/realtime";
import { RealtimeSession } from "@openai/agents/realtime";

export default function HomePage() {
  const [session, setSession] = useState<any | null>(null);
  const [connected, setConnected] = useState(false);
  const [log, setLog] = useState<string[]>([]);

  // Helper to append log
  function pushLog(line: string) {
    setLog((s) => [...s, `${new Date().toLocaleTimeString()}: ${line}`]);
  }

  async function startAgent() {
    pushLog("Requesting ephemeral key...");
    const r = await fetch("/api/get-ephemeral-key", { method: "POST" });
    const json = await r.json();
    if (!r.ok) {
      pushLog("Failed to get ephemeral key: " + JSON.stringify(json));
      return;
    }

    const apiKey = json.apiKey;
    pushLog("Got ephemeral key — creating agent and session");

    const agent = new RealtimeAgent({
      name: "assistant",
      instructions: "You are a helpful assistant. Keep responses concise when speaking."
    });

    const s = new RealtimeSession(agent, { model: "gpt-realtime" });

    // connect returns once the WS / WebRTC negotiation is done
    await s.connect({ apiKey });
    setSession(s);
    setConnected(true);
    pushLog("Connected to Realtime API");

    // start microphone capture and speaker playback (helpers provided by the SDK)
    try {
      await s.startMicrophone();
      await s.startSpeaker();
      pushLog("Microphone and speaker started — speak now.");
    } catch (err) {
      pushLog("audio start error: " + String(err));
    }

    // Example: listen to response events (SDK typically emits events you can hook into)
    // NOTE: exact event names depend on SDK version. Check the demo repo if you need exact handlers.
    // s.on('response', (evt) => { ... })
  }

  async function stopAgent() {
    if (!session) return;
    try {
      await session.stopMicrophone?.();
      await session.stopSpeaker?.();
      await session.disconnect?.();
    } catch (err) {
      pushLog("Error while stopping: " + String(err));
    }
    setConnected(false);
    setSession(null);
    pushLog("Disconnected");
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>Realtime Voice Agent (local)</h1>
      <div style={{ marginBottom: 12 }}>
        {!connected ? (
          <button onClick={startAgent}>Start Talking</button>
        ) : (
          <button onClick={stopAgent}>Stop</button>
        )}
      </div>

      <section style={{ width: 600, height: 300, overflow: "auto", border: "1px solid #ddd", padding: 8 }}>
        <h3>Log</h3>
        {log.map((l, i) => (
          <div key={i} style={{ fontFamily: "monospace", fontSize: 12 }}>{l}</div>
        ))}
      </section>

      <p style={{ marginTop: 12, color: "#555" }}>[Use your microphone — the model will respond in audio]</p>
    </main>
  );
}
```

**Important**: The client code above is a minimal, stable template for starting a session and attaching audio capture/playback helpers from the SDK. The demo repository (`openai-realtime-agents`) provides a production-quality client with event handlers, transcripts, handoff logic, guardrails, and a richer UI — use it to expand your app.

---

## Step 5 — run it locally

1. `npm run dev`
2. Open `http://localhost:3000`
3. Click **Start Talking** → the browser will ask for mic permission. Speak when you see the log line `Microphone and speaker started — speak now.`

**If you see errors**

* Check the browser console and the Next.js server logs.
* If server returns `400` from the ephemeral endpoint, verify that `OPENAI_API_KEY` is set and has Realtime access.
* If the SDK throws an unsupported endpoint error, try swapping the server endpoint between `/v1/realtime/client_secrets` and `/v1/realtime/sessions` (some examples use one or the other).

---

## Step 6 — testing & debugging tips

* Start with small, quiet audio to make sure audio levels are correct.
* Use the demo repo’s event log to inspect raw events (function calls, guardrail events, response deltas).
* If audio plays but there are no transcripts, ensure the model choice supports speech-to-speech or that you requested a realtime session.
* Use `console.log` on the session event callbacks (or the SDK's event emitter) to inspect `conversation.item.create` and `response.create` messages.

---

## Step 7 — production considerations (short)

* **Ephemeral keys**: Keep issuance server-side. Keys should be short lived.
* **Rate limits & cost**: Monitor usage via your OpenAI dashboard. Realtime models can be billed differently and may be pricier than text-only models.
* **Fallback**: Implement a text fallback (send typed messages to the text-based API) for users with no mic or with accessibility needs.
* **SIP / Phone calling**: The Realtime API now supports SIP connections — if you need phone calls, study the Realtime docs and the GA release notes for integration guidance.

---

## Advanced features to add (roadmap)

* **Supervisor pattern**: Use a cheap realtime assistant for quick replies and a text-based supervisor (e.g., `gpt-4.1`) for tool calls / heavy reasoning.
* **Tooling / function calls**: Add secure tool integrations (calendar, DB lookup). The Agents SDK supports function-calling style interactions and handoffs.
* **Conversation storage**: Persist transcripts and audio to a storage bucket for analytics.
* **Moderation**: Add guardrails to filter or flag harmful output before playback.

---

## How to give this to Cursor (practical)

1. Paste this whole document into Cursor as the project README / context.
2. Ask Cursor to `create files` with the paths shown in the Project skeleton. Example Cursor directive:

```
Create a Next.js project called voice-agent-nextjs with the files listed in the skeleton. Use TypeScript. Implement the API route at src/app/api/get-ephemeral-key/route.ts exactly as shown in this doc. Implement the client page at src/app/page.tsx exactly as shown. Install the listed npm dependencies.
```

3. Then ask Cursor to `run` the dev server or generate a start script (`npm run dev`) and create `.env.local` with a placeholder for `OPENAI_API_KEY`.

4. When Cursor finishes generating files, run `npm i` and `npm run dev` locally.

---

## Where to look for examples & further reading

* The OpenAI Agents SDK voice agents quickstart contains a compact browser quickstart and recommended packages.
* The `openai-realtime-agents` Next.js demo repo includes event logs, agent graphs, supervisor patterns, and a deployable example — it’s the canonical reference implementation for advanced flows.

---

## Final notes for Cursor context

* This document intentionally includes concrete file contents and command lines so Cursor can create files without needing extra clarification.
* If Cursor needs to produce more specific components (like a production-ready audio meter, multi-agent graphs, or persistent storage integration), ask it to expand the example into separate PR-style commits: `1) basic connectivity`, `2) transcripts & logging`, `3) tools & supervisor`, `4) deployable infra`.

---

Good luck — paste this doc into Cursor and instruct it to scaffold the project. If you want, I can also generate a **complete repository** (zip or files) that you can clone and run locally.
