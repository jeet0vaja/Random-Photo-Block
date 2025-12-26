/******/ (() => { // webpackBootstrap
/*!***************************************!*\
  !*** ./src/polaroi-generator/view.js ***!
  \***************************************/
document.addEventListener("DOMContentLoaded", () => {
  const polaroids = document.querySelectorAll(".wp-block-create-block-polaroi-generator .polaroid");
  polaroids.forEach(polaroid => {
    const img = polaroid.querySelector("img");
    if (!img) return;

    // Create loader
    const loader = document.createElement("span");
    loader.className = "polaroid-spinner";
    polaroid.appendChild(loader);

    // Initial state
    img.classList.add("polaroid-img-loading");

    // If image is cached
    if (img.complete) {
      loader.remove();
      img.classList.remove("polaroid-img-loading");
      img.classList.add("polaroid-img-loaded");
      return;
    }

    // On load
    img.addEventListener("load", () => {
      loader.classList.add("fade-out");
      setTimeout(() => {
        loader.remove();
        img.classList.remove("polaroid-img-loading");
        img.classList.add("polaroid-img-loaded");
      }, 300);
    });

    // On error
    img.addEventListener("error", () => {
      loader.remove();
      img.classList.remove("polaroid-img-loading");
    });
  });
});
/******/ })()
;
//# sourceMappingURL=view.js.map