const printButton = document.querySelector("[data-print]");

if (printButton instanceof HTMLButtonElement) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
