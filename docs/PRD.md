# PRD PusakaEvents

## Tujuan

Aplikasi mobile-first untuk mengelola iuran kas anggota: pendaftaran, unggah bukti bayar, verifikasi, rekap, dan penutupan periode.

## Peran

- **Anggota**: mendaftar dengan struk, login, melihat status, mengirim ulang struk, memberi masukan.
- **Admin**: verifikasi, kelola anggota, impor/ekspor, pengaturan.
- **Super admin**: password admin, koneksi MCP, tutup periode.

## Fitur yang ada di kode

1. Beranda pendaftaran dan login anggota.
2. Daftar dan detail anggota, verifikasi (terima/tolak), rekap.
3. Impor data (maksimal 500 baris), ekspor CSV/JSON/template.
4. Tutup periode dengan arsip ZIP dan CSV.
5. Feedback publik dengan antrean ke portfolio.
6. PWA dengan halaman offline.

## Definisi "rilis publik"

Orang lain dapat clone, mengisi env sendiri, menjalankan, dan memakai aplikasi dengan aman: setup bersih berhasil; lint, test, dan build lulus; tidak ada celah keamanan/privasi yang diketahui; ada CI; dokumen sesuai kode. Sisa pekerjaan dilacak di GitHub Issues berjudul `[Langkah NN]`.
