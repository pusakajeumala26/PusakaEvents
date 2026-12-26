# Alur Kerja

## Setup lokal

Node.js 20.9 atau lebih baru.

```bash
cp .env.example .env    # isi nilainya
npm ci
npm run db:migrate      # terapkan migrasi ke database Anda
npm run dev
```

## Pemeriksaan

```bash
npm run typecheck
npm test
```

Belum ada script lint dan belum ada CI.

> **Peringatan:** `npm run build` menjalankan `prisma migrate deploy` terhadap database pada env. Jangan jalankan dengan env produksi.

## Perubahan

Branch baru, Conventional Commits, pull request ke `main`, review, lalu merge. Deploy oleh Vercel.

## Menutup periode

Unduh arsip terlebih dahulu; penutupan menghapus data berjalan dan berkas struk.
