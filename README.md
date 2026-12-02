# veriv-fiberone (`veriv.fiberone.net.id`)

Portal verifikasi QR dokumen resmi **FiberOne** (Formulir Berlangganan, Konfirmasi Penjualan, Berita Acara Instalasi, Surat Pernyataan).

## Setup & Development

```bash
npm install
npm run dev
```

Atur URL backend `fiber-one` di `.env` (lokal) dan `.env.production` (production):

```env
VITE_API_BASE_URL=https://DOMAIN-FIBERONE-ANDA
```

## Build Production

```bash
npm run build
```

Hasil build berada di folder `dist/`. Arahkan Nginx `veriv.fiberone.net.id` ke folder `dist/` dengan SPA fallback:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

