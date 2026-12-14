# Medi-8R

A creator-economy talent marketplace web application connecting media creators (videographers, video editors, influencers, cameramen, thumbnail designers, scriptwriters, and voiceover artists) with brands and agencies.

**Live Demo:** [https://rishav-raj-genx.github.io/Medi-8R/](https://rishav-raj-genx.github.io/Medi-8R/)

## Features

- **Landing Experience:** Animated loading sequence, hero showcase with category counters, partner brand strip, interactive role cards, workflow process timeline, and onboarding/details modals.
- **Role-Based Auth Pages:** `/login` and `/signup` flows integrated with Firebase Authentication and Firestore (`src/firebase.js`, `src/context/AuthContext.jsx`).
- **Graceful Offline Fallback:** When Firebase environment variables (`VITE_FIREBASE_*`) are not configured, the application renders safely without crashing by falling back to a stubbed auth client.
- **Contact Intake Form:** Interactive inquiry form (`ContactForm`) pre-selectable by creator role.

## Tech Stack

- **Frontend:** React 19, Vite 8, React Router DOM 7, Lucide Icons, CSS3
- **Auth & Database (Optional):** Firebase Auth & Cloud Firestore
- **Linting:** Oxlint
- **Hosting:** GitHub Pages (automated via GitHub Actions)

## Getting Started

```bash
git clone https://github.com/rishav-raj-genx/Medi-8R.git
cd Medi-8R
pnpm install
cp .env.example .env   # Optional: populate VITE_FIREBASE_* keys
pnpm dev
```

### Build & Lint

```bash
pnpm lint
pnpm build
```

> **Automated Tests:** No automated unit test suite is configured; verified via `oxlint` (0 errors), `vite build`, and live browser verification.

## Known Limitations

- The hosted GitHub Pages demo runs without live Firebase credentials configured, so authentication and Firestore persistence require supplying your own `VITE_FIREBASE_*` keys locally or in deployment variables.

## License

This project is licensed under the [MIT License](LICENSE).
