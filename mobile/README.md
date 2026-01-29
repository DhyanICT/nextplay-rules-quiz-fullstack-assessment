# Mobile (sample)

This folder contains a single drop-in React Native screen:

- `RulesQuizScreen.tsx`

It is intentionally not a full Expo project to keep the assessment lightweight.
To run it, create an Expo app and paste the file in.

Quick start:

```bash
npx create-expo-app nextplay-mobile
cd nextplay-mobile
# copy RulesQuizScreen.tsx into your project (e.g., /src)
npm start
```

Then ensure the API is running in another terminal:

```bash
cd ../server
npm install
npm run dev
```

If testing on a phone device, set `BASE_URL` to your computer's LAN IP.
