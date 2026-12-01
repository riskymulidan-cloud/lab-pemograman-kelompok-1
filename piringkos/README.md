# Piring Kos

Website SaaS resep dan menu diet sehat untuk anak kos: resep gratis, kalkulator BMI dan kalori, langganan menu digital mingguan, dan menu custom yang dipesan lewat WhatsApp.

- **Pemilik:** Qonita Iffatul I (qonitaiffah)
- **Pasangan (reviewer):** Shaula Putri (shaulaputri-tech)
- **Link live:** https://piringkos.qonitaiffah123.workers.dev (Cloudflare, sesuai rekomendasi dosen; versi lama: https://piringkos.netlify.app)
- **Link iklan:** https://piringkos.qonitaiffah123.workers.dev/?utm_source=instagram&utm_medium=story&utm_campaign=piringkos_launch&utm_content=story_1
- **Status:** Dikerjakan

## Deskripsi

Piring Kos membantu mahasiswa dan anak kos makan sehat dengan budget tipis dan alat masak terbatas (rice cooker, teflon). Ada 5 gaya diet: Gizi Seimbang, Defisit Kalori, Rendah Karbo, Tinggi Protein, dan Vegetarian.

| Halaman | Isi | Pengembang |
|---------|-----|------------|
| `index.html` | Beranda: 5 gaya diet, ringkasan fitur, cara pesan, FAQ | Qonita |
| `kalkulator.html` | Kalkulator BMI (kategori Kemenkes RI), kebutuhan kalori (Mifflin-St Jeor), protein, air minum, dan saran gaya diet | Qonita |
| `paket.html` | Paket langganan, sekali beli, dan layanan tambahan; preview menu; pembayaran QRIS + upload bukti (mode demo); FAQ pembayaran | Qonita |
| `custom.html` | Form Menu Custom yang dikirim ke WhatsApp | Qonita |
| `resep.html` | 25 resep gratis per gaya diet | Shaula |

## Model pendapatan (SaaS)

Piring Kos dijual **tanpa produk fisik**: yang dibeli pelanggan adalah menu digital (PDF menu 7 hari, daftar belanja, dan tips). Modelnya **freemium + langganan**.

| Lapisan | Produk | Harga | Jenis |
|---------|--------|-------|-------|
| Gratis | 25 resep, kalkulator BMI dan kalori | Rp0 | Pemancing (akuisisi pengguna) |
| Sekali beli | Menu Siap 1 Hari | Rp5.000 | Coba dulu sebelum langganan |
| Langganan | Menu Siap Mingguan | Rp12.000 / minggu | Pendapatan utama, berulang tiap minggu |
| Langganan | Menu Siap 4 Minggu | Rp40.000 / 4 minggu | Paket bulanan, hemat Rp8.000 |
| Layanan tambahan | Menu Custom | Rp12.000 / minggu | Disusun sesuai budget, alat masak, dan pantangan |

Alurnya: pengguna datang dari iklan → mencoba resep dan kalkulator gratis → membeli Menu 1 Hari → berlangganan mingguan atau bulanan. Langganan diperpanjang lewat WhatsApp (tidak ada potongan otomatis). Harga bahan dan kalori resep adalah perkiraan.

## Alur pembayaran (mode demo)

Website belum memakai pembayaran sungguhan. Alurnya dibuat lengkap supaya cara kerjanya bisa didemokan:

1. Pilih paket, gaya diet, dan hari (untuk paket 1 hari).
2. Bayar dengan QRIS. QR yang tampil adalah **QR contoh** berlabel "MODE DEMO", bukan QRIS asli.
3. Upload bukti transfer. File hanya ditampilkan di layar pengunjung, **tidak dikirim ke mana pun** (belum ada server).
4. Verifikasi (simulasi), lalu menu terbuka dan bisa dicetak/disimpan PDF.

Setiap langkah ada catatan mode demo dan tombol "Pesan Sungguhan via WhatsApp". Kode: `js/paket.js`. Rencana berikutnya: ganti dengan embed pembayaran Sumopod sesuai arahan dosen ([LINK/KODE EMBED SUMOPOD]).

## Pelacakan dan UTM

- `js/components.js` membaca `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` dari link iklan dan menyimpannya selama kunjungan. Sumber iklan juga ikut ditulis di setiap pesan WhatsApp, misalnya `(Sumber: instagram / story / piringkos_launch / story_1)`.
- `js/tracking.js` (dimuat otomatis di semua halaman) mengirim event ke Google Analytics 4:

| Event | Kapan |
|-------|-------|
| `klik_beli` | Tombol pilih paket |
| `klik_whatsapp` | Semua link WhatsApp (pesan, konsultasi, pesanan sungguhan) |
| `klik_cta` | Tombol lain bertanda `data-track` (hero, kalkulator, form custom, dll.) |
| `checkout_mulai` | Lanjut ke pembayaran |
| `checkout_upload_bukti` | Bukti transfer dikirim (demo) |
| `checkout_selesai_demo` | Pembayaran demo selesai |

GA4 aktif setelah `GA_ID` di `js/tracking.js` diisi Measurement ID asli ([GA4 MEASUREMENT ID]). Selama belum diisi, event hanya disimpan di browser (`localStorage.pk_log`) untuk uji coba.

## Hasil iklan (insight)

Diisi setelah iklan berjalan. Data dari GA4 (Reports → Acquisition → Traffic acquisition, filter sumber `instagram`) dan dari pesan WhatsApp yang mencantumkan sumber.

| Periode | Kanal | Kunjungan | Klik beli | Klik WhatsApp | Checkout demo selesai | Pesanan WhatsApp |
|---------|-------|-----------|-----------|---------------|------------------------|------------------|
| [TANGGAL] | Instagram Story | [HASIL] | [HASIL] | [HASIL] | [HASIL] | [HASIL] |

Ringkasan hasil ini dikirim ke Risky untuk tabel insight kelompok (`01-riset/5-bisnis-terpilih.md`).

## Iklan online

**Kanal:** Instagram Story dengan stiker link (link di Story bisa diklik, berbeda dengan postingan feed).

**Konten:** `assets/iklan/ig-story-1.png` (1080×1920)

**Teks pendamping (caption / teks stiker):**

> Diet sehat nggak harus mahal. Coba 25 resep gratis dan hitung kebutuhan kalorimu di Piring Kos. Menu harian mulai Rp5 ribu, cukup pakai rice cooker. Klik link!

**Link berparameter UTM:**

| Penempatan | Link |
|------------|------|
| Stiker link di Story | https://piringkos.qonitaiffah123.workers.dev/?utm_source=instagram&utm_medium=story&utm_campaign=piringkos_launch&utm_content=story_1 |
| Link di bio Instagram | https://piringkos.qonitaiffah123.workers.dev/?utm_source=instagram&utm_medium=bio&utm_campaign=piringkos_launch&utm_content=bio_link |

Arti parameter: `utm_source` = platform, `utm_medium` = jenis penempatan, `utm_campaign` = nama kampanye, `utm_content` = versi konten. Pengunjung dari link ini otomatis tercatat sumbernya di GA4 dan di setiap pesan WhatsApp yang mereka kirim.

## Struktur folder

```
piringkos/
├── index.html, resep.html, kalkulator.html, paket.html, custom.html
├── css/
│   ├── variables.css   warna, huruf, jarak (ubah tema di sini)
│   ├── style.css       gaya semua halaman + responsif
│   └── resep.css       gaya khusus halaman resep
├── js/
│   ├── icons.js        ikon SVG (pengganti emoji)
│   ├── components.js   navbar, footer, tombol WhatsApp, pengaturan situs
│   ├── data.js         gaya diet, resep, menu 7 hari, daftar belanja, paket
│   ├── tracking.js     pelacakan klik (GA4) dan sumber iklan
│   ├── beranda.js, resep.js, kalkulator.js, paket.js, custom.js
└── assets/
    ├── favicon.svg
    └── iklan/ig-story-1.png   konten iklan Instagram Story
```

## Catatan untuk halaman resep (Shaula)

- Pakai kerangka halaman yang sama: `<header id="site-header">`, `<footer id="site-footer">`, lalu muat `js/icons.js`, `js/components.js`, dan `js/data.js`.
- Data 25 resep sudah ada di `js/data.js` (`DIETS[i].resep`): nama, kalori, harga, waktu, alat, bahan, dan langkah.
- Beranda dan kalkulator menautkan ke `resep.html?diet=<id>` (`seimbang`, `defisit`, `lowcarb`, `protein`, `vegetarian`). Baca parameter itu dengan `getParam("diet")` untuk membuka gaya diet yang dipilih.
- Ikon gaya diet: `icon(d.ikon)`.

## Menjalankan dan hosting

Tidak perlu instalasi. Buka `index.html` di browser.

Website live di-host di **Cloudflare Workers & Pages** (static assets): Dashboard Cloudflare → **Create app** → seret folder `piringkos/` ke kotak *Drop a folder, or a zip* → **Deploy**. Untuk memperbarui: buka project `piringkos` → **New deployment** → upload ulang folder `piringkos/`.

## Pengembang

- Qonita Iffatul I (qonitaiffah): kerangka, beranda, kalkulator, paket, menu custom, model pendapatan, alur pembayaran demo, pelacakan, dan iklan
- Shaula Putri (shaulaputri-tech): halaman resep
