// Smooth scroll extra offset utk navbar fixed (opsional kalau mau lebih halus)
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      const navHeight = 64; // tinggi navbar (h-16 = 64px)
      const topPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: topPos, behavior: "smooth" });
    }
  });
});

// Form kontak sederhana
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  if (!nama || !email || !pesan) {
    statusText.textContent = "Semua kolom wajib diisi.";
    statusText.className = "text-center text-sm mt-2 text-red-500";
    return;
  }

  statusText.textContent = "Pesan berhasil dikirim! (simulasi)";
  statusText.className = "text-center text-sm mt-2 text-green-500";

  form.reset();
});
