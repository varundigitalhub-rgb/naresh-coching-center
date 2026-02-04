// Naresh Coaching Center - Global JS

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initThemeToggle();
  initScrollTop();
  initStatCounters();
  initTestimonials();
  initGalleryLightbox();
  initForms();
});

function initMobileNav() {
  // Use event delegation so the hamburger works even when navbar is injected later
  document.addEventListener("click", (event) => {
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    if (!mobileMenu) return;

    const toggleButton = event.target.closest("[data-toggle=mobile-nav]");
    const closeLink = event.target.closest("[data-close-menu]");

    if (toggleButton) {
      mobileMenu.classList.toggle("open");
    }

    if (closeLink) {
      mobileMenu.classList.remove("open");
    }
  });
}

function initThemeToggle() {
  const stored = localStorage.getItem("ncc-theme");
  if (stored === "dark") {
    document.body.classList.add("dark");
  }

  // Theme toggle also uses delegation so it works on dynamically loaded navbar
  document.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-theme-toggle]");
    if (!toggle) return;

    document.body.classList.toggle("dark");
    const mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("ncc-theme", mode);
  });
}

function initScrollTop() {
  const btn = document.querySelector("[data-scroll-top]");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 320) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initStatCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target || "0", 10);
        const duration = 1300;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const value = Math.floor(target * easeOutExpo(progress));
          el.textContent = value.toLocaleString();
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };

        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => observer.observe(c));
}

function easeOutExpo(x) {
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function initTestimonials() {
  const track = document.querySelector("[data-testimonial-track]");
  const dots = document.querySelectorAll("[data-testimonial-dot]");
  if (!track || !dots.length) return;

  let index = 0;

  function goTo(i) {
    index = i;
    const offset = -i * 100;
    track.style.transform = `translateX(${offset}%)`;
    dots.forEach((d, idx) => {
      d.classList.toggle("active", idx === i);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => goTo(i));
  });

  setInterval(() => {
    goTo((index + 1) % dots.length);
  }, 7000);
}

function initGalleryLightbox() {
  const items = document.querySelectorAll("[data-lightbox-src]");
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImg = document.querySelector("[data-lightbox-image]");
  const lightboxClose = document.querySelector("[data-lightbox-close]");

  if (!items.length || !lightbox || !lightboxImg || !lightboxClose) return;

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const src = item.getAttribute("data-lightbox-src");
      lightboxImg.src = src;
      lightbox.classList.add("open");
    });
  });

  lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("open");
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("open");
    }
  });
}

function initForms() {
  const forms = document.querySelectorAll("[data-validate=form]");
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const requiredFields = form.querySelectorAll("[data-required]");
      let valid = true;

      requiredFields.forEach((field) => {
        const value = field.value.trim();
        const errorEl = field.parentElement.querySelector(".form-error");
        let error = "";

        if (!value) {
          error = "This field is required.";
        } else if (field.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
          error = "Please enter a valid email address.";
        } else if (
          field.name === "phone" &&
          !/^[0-9+\-\s]{7,15}$/.test(value)
        ) {
          error = "Please enter a valid phone number.";
        }

        if (error) {
          valid = false;
          if (errorEl) {
            errorEl.textContent = error;
            errorEl.classList.add("visible");
          }
        } else if (errorEl) {
          errorEl.textContent = "";
          errorEl.classList.remove("visible");
        }
      });

      if (!valid) return;

      alert("Thank you! Your form has been submitted. Our team will contact you shortly.");
      form.reset();
    });
  });
}

function openWhatsApp() {
  const phone = "918000000000";
  const msg = encodeURIComponent(
    "Hello Naresh Coaching Center, I would like to know more about admissions."
  );
  window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
}
