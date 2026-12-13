/* ==========================================================================
   Hansika Thatikonda — Portfolio Interactions
   ========================================================================== */

const TYPEWRITER_ROLES = [
  "Aspiring Data Science Professional",
  "Python & SQL Developer",
  "AI & Generative AI Explorer",
  "Full-Stack Web Developer"
];

const PROJECT_DETAILS = {
  neurosql: {
    category: "AI • Generative AI • Databases",
    title: "NeuroSQL",
    tagline: "Intelligent Database Querying Using Natural Language",
    liveDemo: "https://neurosql.onrender.com/",
    github: "https://github.com/Hansika013/NeuroSQL",
    image: "assets/projects/neurosql.jpg",
    imageAlt: "NeuroSQL web application interface preview",
    problem:
      "Non-technical users and analysts often need insights from MySQL or PostgreSQL databases without writing complex multi-table SQL joins manually.",
    architecture:
      "Natural-language question -> RAG schema retrieval (tables, columns, relationships) -> Multi-LLM orchestration (Gemini) for query generation, validation, and self-correction.",
    bullets: [
      "Developed an AI-powered database assistant that converts natural language questions into SQL queries for MySQL and PostgreSQL databases.",
      "Implemented RAG-based schema retrieval to identify relevant tables, columns, and relationships for accurate SQL generation.",
      "Built an LLM-powered architecture using Gemini for query generation, reasoning, validation, and self-correction."
    ],
    tags: ["Python", "RAG", "Gemini", "MySQL", "PostgreSQL"]
  },
  timebank: {
    category: "Deployed • Full-Stack Web",
    title: "Digital Citizen Time Bank System",
    tagline: "Community Time-Credit Service Exchange Platform",
    liveDemo: "https://digital-citizen-time-bank.vercel.app/",
    github: "https://github.com/Hansika013/Digital-citizen-time-bank",
    image: "assets/projects/timebank.jpg",
    imageAlt: "Digital Citizen Time Bank - TimeTogether web application interface preview",
    problem:
      "Local communities need a trustworthy, cashless way to exchange everyday skills and services based on time contributed rather than currency.",
    architecture:
      "Typed React + Vite + Tailwind CSS client -> Firebase Authentication for user identity -> Cloud Firestore for service postings, requests, transactions, and credit balances.",
    bullets: [
      "Developed a web-based service exchange platform using React, Vite, TypeScript, Tailwind CSS, and Firebase.",
      "Implemented a time-credit system where users earn credits by providing services and spend credits when requesting services.",
      "Integrated Firebase Authentication and Firestore to provide secure user authentication and reliable data storage.",
      "Developed modules for service posting, service requests, transaction management, and user dashboards to streamline service exchange."
    ],
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Firebase Auth", "Firestore"]
  },
  deepfake: {
    category: "Machine Learning • Audio Processing",
    title: "AI Deepfake Voice Detection",
    tagline: "Synthetic vs. Genuine Speech Classification",
    problem:
      "Increasingly realistic AI-generated voices create security and verification risks, requiring automated detection of synthetic speech patterns.",
    architecture:
      "Raw voice recording -> Python + Librosa audio preprocessing & numerical feature extraction -> Scikit-learn classifier distinguishing real vs. AI-generated speech.",
    bullets: [
      "Developed a machine learning-based system to identify AI-generated fake voices and distinguish them from genuine human speech.",
      "Utilized Python and Librosa for audio processing and feature extraction to convert voice recordings into numerical representations.",
      "Applied Scikit-learn for machine learning-based classification of real and AI-generated audio.",
      "Explored audio analysis and machine learning techniques to understand challenges in detecting synthetic voice recordings."
    ],
    tags: ["Python", "Librosa", "Scikit-learn", "Machine Learning", "Audio Analysis"]
  },
  carrental: {
    category: "Web Application • PHP & SQL",
    title: "Car Rental System",
    tagline: "Responsive Vehicle Booking & Management Portal",
    problem:
      "Managing vehicle availability, customer records, and rental bookings requires a clear web workflow with reliable validation and record storage.",
    architecture:
      "Responsive HTML/CSS/JavaScript frontend with client-side form validation -> PHP server handlers -> Relational database storing customer and vehicle records.",
    bullets: [
      "Developed a responsive web interface using HTML, CSS, and JavaScript for booking and managing rentals.",
      "Implemented backend functionality using PHP to process user requests and manage system data.",
      "Designed a simple database structure to maintain customer and vehicle records.",
      "Enhanced usability through form validation and intuitive navigation."
    ],
    tags: ["HTML", "CSS", "JavaScript", "PHP", "Database Design"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initTypewriter();
  initThemeToggle(root);
  initAccentToggle(root);
  initScrollProgress();
  initMobileNav();
  initSkillSearch();
  initProjectModal();
  initCertificateModal();
  initCertificateToggle();
  initCopyButtons();
  initContactForm();
  initScrollReveal();
  initActiveNavHighlight();
});

function initTypewriter() {
  const el = document.getElementById("typewriter-text");
  if (!el) return;

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  const tick = () => {
    const word = TYPEWRITER_ROLES[roleIdx];
    charIdx += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIdx);

    let delay = deleting ? 40 : 75;
    if (!deleting && charIdx === word.length) {
      delay = 1400;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % TYPEWRITER_ROLES.length;
      delay = 280;
    }
    setTimeout(tick, delay);
  };
  tick();
}

function initThemeToggle(root) {
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme-v2");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (!toggleBtn) return;
  toggleBtn.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme-v2", nextTheme);
    showToast(`Switched to ${nextTheme} theme`);
  });
}

function initAccentToggle(root) {
  const accents = ["terracotta", "sage", "cobalt"];
  const savedAccent = localStorage.getItem("portfolio-accent");
  if (accents.includes(savedAccent)) {
    root.setAttribute("data-accent", savedAccent);
  }

  const btn = document.getElementById("accent-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = root.getAttribute("data-accent") || "terracotta";
    const next = accents[(accents.indexOf(current) + 1) % accents.length];
    root.setAttribute("data-accent", next);
    localStorage.setItem("portfolio-accent", next);
    showToast(`Accent: ${next}`);
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const scrollMax = doc.scrollHeight - doc.clientHeight;
    const ratio = scrollMax > 0 ? (window.scrollY / scrollMax) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, ratio))}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initMobileNav() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initSkillSearch() {
  const input = document.getElementById("skill-search");
  const pills = document.querySelectorAll("#skills .pill--tech");
  if (!input || !pills.length) return;

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    pills.forEach((pill) => {
      if (!query) {
        pill.classList.remove("is-match", "is-dimmed");
        return;
      }
      const match = pill.textContent.toLowerCase().includes(query);
      pill.classList.toggle("is-match", match);
      pill.classList.toggle("is-dimmed", !match);
    });
  });
}

let openCaseStudyModal = null;

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalTagline = document.getElementById("modal-tagline");
  const modalMedia = document.getElementById("modal-media");
  const modalImage = document.getElementById("modal-image");
  const modalProblem = document.getElementById("modal-problem");
  const modalArch = document.getElementById("modal-architecture");
  const modalBullets = document.getElementById("modal-bullets");
  const modalTags = document.getElementById("modal-tags");
  const modalLiveLink = document.getElementById("modal-live-link");
  const modalGithubLink = document.getElementById("modal-github-link");
  const closeBtn = document.getElementById("modal-close");

  if (!modal) return;

  function openModal(projectKey) {
    const project = PROJECT_DETAILS[projectKey];
    if (!project) return;

    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalTagline.textContent = project.tagline;

    if (modalMedia && modalImage) {
      if (project.image) {
        modalImage.src = project.image;
        modalImage.alt = project.imageAlt || `${project.title} preview`;
        modalMedia.hidden = false;
      } else {
        modalMedia.hidden = true;
        modalImage.removeAttribute("src");
        modalImage.alt = "";
      }
    }
    modalProblem.textContent = project.problem;
    modalArch.textContent = project.architecture;

    if (modalLiveLink) {
      if (project.liveDemo) {
        modalLiveLink.href = project.liveDemo;
        modalLiveLink.hidden = false;
      } else {
        modalLiveLink.hidden = true;
      }
    }

    if (modalGithubLink) {
      if (project.github) {
        modalGithubLink.href = project.github;
        modalGithubLink.hidden = false;
      } else {
        modalGithubLink.hidden = true;
      }
    }

    modalBullets.innerHTML = "";
    project.bullets.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      modalBullets.appendChild(li);
    });

    modalTags.innerHTML = "";
    project.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "pill pill--tech";
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  openCaseStudyModal = openModal;

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-project"));
    });
  });

  modal.querySelectorAll("[data-close-modal], #modal-close").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initCertificateModal() {
  const modal = document.getElementById("cert-modal");
  const issuerEl = document.getElementById("cert-modal-issuer");
  const titleEl = document.getElementById("cert-modal-title");
  const imgEl = document.getElementById("cert-modal-image");
  const openLinkEl = document.getElementById("cert-modal-open-link");
  const closeBtn = document.getElementById("cert-modal-close");

  if (!modal || !imgEl) return;

  function openCertModal(src, title, issuer) {
    if (!src) return;
    if (issuerEl) issuerEl.textContent = issuer || "";
    if (titleEl) titleEl.textContent = title || "Certificate";
    imgEl.src = src;
    imgEl.alt = title ? `${title} certificate` : "Certificate";
    if (openLinkEl) openLinkEl.href = src;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeCertModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    imgEl.removeAttribute("src");
  }

  document.querySelectorAll(".cert-view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCertModal(
        btn.getAttribute("data-cert-src"),
        btn.getAttribute("data-cert-title"),
        btn.getAttribute("data-cert-issuer")
      );
    });
  });

  modal.querySelectorAll("[data-close-cert-modal], #cert-modal-close").forEach((el) => {
    el.addEventListener("click", closeCertModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeCertModal();
    }
  });
}

function initCertificateToggle() {
  const toggleBtn = document.getElementById("cert-toggle-btn");
  const extraCards = document.querySelectorAll(".cert-card--extra");
  if (!toggleBtn || !extraCards.length) return;

  let expanded = false;
  toggleBtn.addEventListener("click", () => {
    expanded = !expanded;
    extraCards.forEach((card) => {
      card.hidden = !expanded;
    });
    toggleBtn.setAttribute("aria-expanded", String(expanded));
    toggleBtn.textContent = expanded ? "Show Top 6 Certificates" : "Show All 12 Certificates";
  });
}

async function copyEmail(email) {
  try {
    await navigator.clipboard.writeText(email);
    showToast("Email copied: " + email);
  } catch {
    showToast("Email: " + email);
  }
}

function initCopyButtons() {
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-email");
      if (email) copyEmail(email);
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-submit-btn");
  const statusEl = document.getElementById("contact-status");
  if (!form) return;

  function setStatus(text, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.classList.toggle("is-error", isError);
    statusEl.hidden = false;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in all fields before sending.");
      setStatus("Please fill in your name, email, and message.", true);
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      if (window.location.protocol === "file:") {
        throw new Error("FILE_PROTOCOL");
      }

      const response = await fetch("https://formsubmit.co/ajax/thatikondahansika@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name}`,
          _template: "table"
        })
      });

      const result = await response.json().catch(() => null);
      const succeeded = response.ok && result && (result.success === true || result.success === "true");

      if (!succeeded) {
        const msg = (result && result.message) || "";
        if (/activat/i.test(msg)) {
          showToast("Check your Gmail (including Spam) to activate FormSubmit.");
          setStatus("Activation required: check thatikondahansika@gmail.com (including Spam) and click the FormSubmit activation link.", true);
          return;
        }
        throw new Error(msg || "Form endpoint returned non-OK status");
      }

      form.reset();
      showToast("Message sent! Thank you for reaching out.");
      setStatus("Message sent directly! I'll get back to you soon.");
    } catch (err) {
      const subject = encodeURIComponent("Portfolio Inquiry from " + name);
      const body = encodeURIComponent(
        "Hi Hansika,\n\n" + message + "\n\nFrom: " + name + " (" + email + ")"
      );
      window.location.href = `mailto:thatikondahansika@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
      setStatus(
        err && err.message === "FILE_PROTOCOL"
          ? "Direct web form works once hosted (http/https)—opening your email client instead."
          : "Couldn't send via web form—opening your email client instead."
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    }
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function initActiveNavHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("is-active", isMatch);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}
