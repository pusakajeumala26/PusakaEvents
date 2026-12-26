# Spesifikasi PusakaEvents

## Halaman

`/`, `/anggota`, `/anggota/[id]`, `/verifikasi`, `/rekap`, `/pengaturan`, `/masukan`, `/feedback`, `/super-admin/mcp`, `/super-admin/security`, `/offline`.

## API (`src/app/api`)

| Route | Fungsi |
| --- | --- |
| `members` (POST) | pendaftaran dengan struk |
| `members/[id]` (DELETE), `.../verify`, `.../receipt` | hapus, verifikasi (admin); struk (admin atau pemilik) |
| `me/login`, `me/logout`, `me/receipt` | sesi anggota dan kirim ulang struk |
| `feedback` | kirim masukan |
| `admin/login`, `logout`, `session`, `settings`, `import`, `export`, `feedback/[id]/*` | operasi admin |
| `admin/password`, `portfolio`, `super-admin/*`, `period/*` | operasi super admin |
| `cron/feedback` | pengiriman ulang antrean |

## Aturan

- Kode negara: +62, +60, +65, +966, +20, +90, +212, +1.
- Password minimal 8 karakter.
- Berkas input maksimal 10 MB; struk maksimal 4 MB, sisi terpanjang 1600 px.
- Nominal awal 10.000 dan target 36; dapat diubah di Pengaturan.
- Tutup periode: perlu super admin dan password admin yang sudah pernah diganti; arsip dibuat di browser; setelah itu data anggota direset, riwayat dan berkas `struk/` dihapus.
- Batas percobaan: login admin 8/10 menit, super admin 5/15 menit, login anggota 20 per IP dan 8 per nomor per 10 menit.
