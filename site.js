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
