# Next Play Games — Mini Engineering Assessment (Rules Quiz)

This repo contains a small, **runnable** mini assessment challenge:
a "Rules Quiz" backend API (TypeScript + Express) plus an interactive React web UI
(and an optional sample React Native screen).

## What this demonstrates

- Clean API design and validation (Zod)
- Simple scoring logic for quiz attempts
- Unit/integration tests (Jest + Supertest)
- Clear documentation and easy local setup
- A simple, interactive frontend that consumes the API

---

## Project structure

```
nextplay_rules_quiz_repo/
  server/   # TypeScript Express API
  web/      # React + TypeScript web UI (Vite)
  mobile/   # sample React Native screen (drop-in component)
```

---

## Quick start (run API + Web together)

From the repo root:

```bash
npm install
npm run install:all
npm run dev
```

That starts:
- API: `http://localhost:3000`
- Web: `http://localhost:5173`

---

## 1) Run the API locally

### Prereqs
- Node.js 18+ (Node 20/22 works)
- npm

### Install & start (dev)
```bash
cd server
npm install
npm run dev
```

You should see:
`✅ nextplay-rules-quiz-api listening on http://localhost:3000`

If you open `http://localhost:3000` in a browser, you'll also see a friendly JSON landing response.

### Health check
```bash
curl http://localhost:3000/api/health
```

### Fetch questions
```bash
curl "http://localhost:3000/api/questions?sport=football&limit=3"
```

### Submit an attempt (scoring)
```bash
curl -X POST http://localhost:3000/api/attempts \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "dhyan",
    "sport": "football",
    "answers": [
      { "questionId": "fb-1", "selectedIndex": 1 },
      { "questionId": "fb-2", "selectedIndex": 0 }
    ]
  }'
```

---

## 2) Run tests

```bash
cd server
npm test
```

---

## 3) Build for production

```bash
cd server
npm run build
npm start
```

---

## 4) React Native sample

See `mobile/RulesQuizScreen.tsx`. It is written as a **drop-in component**.
You can paste it into an Expo React Native project and set the base URL.

> Note: if you're testing on a phone, replace `http://localhost:3000` with your machine's LAN IP (e.g., `http://192.168.1.20:3000`).

---

## 5) Web UI (interactive)

1) Start the API (section 1).

2) In a new terminal:

```bash
cd web
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

### Configure API URL

By default, the web app calls `http://localhost:3000`. To override, create `web/.env`:

```env
VITE_API_URL=http://localhost:3000
```

---

## Notes for "scalable / low-cost" evolution

For a production version:
- Store questions + attempts in a DB (AWS RDS Postgres or DynamoDB)
- Add auth (JWT/Cognito) and rate limiting
- Add observability (CloudWatch logs/metrics + tracing)
- Put behind an API Gateway + serverless (Lambda) if usage is spiky

---

**Author:** Dhyan Patel
