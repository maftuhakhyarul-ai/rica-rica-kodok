# Froggy Arabic Adventure
React + Vite + TypeScript + Tailwind + Framer Motion. Progres disimpan di LocalStorage.

    npm install
    npm run dev      # lokal
    npm run build    # produksi

Deploy: push ke GitHub, import di Vercel (preset Vite otomatis).
Mode: Petualangan, Materi (dengan suara), Memory Match, Bubble Pop, Dengar & Pilih.
Menambah level: tambahkan objek `{theme,id,words:[[arab,indonesia] x10]}` di `src/data/levels.ts`; peta level, progres, dan soal menyesuaikan otomatis.
