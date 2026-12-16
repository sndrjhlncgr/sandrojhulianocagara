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
  // 03B. DYNAMIC MEDIUM RSS SYNC
  // ==========================================================================
  function initMediumSync() {
    const mediumPanel = document.getElementById("panel-medium");
    const mediumGrid = mediumPanel?.querySelector(".blog-grid");
    if (!mediumGrid) return;

    const fallbackMarkup = mediumGrid.innerHTML;
    const mediumFeedUrl = "https://medium.com/feed/@sandrojhulianocagara";
    const apiEndpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(mediumFeedUrl)}`;

    function isTrackingOrPixel(url) {
      return !url || /medium\.com\/_\/stat/i.test(url);
    }

    function extractThumbnail(htmlContent, itemThumbnail) {
      if (itemThumbnail && /^https?:\/\//i.test(itemThumbnail) && !isTrackingOrPixel(itemThumbnail)) {
        return itemThumbnail;
      }
      if (!htmlContent) return "";
      const imgRegex = /<img[^>]+src=["']([^"']+)["']/gi;
      let match;
      while ((match = imgRegex.exec(htmlContent)) !== null) {
        const candidate = match[1];
        if (/^https?:\/\//i.test(candidate) && !isTrackingOrPixel(candidate)) {
          return candidate;
        }
      }
      return "";
    }

    function createExcerpt(htmlContent, maxLength = 135) {
      const tempContainer = document.createElement("div");
      tempContainer.innerHTML = htmlContent || "";
      const plainText = (tempContainer.textContent || "").replace(/\s+/g, " ").trim();
      if (plainText.length <= maxLength) return plainText;
      return `${plainText.slice(0, maxLength).trim()}…`;
    }

    function formatPublishDate(rawDate) {
      const parsedDate = new Date(rawDate);
      if (Number.isNaN(parsedDate.getTime())) return "MEDIUM";
      return parsedDate
        .toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
        .toUpperCase();
    }

    function buildBlogCard(postItem) {
      const cardLink = document.createElement("a");
      cardLink.className = "blog-card reveal visible";
      cardLink.href = postItem.link;
      cardLink.target = "_blank";
      cardLink.rel = "noopener noreferrer";

      const thumbUrl = extractThumbnail(postItem.description || postItem.content, postItem.thumbnail);
      if (thumbUrl) {
        const thumbDiv = document.createElement("div");
        thumbDiv.className = "blog-thumb";

        const thumbImg = document.createElement("img");
        thumbImg.src = thumbUrl;
        thumbImg.alt = postItem.title || "Medium article cover";
        thumbImg.loading = "lazy";
        thumbImg.referrerPolicy = "no-referrer";
        thumbImg.addEventListener("error", () => thumbImg.remove(), { once: true });

        thumbDiv.appendChild(thumbImg);
        cardLink.appendChild(thumbDiv);
      }

      const bodyDiv = document.createElement("div");
      bodyDiv.className = "blog-body";

      const timeEl = document.createElement("time");
      timeEl.textContent = formatPublishDate(postItem.pubDate);

      const titleEl = document.createElement("h3");
      titleEl.textContent = postItem.title || "Untitled Post";

      const excerptEl = document.createElement("p");
      excerptEl.textContent = createExcerpt(postItem.description || postItem.content);

      const readEl = document.createElement("span");
      readEl.className = "read";
      readEl.textContent = "READ ON MEDIUM ↗";

      bodyDiv.append(timeEl, titleEl, excerptEl, readEl);
      cardLink.appendChild(bodyDiv);

      return cardLink;
    }

    async function syncMediumPosts() {
      try {
        const response = await fetch(apiEndpoint);
        if (!response.ok) return;

        const payload = await response.json();
        if (payload.status !== "ok" || !Array.isArray(payload.items) || payload.items.length === 0) {
          return;
        }

        const latestPosts = payload.items.slice(0, 6);
        const fragment = document.createDocumentFragment();
        latestPosts.forEach((postItem) => {
          fragment.appendChild(buildBlogCard(postItem));
        });

        mediumGrid.replaceChildren(fragment);
      } catch {
        mediumGrid.innerHTML = fallbackMarkup;
      }
    }

    syncMediumPosts();
  }

  // ==========================================================================
  // 03C. DYNAMIC DEV.TO API SYNC
  // ==========================================================================
  function initDevToSync() {
    const devPanel = document.getElementById("panel-dev");
    const devGrid = devPanel?.querySelector(".blog-grid");
    const devMoreLink = devPanel?.querySelector(".blog-more a");
    if (!devGrid) return;

    const fallbackMarkup = devGrid.innerHTML;
    const username = "sandrocagara";
    const articlesEndpoint = `https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=100`;

    function formatPublishDate(rawDate) {
      const parsedDate = new Date(rawDate);
      if (Number.isNaN(parsedDate.getTime())) return "DEV.TO";
      return parsedDate
        .toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
        .toUpperCase();
    }

    function extractArticleImage(article) {
      if (article.cover_image && /^https?:\/\//i.test(article.cover_image)) {
        return article.cover_image;
      }
      if (article.social_image && /^https?:\/\//i.test(article.social_image)) {
        return article.social_image;
      }
      const htmlSource = article.body_html || "";
      const imgMatch = htmlSource.match(/<img[^>]+src=["']([^"']+)["']/i);
      return imgMatch ? imgMatch[1] : "";
    }

    function buildDevCard(article) {
      const thumbUrl = extractArticleImage(article);

      const cardLink = document.createElement("a");
      cardLink.className = thumbUrl ? "blog-card reveal visible" : "blog-card no-thumb reveal visible";
      cardLink.href = article.url;
      cardLink.target = "_blank";
      cardLink.rel = "noopener noreferrer";

      if (thumbUrl) {
        const thumbDiv = document.createElement("div");
        thumbDiv.className = "blog-thumb";

        const thumbImg = document.createElement("img");
        thumbImg.src = thumbUrl;
        thumbImg.alt = article.title || "DEV article cover";
        thumbImg.loading = "lazy";
        thumbImg.referrerPolicy = "no-referrer";
        thumbImg.addEventListener("error", () => thumbImg.remove(), { once: true });

        thumbDiv.appendChild(thumbImg);
        cardLink.appendChild(thumbDiv);
      }

      const bodyDiv = document.createElement("div");
      bodyDiv.className = "blog-body";

      const timeEl = document.createElement("time");
      timeEl.textContent = formatPublishDate(article.published_timestamp || article.published_at);

      const titleEl = document.createElement("h3");
      titleEl.textContent = article.title || "Untitled Post";

      bodyDiv.append(timeEl, titleEl);

      const tagList = Array.isArray(article.tag_list) ? article.tag_list : [];
      if (tagList.length) {
        const tagsDiv = document.createElement("div");
        tagsDiv.className = "blog-tags";
        tagList.slice(0, 4).forEach((tag) => {
          const tagSpan = document.createElement("span");
          tagSpan.textContent = `#${tag}`;
          tagsDiv.appendChild(tagSpan);
        });
        bodyDiv.appendChild(tagsDiv);
      }

      const metaDiv = document.createElement("div");
      metaDiv.className = "blog-meta";

      const reactions = Number(article.public_reactions_count || 0);
      const readingTime = Number(article.reading_time_minutes || 1);

      const reactionsSpan = document.createElement("span");
      reactionsSpan.textContent = `${reactions} ${reactions === 1 ? "REACTION" : "REACTIONS"}`;

      const readTimeSpan = document.createElement("span");
      readTimeSpan.textContent = `${readingTime} MIN READ`;

      metaDiv.append(reactionsSpan, readTimeSpan);

      const readEl = document.createElement("span");
      readEl.className = "read";
      readEl.textContent = "READ ON DEV ↗";

      bodyDiv.append(metaDiv, readEl);
      cardLink.appendChild(bodyDiv);

      return cardLink;
    }

    async function syncDevToPosts() {
      try {
        const response = await fetch(articlesEndpoint);
        if (!response.ok) return;

        const articles = await response.json();
        if (!Array.isArray(articles) || articles.length === 0) return;

        const latestArticles = articles.slice(0, 9);
        const fragment = document.createDocumentFragment();
        latestArticles.forEach((article) => {
          fragment.appendChild(buildDevCard(article));
        });

        devGrid.replaceChildren(fragment);

        if (devMoreLink) {
          devMoreLink.textContent = `View all ${articles.length} posts on DEV ↗`;
        }
      } catch {
        devGrid.innerHTML = fallbackMarkup;
      }
    }

    syncDevToPosts();
  }

  // ==========================================================================
  // 03D. DYNAMIC YOUTUBE SHORTS RSS SYNC
  // ==========================================================================
  function initYouTubeSync() {
    const shortsPanel = document.getElementById("panel-shorts");
    const shortsGrid = shortsPanel?.querySelector(".blog-grid");
    if (!shortsGrid) return;

    const fallbackMarkup = shortsGrid.innerHTML;
    const channelId = "UCi3mbICnce7yIU1NGhgoSPw";
    const youtubeFeedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    const apiEndpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(youtubeFeedUrl)}`;

    function formatPublishDate(rawDate) {
      const parsedDate = new Date(rawDate);
      if (Number.isNaN(parsedDate.getTime())) return "SHORTS";
      return parsedDate
        .toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
        .toUpperCase();
    }

    function extractVideoId(link) {
      if (!link) return "";
      const shortsMatch = link.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
      if (shortsMatch) return shortsMatch[1];
      const watchMatch = link.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
      return watchMatch ? watchMatch[1] : "";
    }

    function extractHashtags(title) {
      const matches = (title || "").match(/#[a-zA-Z0-9_]+/g);
      return matches ? matches.slice(0, 3) : ["#shorts", "#livemusic"];
    }

    function cleanTitle(rawTitle) {
      const stripped = (rawTitle || "").replace(/#[a-zA-Z0-9_]+/g, "").replace(/\s+/g, " ").trim();
      return stripped || rawTitle || "YouTube Short";
    }

    function buildShortsCard(videoItem) {
      const videoId = extractVideoId(videoItem.link);
      const targetUrl = videoId ? `https://www.youtube.com/shorts/${videoId}` : videoItem.link;

      const cardLink = document.createElement("a");
      cardLink.className = "blog-card reveal visible";
      cardLink.href = targetUrl;
      cardLink.target = "_blank";
      cardLink.rel = "noopener noreferrer";

      const thumbCandidates = [
        videoItem.thumbnail,
        videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : "",
        videoId ? `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg` : ""
      ].filter((url, index, arr) => url && arr.indexOf(url) === index);

      if (thumbCandidates.length) {
        const thumbDiv = document.createElement("div");
        thumbDiv.className = "blog-thumb";

        const thumbImg = document.createElement("img");
        let attempt = 0;
        thumbImg.src = thumbCandidates[0];
        thumbImg.alt = cleanTitle(videoItem.title);
        thumbImg.loading = "lazy";
        thumbImg.referrerPolicy = "no-referrer";
        thumbImg.addEventListener("error", () => {
          attempt += 1;
          if (attempt < thumbCandidates.length) {
            thumbImg.src = thumbCandidates[attempt];
          } else {
            thumbImg.remove();
          }
        });

        thumbDiv.appendChild(thumbImg);
        cardLink.appendChild(thumbDiv);
      }

      const bodyDiv = document.createElement("div");
      bodyDiv.className = "blog-body";

      const timeEl = document.createElement("time");
      timeEl.textContent = formatPublishDate(videoItem.pubDate);

      const titleEl = document.createElement("h3");
      titleEl.textContent = cleanTitle(videoItem.title);

      bodyDiv.append(timeEl, titleEl);

      const tags = extractHashtags(videoItem.title);
      if (tags.length) {
        const tagsDiv = document.createElement("div");
        tagsDiv.className = "blog-tags";
        tags.forEach((tag) => {
          const tagSpan = document.createElement("span");
          tagSpan.textContent = tag.toLowerCase();
          tagsDiv.appendChild(tagSpan);
        });
        bodyDiv.appendChild(tagsDiv);
      }

      const metaDiv = document.createElement("div");
      metaDiv.className = "blog-meta";

      const handleSpan = document.createElement("span");
      handleSpan.textContent = "@MUSICTASTEOFFICIAL";

      const typeSpan = document.createElement("span");
      typeSpan.textContent = "YOUTUBE SHORTS";

      metaDiv.append(handleSpan, typeSpan);

      const readEl = document.createElement("span");
      readEl.className = "read";
      readEl.textContent = "WATCH ON YOUTUBE ↗";

      bodyDiv.append(metaDiv, readEl);
      cardLink.appendChild(bodyDiv);

      return cardLink;
    }

    async function syncYouTubeShorts() {
      try {
        const response = await fetch(apiEndpoint);
        if (!response.ok) return;

        const payload = await response.json();
        if (payload.status !== "ok" || !Array.isArray(payload.items) || payload.items.length === 0) {
          return;
        }

        const latestShorts = payload.items.slice(0, 6);
        const fragment = document.createDocumentFragment();
        latestShorts.forEach((videoItem) => {
          fragment.appendChild(buildShortsCard(videoItem));
        });

        shortsGrid.replaceChildren(fragment);
      } catch {
        shortsGrid.innerHTML = fallbackMarkup;
      }
    }

    syncYouTubeShorts();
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
        badge: "GRAPHIC & UI/UX DESIGN SYSTEM · FIGMA + FRONTEND",
        quote:
          "“Every graphic element and component felt intentional and consistent across screens. Our devs had clear states, spacing, and interactions to build from day one.",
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
        badge: "GRAPHIC DESIGN, BRAND SITE & UI POLISH",
        quote:
          "“Sharp graphic design, visual hierarchy, smooth transitions, and zero bloat. Visitors immediately get what we offer and how to reach us.”",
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
      },
      {
        badge: "CLEAN ARCHITECTURE · LARAVEL + VUE",
        quote:
          "“His codebase reads like documentation—clear naming, modular composables, and zero clever hacks. Jumping into a feature branch never feels like guesswork.”",
        initials: "CR",
        name: "Christian Reyes",
        role: "Full-Stack Developer · Platform Team"
      },
      {
        badge: "CODE REVIEWS & ENGINEERING STANDARDS",
        quote:
          "“Sandro’s pull request reviews catch edge cases and N+1 bottlenecks early while explaining the why behind every suggestion. Our whole team writes cleaner code now.”",
        initials: "MB",
        name: "Michelle Bautista",
        role: "Backend Developer · Enterprise Systems"
      },
      {
        badge: "TECHNICAL LEADERSHIP · ONBOARDING",
        quote:
          "“From day one, his architecture walkthroughs and reusable patterns got new developers shipping production features in their first week instead of struggling with setup.”",
        initials: "AL",
        name: "Adrian Lopez",
        role: "Software Developer · Clinical Informatics"
      },
      {
        badge: "SYSTEM DESIGN & MENTORSHIP",
        quote:
          "“He turns vague requirements into crisp technical specs with clear domain boundaries, keeping our sprint velocity high and our pull requests easy to review.”",
        initials: "NG",
        name: "Nicole Garcia",
        role: "Frontend Engineer · Digital Health"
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
      const projectScope = String(formData.get("scope") || "Graphic Design & Development Inquiry").trim();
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
    initMediumSync();
    initDevToSync();
    initYouTubeSync();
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
