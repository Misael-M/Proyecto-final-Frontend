function autoplayCarousel() {
  const carouselEl = document.getElementById("carousel");
  if (!carouselEl) return;

  const slideContainerEl = carouselEl.querySelector("#slide-container");
  const slideEl = carouselEl.querySelector(".slide");
  const indicadores = carouselEl.querySelectorAll(".slide-indicator");
  const backBtn = carouselEl.querySelector("#back-button");
  const forwardBtn = carouselEl.querySelector("#forward-button");

  if (!slideContainerEl || !slideEl) return;

  let slideWidth = slideEl.offsetWidth;

  const getGap = () => {
    return parseFloat(window.getComputedStyle(slideContainerEl).gap) || 10;
  };

  const esModoDesktop = () => {
    return !indicadores[2] || window.getComputedStyle(indicadores[2]).display === "none";
  };

  const getMaxScroll = () => {
    return Math.max(0, slideContainerEl.scrollWidth - slideContainerEl.clientWidth);
  };

  const actualizarIndicador = () => {
    const maxScrollLeft = getMaxScroll();
    let activeIndex = 0;

    if (esModoDesktop()) {
      activeIndex = maxScrollLeft > 0 && slideContainerEl.scrollLeft >= maxScrollLeft / 2 ? 1 : 0;
    } else {
      activeIndex = Math.round(slideContainerEl.scrollLeft / (slideWidth + getGap()));
    }

    indicadores.forEach((dot) => dot.classList.remove("active"));
    if (indicadores[activeIndex]) {
      indicadores[activeIndex].classList.add("active");
    }
  };

  const getNewScrollPosition = (arg) => {
    const gap = getGap();
    const maxScrollLeft = getMaxScroll();

    if (esModoDesktop()) {

      if (arg === "forward" || arg === "backward") {
        return slideContainerEl.scrollLeft < maxScrollLeft / 2 ? maxScrollLeft : 0;
      }
      if (typeof arg === "number") {
        return arg === 0 ? 0 : maxScrollLeft;
      }
    } else {

      if (arg === "forward") {
        const x = slideContainerEl.scrollLeft + slideWidth + gap;
        return x <= maxScrollLeft + 5 ? Math.min(x, maxScrollLeft) : 0;
      }
      if (arg === "backward") {
        const x = slideContainerEl.scrollLeft - slideWidth - gap;
        return x >= -5 ? Math.max(0, x) : maxScrollLeft;
      }
      if (typeof arg === "number") {
        return arg * (slideWidth + gap);
      }
    }

    return 0;
  };

  const navigate = (arg) => {
    slideContainerEl.scrollLeft = getNewScrollPosition(arg);
  };

  if (backBtn) {
    backBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigate("backward");
    });
  }

  if (forwardBtn) {
    forwardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigate("forward");
    });
  }

  indicadores.forEach((dot, index) => {
    dot.addEventListener("click", () => navigate(index));
    dot.addEventListener("mouseenter", () => clearInterval(autoplay));
  });

  document.addEventListener("keydown", (e) => {
    if (e.code === "ArrowLeft") {
      clearInterval(autoplay);
      navigate("backward");
    } else if (e.code === "ArrowRight") {
      clearInterval(autoplay);
      navigate("forward");
    }
  });

  slideContainerEl.addEventListener("scroll", actualizarIndicador);

  window.addEventListener("resize", () => {
    slideWidth = slideEl.offsetWidth;
    actualizarIndicador();
  });

  const autoplay = setInterval(() => navigate("forward"), 20000);
  slideContainerEl.addEventListener("mouseenter", () => clearInterval(autoplay));

  actualizarIndicador();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", autoplayCarousel);
} else {
  autoplayCarousel();
}