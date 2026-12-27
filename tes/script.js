
const weddingDate = new Date("December 12, 2027 08:00:00").getTime();

// OPEN INVITATION
function openInvitation() {
  document.getElementById("opening").style.display = "none";

  const main = document.getElementById("mainContent");
  main.style.display = "block";

  const music = document.getElementById("music");
  music.play().catch(() => {
    console.log("Musik perlu diputar secara manual.");
  });
}

// COUNTDOWN
function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      "HARI BAHAGIA TELAH TIBA";
    return;
  }

  document.getElementById("days").innerText =
    Math.floor(distance / (1000 * 60 * 60 * 24));

  document.getElementById("hours").innerText =
    Math.floor((distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60));

  document.getElementById("minutes").innerText =
    Math.floor((distance % (1000 * 60 * 60)) /
    (1000 * 60));

  document.getElementById("seconds").innerText =
    Math.floor((distance % (1000 * 60)) / 1000);
}

setInterval(updateCountdown, 1000);
updateCountdown();

// COPY REKENING
function copyRekening() {
  const rekening =
    document.getElementById("rekening").innerText;

  navigator.clipboard.writeText(rekening)
    .then(() => alert("Nomor rekening berhasil disalin!"))
    .catch(() => alert("Tidak dapat menyalin nomor rekening."));
}

// RSVP WHATSAPP
document.getElementById("rsvpForm").addEventListener(
  "submit", function(e) {

    e.preventDefault();

    const name =
      document.getElementById("name").value;

    const attendance =
      document.getElementById("attendance").value;

    const total =
      document.getElementById("total").value;

    const message =
      document.getElementById("message").value;

    const whatsappNumber = "6281234567890";

    const text =
      `RSVP UNDANGAN PERNIKAHAN\n\n` +
      `Nama: ${name}\n` +
      `Kehadiran: ${attendance}\n` +
      `Jumlah tamu: ${total}\n` +
      `Ucapan: ${message}`;

    const url =
      "https://wa.me/" + whatsappNumber +
      "?text=" + encodeURIComponent(text);

    window.open(url, "_blank");
  }
);

// PERSONALIZED GUEST NAME
const params = new URLSearchParams(window.location.search);
const guest = params.get("to");

if (guest) {
  document.getElementById("guestName").innerText =
    decodeURIComponent(guest.replace(/\+/g, " "));
}
