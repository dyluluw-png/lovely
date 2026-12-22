// ====== FUNGSI PINDAH HALAMAN ======
function goToPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");
}

// Tombol pindah halaman via atribut data-go
document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => {
    goToPage(btn.dataset.go);
  });
});

// ====== RESPON TOMBOL UNDANGAN (HALAMAN 1) ======
const yesBtn = document.getElementById("yesBtn");
const maybeBtn = document.getElementById("maybeBtn");
const rsvpReply = document.getElementById("rsvpReply");

yesBtn.addEventListener("click", () => {
  goToPage("page2");
});

maybeBtn.addEventListener("click", () => {
  rsvpReply.textContent = "Siap, kabari saja kalau sudah tahu waktunya ya 🌸";
  rsvpReply.classList.remove("hidden");
});

// ====== SLIDER 3 FOTO (HALAMAN 2) ======
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}

document.getElementById("prevSlide").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

document.getElementById("nextSlide").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showSlide(Number(dot.dataset.index));
  });
});

// ====== KOTAK KADO (HALAMAN 3) ======
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

giftBox.addEventListener("click", () => {
  giftBox.classList.toggle("opened");
  giftMessage.classList.toggle("hidden");
});

// ====== EFEK KONFETI DI HALAMAN 2 ======
const confettiLayer = document.getElementById("confettiLayer");
const confettiColors = ["#ff4d6d", "#ff758f", "#ffb3c6", "#ffccd5", "#fff0f3", "#c9184a"];

function launchConfetti(count = 36) {
  if (!confettiLayer) return;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.classList.add("confetti-piece");

    const size = Math.floor(Math.random() * 7) + 7; // 7px - 13px
    const left = Math.random() * 100; // posisi horizontal (%)
    const duration = (Math.random() * 1.4 + 1.6).toFixed(2); // 1.6s - 3.0s
    const delay = (Math.random() * 0.35).toFixed(2);
    const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];

    piece.style.width = `${size}px`;
    piece.style.height = `${Math.max(6, Math.round(size * 0.65))}px`;
    piece.style.left = `${left}%`;
    piece.style.backgroundColor = color;
    piece.style.animationDuration = `${duration}s`;
    piece.style.animationDelay = `${delay}s`;

    confettiLayer.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, (Number(duration) + Number(delay) + 0.2) * 1000);
  }
}
