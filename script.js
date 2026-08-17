const CONTRACT_ADDRESS = "CA - SOOOOOOOON";

const contractEl = document.getElementById("contractAddress");
const copyButton = document.getElementById("copyContract");
const copyStatus = document.getElementById("copyStatus");

if (contractEl) {
  contractEl.textContent = CONTRACT_ADDRESS;
}

copyButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONTRACT_ADDRESS);
    copyButton.textContent = "COPIED";
    copyStatus.textContent = "CONTRACT COPIED ✓";
    setTimeout(() => {
      copyButton.textContent = "COPY";
      copyStatus.textContent = "";
    }, 1800);
  } catch {
    copyStatus.textContent = "COPY FAILED — SELECT THE ADDRESS MANUALLY";
  }
});

// Very subtle cursor movement on desktop: keeps the site alive without
// turning it into a flashy animation-heavy landing page.
const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image-frame");

window.addEventListener("pointermove", (event) => {
  if (!hero || !heroImage || window.innerWidth < 900) return;

  const x = (event.clientX / window.innerWidth - 0.5) * 2;
  const y = (event.clientY / window.innerHeight - 0.5) * 2;

  heroImage.style.transform =
    `translate(${x * 4}px, ${y * 4}px) rotate(-1.2deg)`;
});

// Smoothly close the tiny motion when leaving the page.
document.addEventListener("mouseleave", () => {
  if (heroImage) heroImage.style.transform = "translate(0, 0) rotate(-1.2deg)";
});


