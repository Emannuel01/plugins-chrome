(function () {
  "use strict";

  function isBillingFlashSection(el) {
    if (!(el instanceof HTMLElement) || el.tagName !== "SECTION") return false;
    if (!el.classList.contains("flash-error")) return false;
    const billing = el.querySelector(
      'a[href*="settings/billing/payment_information"]'
    );
    if (!billing) return false;
    const t = (el.textContent || "").toLowerCase();
    return (
      t.includes("problem billing") || t.includes("billing your account")
    );
  }

  function removeFrom(root) {
    root.querySelectorAll("section.flash-error").forEach((el) => {
      if (isBillingFlashSection(el)) el.remove();
    });
  }

  function sweep() {
    removeFrom(document);
  }

  sweep();

  const observer = new MutationObserver(() => sweep());
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
