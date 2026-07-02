// ============================================================
// Taquizas Julian – Booking Form Handler
// When someone submits the form, it opens WhatsApp with all
// the event details pre-filled so you get it right on your phone.
// ============================================================

// Replace with your actual WhatsApp number
// Format: country code + number, no spaces or dashes
// Example: US number (510) 555-1234 → "15105551234"
const WHATSAPP_NUMBER = "1XXXXXXXXXX";

document.getElementById("booking-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = e.target;

  const name     = form.name.value.trim();
  const phone    = form.phone.value.trim();
  const email    = form.email.value.trim();
  const date     = form.date.value;
  const guests   = form.guests.value.trim();
  const pkg      = form.package.value;
  const location = form.location.value.trim();
  const notes    = form.notes.value.trim();

  const meats = [...document.querySelectorAll('input[name="meats"]:checked')]
    .map(cb => cb.value).join(", ") || "Not specified";

  const extras = [...document.querySelectorAll('input[name="extras"]:checked')]
    .map(cb => cb.value).join(", ") || "None";

  if (!name || !phone || !date || !guests || !location) {
    alert("Please fill in all required fields (marked with *).");
    return;
  }

  const pkgLabel = {
    "50":     "50 Guests – Starter",
    "100":    "100 Guests – Full Fiesta",
    "custom": "Custom / Not sure yet",
    "":       "Not selected"
  }[pkg] || pkg;

  const message =
    `*NEW BOOKING REQUEST - Taquizas Julian*\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Email: ${email || "Not provided"}\n\n` +
    `Event Date: ${formatDate(date)}\n` +
    `Guests: ${guests}\n` +
    `Package: ${pkgLabel}\n` +
    `Location: ${location}\n\n` +
    `Meats: ${meats}\n` +
    `Extras: ${extras}\n\n` +
    `Notes: ${notes || "None"}`;

  const encodedMsg = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`, "_blank");

  document.getElementById("submit-btn").disabled = true;
  document.getElementById("booking-form").classList.add("hidden");
  document.getElementById("form-success").classList.remove("hidden");
  document.getElementById("form-success").scrollIntoView({ behavior: "smooth", block: "center" });
});

function formatDate(dateStr) {
  if (!dateStr) return "Not specified";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
}