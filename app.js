(() => {
  "use strict";

  // ==========================================================================
  // 01. FOOTER YEAR & MOBILE NAVIGATION
  // ==========================================================================
  function initNavigation() {
    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtn.textContent = isOpen ? "×" : "☰";
      });

      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuBtn.textContent = "☰";
        });
      });
    }

    const navAnchors = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'));
    const trackedSections = navAnchors
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    function setActiveNav(hash) {
      navAnchors.forEach((link) => {
        const isMatch = link.getAttribute("href") === hash;
        link.classList.toggle("active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    navAnchors.forEach((link) => {
      link.addEventListener("click", () => {
        setActiveNav(link.getAttribute("href"));
      });
    });

    if (window.location.hash) {
      setActiveNav(window.location.hash);
    }

    window.addEventListener("hashchange", () => {
      setActiveNav(window.location.hash);
    });

    function updateNavOnScroll() {
      const scrollPosition = window.scrollY + 140;

      if (trackedSections.length && scrollPosition < trackedSections[0].offsetTop) {
        setActiveNav("");
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveNav("#contact");
        return;
      }

      let currentHash = "";
      for (const section of trackedSections) {
        if (scrollPosition >= section.offsetTop) {
          currentHash = `#${section.id}`;
        }
      }
      setActiveNav(currentHash);
    }

    window.addEventListener("scroll", updateNavOnScroll, { passive: true });
    updateNavOnScroll();
  }

  // ==========================================================================
  // 02. SCROLL REVEAL OBSERVER
  // ==========================================================================
  function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // ==========================================================================
  // 03. BLOG PLATFORM TABS
  // ==========================================================================
  function initBlogTabs() {
    const tabs = document.querySelectorAll(".blog-tab");
    const panels = document.querySelectorAll(".blog-panel");
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        panels.forEach((p) => {
          p.hidden = p.id !== tab.dataset.panel;
        });
      });
    });
  }

  // ==========================================================================
  // 04. TESTIMONIALS SPOTLIGHT & RANDOMIZER
  // ==========================================================================
  function initTestimonials() {
    const clientReviews = [
      {
        badge: "HEALTHCARE SYSTEM · LARAVEL + VUE",
        quote:
          "“Sandro took a messy, paper-heavy clinical workflow and turned it into a fast, intuitive system our staff actually enjoys using every shift.”",
        initials: "RM",
        name: "Dr. Rafael Mendoza",
        role: "Clinical Operations Lead · Metro Manila"
      },
      {
        badge: "UI/UX + FULL-STACK MVP",
        quote:
          "“From initial wireframes to production deployment, Sandro bridged design and engineering seamlessly. Our users needed almost zero training.”",
        initials: "AV",
        name: "Andrea Villanueva",
        role: "Co-Founder · HealthTech Startup"
      },
      {
        badge: "MOBILE & API ARCHITECTURE",
        quote:
          "“Clean API structure, rock-solid authentication, and a responsive mobile experience that launched ahead of our deadline.”",
        initials: "JC",
        name: "Jerome Castillo",
        role: "Engineering Manager · FinTech"
      },
      {
        badge: "SYSTEM MODERNIZATION",
        quote:
          "“He untangled years of legacy code without breaking daily operations, then delivered a modern dashboard our team loves.”",
        initials: "KS",
        name: "Katrina Soriano",
        role: "IT Systems Supervisor · Clinic Network"
      },
      {
        badge: "UI/UX DESIGN SYSTEM · FIGMA + FRONTEND",
        quote:
          "“Every component felt intentional and consistent across screens. Our devs had clear states, spacing, and interactions to build from day one.”",
        initials: "DL",
        name: "Denise Lim",
        role: "Product Lead · SaaS Workspace"
      },
      {
        badge: "CUSTOM WEB APP · VUE + TAILWIND",
        quote:
          "“The interface stays fast and readable even with dense operational data. Our team spots bottlenecks way faster than before.”",
        initials: "PR",
        name: "Paolo Ramos",
        role: "Operations Manager · Logistics & Dispatch"
      },
      {
        badge: "DATABASE & BACKEND · SQL + LARAVEL",
        quote:
          "“Reports that used to time out during peak hours now load in seconds. The data model is structured so new features do not break old ones.”",
        initials: "MT",
        name: "Marco Torres",
        role: "Technical Lead · Enterprise Portal"
      },
      {
        badge: "BRAND SITE & UI POLISH",
        quote:
          "“Sharp visual hierarchy, smooth transitions, and zero bloat. Visitors immediately get what we offer and how to reach us.”",
        initials: "CF",
        name: "Clarissa Flores",
        role: "Founder · Creative & Media Studio"
      },
      {
        badge: "END-TO-END DELIVERY · DESIGN TO CODE",
        quote:
          "“Instead of handing off rigid mockups that ignore edge cases, Sandro designed for real states—empty screens, errors, and mobile viewports included.”",
        initials: "JG",
        name: "Jonathan Garcia",
        role: "Head of Product · Service Marketplace"
      },
      {
        badge: "DEPLOYMENT & STABILITY · DEVOPS",
        quote:
          "“Releases stopped feeling stressful. Environments are predictable, issues get traced fast, and uptime has been rock solid.”",
        initials: "VS",
        name: "Valerie Santos",
        role: "Infrastructure Coordinator · Digital Operations"
      }
    ];

    const spotlight = document.getElementById("testimonialSpotlight");
    const badgeEl = document.getElementById("spotBadge");
    const quoteEl = document.getElementById("spotQuote");
    const avatarEl = document.getElementById("spotAvatar");
    const nameEl = document.getElementById("spotName");
    const roleEl = document.getElementById("spotRole");
    const shuffleBtn = document.getElementById("shuffleQuoteBtn");

    if (!spotlight || !clientReviews.length) return;

    let currentIndex = Math.floor(Math.random() * clientReviews.length);

    function renderReview(index) {
      const item = clientReviews[index];
      if (!item) return;

      spotlight.classList.add("is-switching");
      setTimeout(() => {
        if (badgeEl) badgeEl.textContent = item.badge;
        if (quoteEl) quoteEl.textContent = item.quote;
        if (avatarEl) avatarEl.textContent = item.initials;
        if (nameEl) nameEl.textContent = item.name;
        if (roleEl) roleEl.textContent = item.role;
        spotlight.classList.remove("is-switching");
      }, 160);
    }

    renderReview(currentIndex);

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        let nextIndex = Math.floor(Math.random() * clientReviews.length);
        if (nextIndex === currentIndex && clientReviews.length > 1) {
          nextIndex = (currentIndex + 1) % clientReviews.length;
        }
        currentIndex = nextIndex;
        renderReview(currentIndex);
      });
    }
  }

  // ==========================================================================
  // 05. CONTACT FORM HANDLER & EMAIL COPY
  // ==========================================================================
  function initContactForm() {
    const recipientEmail = "sandrojhulianocagara@gmail.com";

    const copyEmailBtn = document.getElementById("copyEmailBtn");
    if (copyEmailBtn) {
      const defaultLabel = copyEmailBtn.textContent;
      copyEmailBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(recipientEmail);
          copyEmailBtn.textContent = "Copied!";
          setTimeout(() => {
            copyEmailBtn.textContent = defaultLabel;
          }, 1800);
        } catch {
          window.location.href = `mailto:${recipientEmail}`;
        }
      });
    }

    const inquiryForm = document.getElementById("inquiryForm");
    if (!inquiryForm) return;

    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const senderName = String(formData.get("name") || "").trim();
      const senderEmail = String(formData.get("email") || "").trim();
      const projectScope = String(formData.get("scope") || "General Inquiry").trim();
      const projectDetails = String(formData.get("message") || "").trim();

      const mailParams = new URLSearchParams({
        view: "cm",
        to: recipientEmail,
        su: `[Portfolio Inquiry] ${projectScope} — ${senderName}`,
        body: `Name: ${senderName}\nEmail: ${senderEmail}\nProject Type: ${projectScope}\n\nDetails:\n${projectDetails}`
      });

      window.open(
        `https://mail.google.com/mail/?${mailParams.toString()}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  // ==========================================================================
  // 06. ROAMING CYBER BUG OVERLAY
  // ==========================================================================
  function initCyberBug() {
    const bugElement = document.getElementById("cyberBug");
    if (!bugElement || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let posX = window.innerWidth * 0.18;
    let posY = window.innerHeight * 0.72;
    let angle = -0.6;
    let targetAngle = angle;
    let speed = 1.1;
    let pauseFrames = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    window.addEventListener(
      "mousemove",
      (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
      },
      { passive: true }
    );

    function animateBug() {
      const margin = 36;
      const maxX = window.innerWidth - margin;
      const maxY = window.innerHeight - margin;

      if (pauseFrames > 0) {
        pauseFrames -= 1;
      } else {
        if (Math.random() < 0.015) {
          targetAngle += (Math.random() - 0.5) * 1.8;
        }
        if (Math.random() < 0.004) {
          pauseFrames = 35 + Math.floor(Math.random() * 45);
        }
      }

      if (posX < margin) targetAngle = 0;
      if (posX > maxX) targetAngle = Math.PI;
      if (posY < margin) targetAngle = Math.PI / 2;
      if (posY > maxY) targetAngle = -Math.PI / 2;

      const deltaCursorX = posX - pointerX;
      const deltaCursorY = posY - pointerY;
      const cursorDistance = Math.hypot(deltaCursorX, deltaCursorY);

      if (cursorDistance < 110) {
        pauseFrames = 0;
        targetAngle = Math.atan2(deltaCursorY, deltaCursorX);
        speed = 3.2;
      } else {
        speed += ((pauseFrames > 0 ? 0 : 1.05) - speed) * 0.08;
      }

      const angleDiff = Math.atan2(Math.sin(targetAngle - angle), Math.cos(targetAngle - angle));
      angle += angleDiff * 0.08;

      posX = Math.max(16, Math.min(window.innerWidth - 16, posX + Math.cos(angle) * speed));
      posY = Math.max(16, Math.min(window.innerHeight - 16, posY + Math.sin(angle) * speed));

      const rotationDeg = (angle * 180) / Math.PI + 90;
      bugElement.style.transform = `translate3d(${posX - 22}px, ${posY - 22}px, 0) rotate(${rotationDeg}deg)`;

      requestAnimationFrame(animateBug);
    }

    requestAnimationFrame(animateBug);
  }

  // ==========================================================================
  // 07. CUSTOM CYBER-ARROW CURSOR
  // ==========================================================================
  function initCustomCursor() {
    const canUseCustomCursor =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const arrowMain = document.getElementById("cyberArrowMain");
    const arrowTrail = document.getElementById("cyberArrowTrail");

    if (!canUseCustomCursor || !arrowMain || !arrowTrail) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let trailX = mouseX;
    let trailY = mouseY;
    let isVisible = false;
    let isHover = false;
    let isPressed = false;

    const interactiveSelector =
      "a, button, input, textarea, select, [role='button'], .service-card, .project-card";

    function getArrowScale() {
      if (isPressed) return 0.9;
      if (isHover) return 1.18;
      return 1;
    }

    window.addEventListener(
      "mousemove",
      (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        if (!isVisible) {
          isVisible = true;
          trailX = mouseX;
          trailY = mouseY;
          arrowMain.style.opacity = "1";
          arrowTrail.style.opacity = "0.75";
        }

        isHover = Boolean(event.target.closest(interactiveSelector));
        arrowMain.classList.toggle("is-hover", isHover);
      },
      { passive: true }
    );

    window.addEventListener(
      "mousedown",
      () => {
        isPressed = true;
      },
      { passive: true }
    );

    window.addEventListener(
      "mouseup",
      () => {
        isPressed = false;
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      isVisible = false;
      arrowMain.style.opacity = "0";
      arrowTrail.style.opacity = "0";
    });

    function renderCursor() {
      trailX += (mouseX - trailX) * 0.16;
      trailY += (mouseY - trailY) * 0.16;

      const scale = getArrowScale();
      arrowMain.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 3}px, 0) scale(${scale})`;
      arrowTrail.style.transform = `translate3d(${trailX - 4}px, ${trailY - 3}px, 0) scale(${scale * 0.96})`;

      requestAnimationFrame(renderCursor);
    }

    requestAnimationFrame(renderCursor);
  }

  // ==========================================================================
  // 08. APPLICATION ENTRY POINT
  // ==========================================================================
  function initPortfolio() {
    initNavigation();
    initScrollReveal();
    initBlogTabs();
    initTestimonials();
    initContactForm();
    initCyberBug();
    initCustomCursor();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolio, { once: true });
  } else {
    initPortfolio();
  }
})();
