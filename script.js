// Countdown ke 12 Agustus 2025 pukul 17:00
const countdownEl = document.getElementById("countdown");
const targetDate = new Date("2025-08-12T17:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff < 0) {
    countdownEl.textContent = "Selamat datang di hari spesial!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEl.textContent = `${days}h ${hours}j ${minutes}m ${seconds}d`;
}, 1000);

// Form konfirmasi
document.getElementById("form-konfirmasi").addEventListener("submit", function(e) {
  e.preventDefault();
  const nama = e.target.nama.value;
  const jumlah = e.target.jumlah.value;
  const pesan = e.target.pesan.value;

  document.getElementById("pesan-konfirmasi").textContent =
    `Terima kasih ${nama}, untuk ${jumlah} orang.`;

  // Buat link WhatsApp
  const linkWA = `https://wa.me/?text=Halo%20saya%20${encodeURIComponent(nama)}%20akan%20hadir%20di%20ulang%20tahun%20Anugrah!`;
  document.getElementById("whatsapp-share").href = linkWA;

  e.target.reset();
});

// Form pemesanan MomentoWeb
document.getElementById("form-pesan").addEventListener("submit", function(e) {
  e.preventDefault();
  const nama = e.target.nama.value;
  const kontak = e.target.kontak.value;
  const catatan = e.target.catatan.value;

  document.getElementById("pesan-pemesanan").textContent =
    `Terima kasih ${nama}, kami akan menghubungi Anda di WhatsApp: ${kontak}.`;

  e.target.reset();
});