"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(expanded));
    navigation.classList.toggle("is-open", expanded);
  });
}

function connectService(key, prefix, label) {
  const link = document.querySelector(`#${prefix}-link`);
  if (!link) return;
  const status = document.querySelector(`#${prefix}-status`);
  const rawUrl = window.siteConfig?.[key];
  if (!rawUrl) return;
  let url;
  try {
    url = new URL(rawUrl);
    if (url.protocol !== "https:" || url.username || url.password) {
      throw new Error("A public HTTPS URL without credentials is required.");
    }
  } catch (error) {
    console.error(`Invalid ${label} configuration:`, error);
    status.textContent = `${label} is temporarily unavailable because its link is not configured correctly.`;
    return;
  }
  link.href = url.href;
  link.hidden = false;
  status.hidden = true;
}

connectService("microsoftBookingsUrl", "bookings", "Microsoft Bookings");
connectService("revolutPaymentUrl", "revolut", "Revolut payments");

const signupForm = document.querySelector("#group-signup-form");
if (signupForm) {
  const nameInput = document.querySelector("#signup-name");
  const emailInput = document.querySelector("#signup-email");
  const messageInput = document.querySelector("#signup-message");
  const signupStatus = document.querySelector("#signup-status");
  signupForm.hidden = false;
  nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    nameInput.setCustomValidity(nameInput.value.trim() ? "" : "Please enter your name.");
    if (!signupForm.reportValidity()) return;
    const body = [
      "Hello Michelle,",
      "",
      "I would like to register my interest in Ditch Dieting, the four-week group programme.",
      `Name: ${nameInput.value.trim()}`,
      `Reply email: ${emailInput.value.trim()}`,
      "",
      `Preferred times or question: ${messageInput.value.trim() || "Not provided"}`,
      "",
      "Please let me know the available dates, fee and next steps."
    ].join("\r\n");
    const subject = encodeURIComponent("Ditch Dieting interest");
    const emailUrl = `mailto:michelleloughlin54@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
    signupStatus.textContent = "Your email draft is ready to open. Please review and send it in your email app; nothing has been submitted by this website. If no app opens, use the email address below.";
    signupStatus.hidden = false;
    window.location.href = emailUrl;
  });
}
