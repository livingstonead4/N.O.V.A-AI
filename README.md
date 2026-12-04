# NOVA — Personal AI Assistant

NOVA is a local-first personal assistant. Phase 2 adds a real Groq-powered chat backend while keeping the original browser interface.

## Requirements

- Node.js 20 or newer
- A Groq API key created in your own Groq account
- Windows 11, macOS, or Linux for the development server

## Setup on Windows 11

1. Extract the NOVA folder.
2. Open PowerShell in the `NOVA` folder.
3. Install dependencies:

   ```powershell
   npm install
   ```

4. Create your private environment file:

   ```powershell
   Copy-Item .env.example .env
   ```

5. Open `.env` in a text editor and set `GROQ_API_KEY` to a newly created key. Do not share it or put it in frontend files. Keep `GROQ_MODEL=openai/gpt-oss-20b` unless you choose another currently supported model from Groq's model catalogue.
6. Start NOVA:

   ```powershell
   npm run dev
   ```

7. Open `http://127.0.0.1:3000` in Chrome or Edge.

## Verify the backend

Open `http://127.0.0.1:3000/api/health`. It should return `status: "ok"`. `aiConfigured` will be `true` only when the backend reads a non-empty `GROQ_API_KEY` from `.env`.

You can also run syntax checks:

```powershell
npm run check
```

## Security notes

- The Groq key is read only by the Node backend. It is never sent to the browser.
- `.env` is ignored by Git. Never commit it or paste its contents into chats, screenshots, or source files.
- If a key is exposed, revoke it in your Groq account and create a replacement.
- The server binds to `127.0.0.1` in this phase, so it is available only on the computer running it. Network access for the Android app will be configured in a later phase with additional access controls.
- The chat endpoint validates roles and message sizes and applies a basic request limit. Do not expose this development server directly to the public internet.
- Chat history is currently held in browser memory only and is cleared by Reset Session or a page reload. Persistent history is a later phase.

## Current implementation status

- Phase 1: modularized interface and local server foundation.
- Phase 2: Groq chat completion integration, server-side NOVA system prompt, validation, rate limiting, and health endpoint.
- Not yet implemented: persistent memory/history, streaming, Android APK packaging, desktop packaging, and real hardware monitoring.

## Troubleshooting

- `GROQ_API_KEY` missing: confirm `.env` is in the project root beside `package.json` and contains the key.
- `401` or provider error: confirm the key is valid and active; never send the key to anyone for debugging.
- `429`: the provider's usage limit may have been reached. Wait and retry; check your account's current limits.
- Port already in use: change `PORT` in `.env`, then open the matching local address.
