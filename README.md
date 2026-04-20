# RugRadar

RugRadar adalah sistem pendukung keputusan (DSS) untuk analisis risiko token Web3 dan deteksi dini potensi rug-pull.

## Fitur Utama

- Smart contract scan dengan indikator red flag.
- Analisis status likuiditas token.
- Visualisasi distribusi holder.
- Safety Score berbasis metode SAW (0-100).
- Dashboard watchlist dan histori analisis.

## Tech Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS
- State/Data: Zustand, TanStack Query, Axios
- Charts: Recharts, Chart.js
- Animasi: Framer Motion

## Menjalankan Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`.

## Build Production

```bash
cd frontend
npm run build
```

## Catatan

- File brief proyek bersifat privat dan di-ignore oleh git.
- Detail requirement dan metodologi ada pada dokumen internal tim.
