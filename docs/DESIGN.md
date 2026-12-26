# Desain PusakaEvents

Sumber: `src/app/globals.css`.

- Mobile-first, monokrom, font Geist.
- Token: `--ink #0A0A0A`, `--mute #666`, `--line #E5E5E5`, `--soft #F5F5F5`.
- Warna status: sukses `#15803D`, menunggu `#B45309`, ditolak `#B91C1C`.
- Shell navigasi: `AppShell`; modal masukan terbuka 3 detik setelah beranda untuk non-admin.
- PWA: `public/sw.js` (`pe-v3`), navigasi network-first, aset statis cache-first, `/api` tidak pernah dicache.

Kontras dan aksesibilitas **belum diaudit**.
