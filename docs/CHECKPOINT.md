# Checkpoint - PusakaEvents

Tanggal: 2026-12-26. Status: **ditangguhkan**. Commit acuan `main`: e03a1cc.

## Cara melanjutkan

1. `git clone https://github.com/pusakajeumala26/PusakaEvents.git`
2. Salin berkas dari backup lokal (folder `_Archive/PusakaApps/PusakaEvents/`) ke hasil clone dengan path relatif yang sama.
3. Ikuti [WORKFLOW.md](WORKFLOW.md).
4. Kerjakan GitHub Issues `[Langkah NN]` sesuai urutan.

## Berkas di backup lokal (hanya nama)

- `.env.local`, `.neon`, `desktop.ini`
- `graphify-out/` (tanpa cache)

Backup bersama: data peserta di `.Data/` (spreadsheet, foto, dua script PowerShell) dan git bundle semua repo di `_bundles/`. Integritas: `MANIFEST.sha256.txt` (SHA-256).

Tidak di-backup, bisa dibuat ulang: `node_modules`, `.next`, client Prisma (`npm ci`).

## Sudah selesai

- Fitur di [PRD.md](PRD.md).
- 41 test lulus.

## Belum selesai / belum diverifikasi

- `typecheck` belum terverifikasi: client Prisma lokal usang dan engine tidak bisa diunduh di lingkungan audit.
- `build` belum diverifikasi.
- Perilaku produksi dan env Vercel belum diverifikasi.
- Belum ada lint dan CI.
