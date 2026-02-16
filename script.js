// Mobile menu
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger?.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", String(open));
});

// Close menu on link click (mobile)
menu?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => menu.classList.remove("is-open"));
});

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Booking form: generates WhatsApp message (fallback to email)
const form = document.getElementById("bookingForm");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const name = data.get("name")?.toString().trim() || "";
  const phone = data.get("phone")?.toString().trim() || "";
  const service = data.get("service")?.toString().trim() || "";
  const date = data.get("date")?.toString().trim() || "";
  const time = data.get("time")?.toString().trim() || "";
  const note = data.get("note")?.toString().trim() || "";

  const msg =
`Здравейте! Искам да запазя час:
Име: ${name}
Телефон: ${phone}
Услуга: ${service}
Дата: ${date}
Час: ${time}
Бележка: ${note || "-"}`;

  const waNumber = "49123456789"; // <-- смени номера (само цифри, без +)
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;

  // Try WhatsApp first
  const opened = window.open(waUrl, "_blank", "noopener,noreferrer");

  // If popup blocked, show email fallback
  if (!opened) {
    const subject = "Запазване на час";
    const body = msg.replaceAll("\n", "%0A");
    window.location.href = `mailto:booking@fadeandblade.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  }

  form.reset();
});