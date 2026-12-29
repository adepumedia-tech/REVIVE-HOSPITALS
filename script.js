document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) menuButton.addEventListener("click", () => nav.classList.toggle("open"));

  const overlay = document.querySelector(".faq-overlay");
  const help = document.querySelector(".help-fab");
  const close = document.querySelector(".faq-close");
  const closeFaq = () => {
    if (!overlay) return;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
  };
  if (help && overlay) help.addEventListener("click", () => {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    const first = overlay.querySelector(".faq-close");
    if (first) first.focus();
  });
  if (close) close.addEventListener("click", closeFaq);
  if (overlay) {
    overlay.addEventListener("click", e => { if (e.target === overlay) closeFaq(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeFaq(); });
  }

  const date = document.getElementById("preferredDate");
  if (date) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    date.min = localToday;
  }
  const form = document.getElementById("appointmentForm");
  const status = document.getElementById("formStatus");
  if (form && status && new URLSearchParams(location.search).get("submitted") === "1") {
    status.textContent = "Your request was submitted. The hospital team will contact you after reviewing it.";
  }
  if (form) form.addEventListener("submit", () => {
    const button = form.querySelector('button[type="submit"]');
    if (button) { button.disabled = true; button.textContent = "Sending request…"; }
  });
});