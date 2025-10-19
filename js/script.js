// Smooth scroll to features
document.getElementById("scrollFeatures").addEventListener("click", (e) => {
  e.preventDefault();
  console.log("Watch Demo clicked - scrolling to features");
  document.getElementById("features").scrollIntoView({ behavior: "smooth" });
});

// Modal open/close
const modal = document.getElementById("demoModal");
const openBtns = [
  document.getElementById("openModal"),
  document.getElementById("openModalBottom"),
  document.getElementById("openModalMobile"),
  document.getElementById("openModalHero"),
];
const closeBtn = document.getElementById("closeModal");

openBtns.forEach(
  (btn) =>
    btn &&
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Modal button clicked:", btn.id);
      modal.classList.remove("hidden");
      modal.setAttribute("aria-hidden", "false");
    })
);
closeBtn &&
  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  });
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  }
});

// Intersection Observer fade-in
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// Enhanced counter animation
const counters = document.querySelectorAll(".counter");
let counterTriggered = false;

// Modern easing functions
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toLocaleString();
}

function animateCounter(el, target) {
  const duration = 3000;
  const start = performance.now();
  const statCard = el.closest(".stat");

  // Get the symbol span (the next sibling)
  const symbolSpan = el.nextElementSibling;
  const symbol = symbolSpan ? symbolSpan.textContent : "";

  // Hide the static symbol during animation
  if (symbolSpan) {
    symbolSpan.style.opacity = "0";
  }

  // Modern entrance animation
  el.style.transform = "scale(0.8) translateY(20px)";
  el.style.opacity = "0.7";
  el.style.transition = "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)";

  // Add modern glow effect to card
  statCard.style.background =
    "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)";
  statCard.style.boxShadow =
    "0 20px 40px rgba(30, 64, 175, 0.1), 0 0 0 1px rgba(30, 64, 175, 0.05)";
  statCard.style.transform = "translateY(-8px)";

  // Animate in the element
  setTimeout(() => {
    el.style.transform = "scale(1) translateY(0)";
    el.style.opacity = "1";
  }, 100);

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const easedProgress = easeOutExpo(progress);
    const currentValue = Math.floor(easedProgress * target);

    // Add subtle bounce effect during animation
    const bounceScale = 1 + Math.sin(progress * Math.PI * 4) * 0.05;
    el.style.transform = `scale(${bounceScale}) translateY(0)`;

    // Include symbol in the animated text
    el.textContent = formatNumber(currentValue) + symbol;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      // Modern completion animation
      el.style.transform = "scale(1.05)";
      el.style.color = "#10b981";
      el.style.textShadow = "0 0 20px rgba(16, 185, 129, 0.3)";

      // Add success pulse effect
      statCard.style.boxShadow =
        "0 25px 50px rgba(16, 185, 129, 0.2), 0 0 0 1px rgba(16, 185, 129, 0.1)";

      setTimeout(() => {
        el.style.transform = "scale(1)";
        el.style.color = "#1e40af";
        el.style.textShadow = "0 2px 4px rgba(30, 64, 175, 0.1)";
        statCard.style.boxShadow =
          "0 8px 32px rgba(30, 64, 175, 0.15), 0 0 0 1px rgba(30, 64, 175, 0.1)";
      }, 800);
    }
  }
  requestAnimationFrame(update);
}

const statsSection = document.getElementById("stats");
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !counterTriggered) {
        counterTriggered = true;

        // Modern staggered animation with wave effect
        counters.forEach((counter, index) => {
          setTimeout(() => {
            // Add modern entrance effect to the entire stats section
            const statsGrid = document.querySelector(".stats-grid");
            statsGrid.style.transform = "translateY(0)";
            statsGrid.style.opacity = "1";

            animateCounter(counter, parseInt(counter.dataset.target));
          }, index * 300);
        });
      }
    });
  },
  { threshold: 0.3 }
);
statsObserver.observe(statsSection);

// Simple form submit (prevent real submission)
document.getElementById("demoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your demo request has been submitted.");
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
});

// Mobile hamburger slide-down
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  mobileMenu.style.display = "block"; // ensure visible for transition
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
});

// Auto-close on link click with smooth scroll
document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: "smooth" });
    }
    mobileMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  });
});
