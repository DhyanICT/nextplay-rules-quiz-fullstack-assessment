# Web Client (React + TypeScript)

This is a small React web app that consumes the Rules Quiz API.

## Run locally

1) Start the API first:

```bash
cd ../server
npm install
npm run dev
```

2) In a new terminal, start the web app:

```bash
cd ../web
npm install
npm run dev
```

Then open the URL printed by Vite (usually `http://localhost:5173`).

## Configure API URL

By default the client calls `http://localhost:3000`.

To override, create a file named `.env` in this folder:

```env
VITE_API_URL=http://localhost:3000
```
