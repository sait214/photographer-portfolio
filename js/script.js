const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".top-nav nav");
const filters = document.querySelectorAll(".pill");
const cards = document.querySelectorAll(".gallery-grid .card");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = lightbox?.querySelector("img");
const lightboxClose = document.querySelector(".lightbox-close");
const videobox = document.querySelector(".videobox");
const videoFrame = videobox?.querySelector("iframe");
const videoboxClose = document.querySelector(".videobox-close");
const vlogCards = document.querySelectorAll(".vlog-card, .featured-vlog");
const hero = document.querySelector(".hero");
const heroFrames = document.querySelector(".hero-frames");
const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");
const animateTargets = document.querySelectorAll("[data-animate]");
let activeSlide = 0;
let sliderInterval;

const setPageReady = () => document.body.classList.add("page-ready");
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setPageReady);
} else {
  setPageReady();
}

navToggle?.addEventListener("click", () => {
  navMenu?.classList.toggle("open");
});

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.filter;
    cards.forEach((card) => {
      const visible = target === "all" || card.dataset.category === target;
      card.style.display = visible ? "block" : "none";
    });
  });
});

const openLightbox = (img) => {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt || "Expanded view";
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
};

const closeLightbox = () => {
  if (!lightbox || !lightboxImg) return;
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  lightboxImg.alt = "Expanded view";
};

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    if (!img) return;
    openLightbox(img);
  });
});

lightboxClose?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

const openVideo = (videoId) => {
  if (!videobox || !videoFrame) return;
  videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  videobox.classList.add("active");
  videobox.setAttribute("aria-hidden", "false");
};

const closeVideo = () => {
  if (!videobox || !videoFrame) return;
  videobox.classList.remove("active");
  videobox.setAttribute("aria-hidden", "true");
  videoFrame.src = "";
};

vlogCards.forEach((card) => {
  card.addEventListener("click", () => {
    const id = card.getAttribute("data-video-id");
    if (!id) return;
    openVideo(id);
  });
});

videoboxClose?.addEventListener("click", closeVideo);

videobox?.addEventListener("click", (e) => {
  if (e.target === videobox) closeVideo();
});

const showSlide = (idx) => {
  testimonials.forEach((slide, i) => {
    slide.classList.toggle("active", i === idx);
  });
};

const nextSlide = () => {
  activeSlide = (activeSlide + 1) % testimonials.length;
  showSlide(activeSlide);
};

const prevSlideFn = () => {
  activeSlide = (activeSlide - 1 + testimonials.length) % testimonials.length;
  showSlide(activeSlide);
};

nextBtn?.addEventListener("click", () => {
  nextSlide();
  restartAuto();
});

prevBtn?.addEventListener("click", () => {
  prevSlideFn();
  restartAuto();
});

const startAuto = () => {
  sliderInterval = setInterval(nextSlide, 5000);
};

const restartAuto = () => {
  clearInterval(sliderInterval);
  startAuto();
};

if (testimonials.length) {
  startAuto();
}

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

animateTargets.forEach((el) => observer.observe(el));


const parallax = () => {
  if (!hero || !heroFrames) return;
  const rect = hero.getBoundingClientRect();
  const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
  const translate = progress * 14;
  heroFrames.style.setProperty("--parallaxY", `${translate}px`);
};

let ticking = false;
const handleScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    parallax();
    ticking = false;
  });
};

parallax();
window.addEventListener("scroll", handleScroll, { passive: true });
