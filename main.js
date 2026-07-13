(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ------------------------------------------------------------------ */
  /* Scroll reveal                                                       */
  /* ------------------------------------------------------------------ */

  function initScrollReveal() {
    var targets = document.querySelectorAll("[data-reveal]");

    if (!targets.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Carousel                                                             */
  /* ------------------------------------------------------------------ */

  function initCarousel(root) {
    var slides = Array.prototype.slice.call(
      root.querySelectorAll("[data-carousel-slide]")
    );
    var dots = Array.prototype.slice.call(
      root.querySelectorAll("[data-carousel-dot]")
    );
    var prevBtn = root.querySelector("[data-carousel-prev]");
    var nextBtn = root.querySelector("[data-carousel-next]");

    if (!slides.length) return;

    var current = 0;
    var autoAdvanceMs = 6000;
    var timer = null;

    function goTo(index) {
      var next = (index + slides.length) % slides.length;

      slides[current].classList.remove("is-active");
      dots[current] && dots[current].classList.remove("is-active");
      dots[current] && dots[current].removeAttribute("aria-current");

      current = next;

      slides[current].classList.add("is-active");
      dots[current] && dots[current].classList.add("is-active");
      dots[current] && dots[current].setAttribute("aria-current", "true");
    }

    function nextSlide() {
      goTo(current + 1);
    }

    function prevSlide() {
      goTo(current - 1);
    }

    function startAuto() {
      if (prefersReducedMotion) return;
      stopAuto();
      timer = window.setInterval(nextSlide, autoAdvanceMs);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        prevSlide();
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        nextSlide();
        startAuto();
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        goTo(i);
        startAuto();
      });
    });

    root.addEventListener("mouseenter", stopAuto);
    root.addEventListener("mouseleave", startAuto);
    root.addEventListener("focusin", stopAuto);
    root.addEventListener("focusout", startAuto);

    /* Touch / swipe support */
    var touchStartX = 0;
    var touchEndX = 0;
    var swipeThreshold = 40;

    root.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
        stopAuto();
      },
      { passive: true }
    );

    root.addEventListener(
      "touchend",
      function (e) {
        touchEndX = e.changedTouches[0].screenX;
        var delta = touchEndX - touchStartX;

        if (Math.abs(delta) > swipeThreshold) {
          if (delta < 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }

        startAuto();
      },
      { passive: true }
    );

    startAuto();
  }

  function initCarousels() {
    var carousels = document.querySelectorAll("[data-carousel]");
    carousels.forEach(initCarousel);
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                 */
  /* ------------------------------------------------------------------ */

  document.addEventListener("DOMContentLoaded", function () {
    initScrollReveal();
    initCarousels();
  });
})();
