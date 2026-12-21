(function () {
  const lightbox = document.getElementById("actuality-lightbox");
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector(".actuality-lightbox__img");
  const closeBtn = lightbox.querySelector(".actuality-lightbox__close");
  const links = document.querySelectorAll(".actuality .picturePaques a[href]");

  if (!lightboxImg || !closeBtn) return;

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
    document.body.style.overflow = "";
  }

  links.forEach(function (link) {
    link.classList.add("actuality-img-enlarge");
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const thumb = link.querySelector("img");
      openLightbox(link.getAttribute("href"), thumb ? thumb.alt : "");
    });
  });

  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
})();

(function () {
  const popup = document.getElementById("popup-actuality-buche-info");
  if (!popup) return;

  const dismissSelectors = "[data-close-actuality-buche-popup]";

  function closeBucheNoticePopup() {
    popup.classList.remove("active");
    document.body.classList.remove("popup-open");
  }

  function openBucheNoticePopup() {
    popup.classList.add("active");
    document.body.classList.add("popup-open");
  }

  document.querySelectorAll(dismissSelectors).forEach(function (el) {
    el.addEventListener("click", closeBucheNoticePopup);
  });

  popup.addEventListener("click", function (event) {
    if (event.target === popup) closeBucheNoticePopup();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && popup.classList.contains("active")) {
      closeBucheNoticePopup();
    }
  });

  window.addEventListener("load", function () {
    setTimeout(openBucheNoticePopup, 500);
  });
})();