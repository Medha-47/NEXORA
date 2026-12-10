# NEXORA – AI Workforce Intelligence Platform
Four cooperating agents: **Skill Discovery** (voice + text, 6 languages) → **Testing** (fresh questions every time) → **Skill Graph** → **Industry Intelligence + Adaptive Roadmap**.

## Run locally
```
npm install
npm run build
npm start        # http://localhost:3000
```
Dev with hot reload: run `npm start` in one terminal and `npm run dev` in another.

## Voice (free, no install)
Uses your browser's built-in Web Speech API (Chrome / Edge best). English, Hindi, Kannada, Telugu, Tamil, Malayalam. If a language voice is missing, install it in your OS: Windows Settings > Time & Language > Speech; Android > Text-to-speech.

## Optional AI (free tier)
Demo mode works with no keys. For live AI replies, get a free key at https://console.groq.com and copy `.env.example` to `.env` (or set env vars on Render): `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL`. Any OpenAI-compatible API works.

## Deploy on Render (free)
New Web Service > connect this repo. Build: `npm run render-build`. Start: `npm start`.
Data is stored in `data.json`; on Render's free plan it resets on redeploy. Set `DATABASE_URL` and swap in PostgreSQL when you need permanent storage.
