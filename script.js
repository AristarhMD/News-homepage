const openMobNavEl = document.querySelector(".open-expended-nav");
const overlayEl = document.querySelector(".overlay");
const closeMobNavEl = document.querySelector(".close-expened-nav");
const hiddenNavEl = document.querySelector(".expended-nav");

function toggleMobNav() {
  hiddenNavEl.classList.toggle("open");
  overlayEl.classList.toggle("show");
}

openMobNavEl.addEventListener("click", () => {
  toggleMobNav();
});
closeMobNavEl.addEventListener("click", () => {
  toggleMobNav();
});
