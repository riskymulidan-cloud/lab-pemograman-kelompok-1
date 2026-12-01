/* =========================================================
   PIRING KOS · tracking.js
   Pelacakan klik dengan Google Analytics 4 (GA4).
   Dimuat otomatis oleh components.js di semua halaman.

   Yang dicatat:
   - klik_beli      : tombol pilih paket (data-buy)
   - klik_whatsapp  : semua link ke wa.me (pesan, konsultasi, form custom)
   - klik_cta       : tombol lain yang punya atribut data-track
   - checkout_*     : langkah simulasi pembayaran (dipanggil dari paket.js)
   Setiap event membawa sumber iklan (utm_*) kalau pengunjung datang dari iklan.

   Cara mengaktifkan: buat property GA4, lalu isi GA_ID di bawah
   dengan Measurement ID (format G-XXXXXXXXXX).
   ========================================================= */
const GA_ID = "G-XXXXXXXXXX";   // [GA4 MEASUREMENT ID] ganti dengan ID asli
const GA_AKTIF = /^G-[A-Z0-9]{6,}$/.test(GA_ID) && GA_ID !== "G-XXXXXXXXXX";

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

if (GA_AKTIF) {
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", GA_ID);   // GA4 membaca utm_* dari URL halaman pertama secara otomatis
}

/* Simpan 50 event terakhir di browser untuk dicek saat uji coba
   (buka Console lalu ketik: JSON.parse(localStorage.pk_log)) */
function simpanLog(entry) {
  try {
    const log = JSON.parse(localStorage.getItem("pk_log") || "[]");
    log.push(entry);
    localStorage.setItem("pk_log", JSON.stringify(log.slice(-50)));
  } catch (e) { /* storage diblokir */ }
}

function lacak(nama, data = {}) {
  const utm = (typeof bacaUtm === "function" && bacaUtm()) || {};
  const payload = {
    ...data,
    halaman: location.pathname.split("/").pop() || "index.html",
    sumber: utm.utm_source || "langsung",
    medium: utm.utm_medium || "",
    kampanye: utm.utm_campaign || "",
    konten: utm.utm_content || ""
  };
  if (GA_AKTIF) gtag("event", nama, payload);
  simpanLog({ event: nama, ...payload, waktu: new Date().toISOString() });
}
window.lacak = lacak;

/* Satu pendengar klik untuk seluruh halaman */
document.addEventListener("click", (e) => {
  const el = e.target.closest("a, button");
  if (!el) return;
  const label = (el.dataset.track || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);

  if (el.dataset.buy) { lacak("klik_beli", { paket: el.dataset.buy, label }); return; }
  if (el.tagName === "A" && /wa\.me/.test(el.href)) { lacak("klik_whatsapp", { label }); return; }
  if (el.dataset.track) lacak("klik_cta", { label });
}, true);

/* Kunjungan halaman sudah dicatat GA4 otomatis (page_view); di sini cukup log lokal */
simpanLog({ event: "kunjungan_halaman", halaman: location.pathname.split("/").pop() || "index.html", ...((typeof bacaUtm === "function" && bacaUtm()) || {}), waktu: new Date().toISOString() });
