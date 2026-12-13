(() => {
  "use strict";

  // Email delivery configuration (choose ONE to receive messages directly in Gmail):
  // 1) Web3Forms (free): get a key at https://web3forms.com for keshavthevar7@gmail.com
  const WEB3FORMS_ACCESS_KEY = "";
  // 2) Formspree: paste your form URL, e.g. "https://formspree.io/f/your_form_id"
  const FORM_ENDPOINT = "";
  // 3) FormSubmit: enabled by default when served over http:// or https://
  //    (requires clicking the one-time "Activate Form" email sent to keshavthevar7@gmail.com on first submission)
  const USE_FORMSUBMIT = true;

  const RECIPIENT_EMAIL = "keshavthevar7@gmail.com";
  const GITHUB_PROFILE_URL = "https://github.com/keshav0127";

  // Add project repository and demo URLs here when available:
  const PROJECT_LINKS = {
    "face-emotion": { repo: "", demo: "" },
    "robotic-vacuum": { repo: "", demo: "" },
    "chemlab-simulator": { repo: "", demo: "" },
  };

  // Set current year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Subtle scroll-reveal animation
  const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Rotating role headline in Hero (derived strictly from resume)
  const heroRoleEl = document.getElementById("hero-role-rotator");
  const heroRoles = [
    "Artificial Intelligence & Machine Learning Undergraduate",
    "Python & Computer Vision Developer",
    "Robotics & IoT Project Builder",
    "Web Application Developer",
  ];

  if (heroRoleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    window.setInterval(() => {
      heroRoleEl.classList.add("is-fading");
      window.setTimeout(() => {
        roleIndex = (roleIndex + 1) % heroRoles.length;
        heroRoleEl.textContent = heroRoles[roleIndex];
        heroRoleEl.classList.remove("is-fading");
      }, 240);
    }, 3200);
  }

  if (revealTargets.length > 0 && !prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // Mobile navigation drawer
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Active nav link highlight on scroll
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Accessible tabs in About section
  const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
  const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(nextTab) {
    tabButtons.forEach((btn) => {
      const selected = btn === nextTab;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
      btn.tabIndex = selected ? 0 : -1;
    });

    tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== nextTab.getAttribute("aria-controls");
    });
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => activateTab(btn));

    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (index + direction + tabButtons.length) % tabButtons.length;
      activateTab(tabButtons[nextIndex]);
      tabButtons[nextIndex].focus();
    });
  });

  // Project category filters
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const emptyNotice = document.getElementById("projects-empty");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const match = selected === "all" || card.dataset.category === selected;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (emptyNotice) {
        emptyNotice.hidden = visibleCount > 0;
      }
    });
  });

  // Project action bars (Code / Watch Demo when configured, or honest GitHub profile + pending badge)
  const projectActionContainers = Array.from(document.querySelectorAll("[data-project-actions]"));
  projectActionContainers.forEach((container) => {
    const projectId = container.dataset.projectActions;
    const links = PROJECT_LINKS[projectId] || { repo: "", demo: "" };

    const codeLink = document.createElement("a");
    codeLink.className = "btn btn-secondary btn-sm";
    codeLink.target = "_blank";
    codeLink.rel = "noopener noreferrer";
    if (links.repo) {
      codeLink.href = links.repo;
      codeLink.textContent = "Code";
    } else {
      codeLink.href = GITHUB_PROFILE_URL;
      codeLink.textContent = "GitHub Profile";
      codeLink.title = "Project repository URL not added yet; links to Keshav's GitHub profile.";
    }
    container.appendChild(codeLink);

    if (links.demo) {
      const demoLink = document.createElement("a");
      demoLink.className = "btn btn-primary btn-sm";
      demoLink.href = links.demo;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.textContent = "Watch Demo";
      container.appendChild(demoLink);
    } else {
      const demoPending = document.createElement("span");
      demoPending.className = "btn-muted-pill";
      demoPending.textContent = "Demo: Not Added Yet";
      demoPending.title = "Add a demo URL in PROJECT_LINKS inside script.js";
      container.appendChild(demoPending);
    }
  });

  // Certifications (read-only on page; managed via certificates/certificates.js)
  const certsGrid = document.getElementById("certifications-grid");
  const viewerModal = document.getElementById("cert-viewer-modal");
  const viewerTitle = document.getElementById("cert-viewer-title");
  const viewerMeta = document.getElementById("cert-viewer-meta");
  const viewerExternal = document.getElementById("cert-viewer-external");
  const viewerBody = document.getElementById("cert-viewer-body");
  const closeViewerBtn = document.getElementById("close-cert-viewer");

  let lastTriggerEl = null;

  function openModal(modal, focusTarget) {
    if (!modal) return;
    lastTriggerEl = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  function openCertificateViewer(cert) {
    if (!viewerModal || !viewerBody) return;
    viewerTitle.textContent = cert.title;
    viewerMeta.textContent = cert.date ? `${cert.issuer} · ${cert.date}` : cert.issuer;
    viewerBody.replaceChildren();

    const resource = cert.file || cert.url;
    if (viewerExternal) {
      if (resource) {
        viewerExternal.href = resource;
        viewerExternal.hidden = false;
      } else {
        viewerExternal.hidden = true;
      }
    }

    const isImage = /\.(png|jpe?g|webp|gif|svg)$/i.test(resource || "");
    if (isImage && resource) {
      const img = document.createElement("img");
      img.className = "modal-viewer-image";
      img.src = resource;
      img.alt = `${cert.title} certificate`;
      viewerBody.appendChild(img);
    } else if (resource) {
      const frame = document.createElement("iframe");
      frame.className = "modal-viewer-frame";
      frame.src = resource;
      frame.title = `${cert.title} document preview`;
      viewerBody.appendChild(frame);
    }

    openModal(viewerModal, closeViewerBtn);
  }

  function buildCertificateCard(cert) {
    const card = document.createElement("article");
    card.className = "card cert-card";

    const topSection = document.createElement("div");

    const topRow = document.createElement("div");
    topRow.className = "cert-card-top";

    const badge = document.createElement("span");
    badge.className = cert.subtleBadge ? "cert-badge cert-badge-subtle" : "cert-badge";
    badge.textContent = cert.date || "Credential";
    topRow.appendChild(badge);

    const title = document.createElement("h3");
    title.className = "cert-title";
    title.textContent = cert.title;

    const meta = document.createElement("p");
    meta.className = "cert-meta";
    meta.textContent = cert.metaText || `Issued by ${cert.issuer}`;

    topSection.append(topRow, title, meta);
    card.appendChild(topSection);

    const resource = cert.file || cert.url;
    if (resource) {
      const actions = document.createElement("div");
      actions.className = "cert-actions";

      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "btn btn-primary btn-sm";
      viewBtn.textContent = "View Certificate";
      viewBtn.addEventListener("click", () => openCertificateViewer(cert));

      actions.appendChild(viewBtn);
      card.appendChild(actions);
    }

    return card;
  }

  function renderCertifications() {
    if (!certsGrid) return;
    certsGrid.replaceChildren();

    // Verified academic credential with semester-wise average
    const academicCard = buildCertificateCard({
      title: "B.Tech in Artificial Intelligence & Machine Learning (CGPA: 9.26)",
      issuer: "SIES Graduate School Of Technology, Navi Mumbai",
      metaText: "SIES Graduate School Of Technology · Sem 1–5 SGPA: 8.89, 9.48, 8.86, 9.67, 9.41",
      date: "Academic Standing",
      subtleBadge: true,
    });
    certsGrid.appendChild(academicCard);

    const folderCerts = Array.isArray(window.PORTFOLIO_CERTIFICATES)
      ? window.PORTFOLIO_CERTIFICATES
      : [];

    folderCerts.forEach((cert) => {
      if (!cert || !cert.title || !cert.issuer) return;
      certsGrid.appendChild(buildCertificateCard(cert));
    });
  }

  if (certsGrid) {
    renderCertifications();
  }

  if (closeViewerBtn) {
    closeViewerBtn.addEventListener("click", () => closeModal(viewerModal));
  }

  if (viewerModal) {
    viewerModal.addEventListener("click", (event) => {
      if (event.target === viewerModal) closeModal(viewerModal);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && viewerModal && !viewerModal.hidden) {
      closeModal(viewerModal);
    }
  });

  // Contact form validation & email delivery (Web3Forms / Formspree / FormSubmit / mailto fallback)
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;
  const formHelperNote = document.getElementById("form-helper-note");
  const statusBox = document.getElementById("form-status");

  const isHttpProtocol = window.location.protocol.startsWith("http");
  const hasEmailDeliveryConfigured = Boolean(
    WEB3FORMS_ACCESS_KEY.trim() ||
      FORM_ENDPOINT.trim() ||
      (USE_FORMSUBMIT && isHttpProtocol)
  );

  if (formHelperNote) {
    formHelperNote.hidden = hasEmailDeliveryConfigured;
  }

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateForm() {
    let valid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

    if (!nameVal) {
      setFieldError(nameInput, "error-name", "Please enter your name.");
      valid = false;
    } else {
      setFieldError(nameInput, "error-name", "");
    }

    if (!emailVal || !emailPattern.test(emailVal)) {
      setFieldError(emailInput, "error-email", "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(emailInput, "error-email", "");
    }

    if (messageVal.length < 10) {
      setFieldError(messageInput, "error-message", "Please enter a message of at least 10 characters.");
      valid = false;
    } else {
      setFieldError(messageInput, "error-message", "");
    }

    return { valid, nameVal, emailVal, messageVal };
  }

  function renderMailtoFallback(nameVal, emailVal, messageVal, customNote) {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${nameVal}`);
    const bodyText = `Name: ${nameVal}\nEmail: ${emailVal}\n\nMessage:\n${messageVal}`;
    const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

    statusBox.replaceChildren();

    const msg = document.createElement("p");
    msg.style.margin = "0";
    msg.textContent =
      customNote ||
      "Direct email delivery requires opening the site over http://localhost or a hosted URL (GitHub Pages / Vercel). You can use 'Open Email Draft' or 'Copy Message' below.";

    const actions = document.createElement("div");
    actions.className = "form-status-actions";

    const mailLink = document.createElement("a");
    mailLink.className = "btn btn-secondary";
    mailLink.href = mailtoHref;
    mailLink.textContent = "Open Email Draft";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-ghost";
    copyBtn.textContent = "Copy Message";
    copyBtn.addEventListener("click", async () => {
      if (!navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(bodyText);
        copyBtn.textContent = "Copied";
      } catch {
        copyBtn.textContent = "Copy unavailable";
      }
    });

    actions.append(mailLink, copyBtn);
    statusBox.append(msg, actions);
    statusBox.hidden = false;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const { valid, nameVal, emailVal, messageVal } = validateForm();
      if (!valid) {
        statusBox.hidden = true;
        return;
      }

      if (!hasEmailDeliveryConfigured) {
        renderMailtoFallback(nameVal, emailVal, messageVal);
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      try {
        let targetUrl = FORM_ENDPOINT.trim();
        let payload = {
          name: nameVal,
          email: emailVal,
          message: messageVal,
        };

        if (WEB3FORMS_ACCESS_KEY.trim()) {
          targetUrl = "https://api.web3forms.com/submit";
          payload = {
            access_key: WEB3FORMS_ACCESS_KEY.trim(),
            subject: `Portfolio Inquiry from ${nameVal}`,
            from_name: nameVal,
            replyto: emailVal,
            name: nameVal,
            email: emailVal,
            message: messageVal,
          };
        } else if (!targetUrl && USE_FORMSUBMIT) {
          targetUrl = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;
          payload = {
            name: nameVal,
            email: emailVal,
            message: messageVal,
            _subject: `Portfolio Inquiry from ${nameVal}`,
            _replyto: emailVal,
          };
        }

        const response = await fetch(targetUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === false || result.success === "false") {
          const serverMsg = String(result.message || "");
          if (/activat/i.test(serverMsg)) {
            renderMailtoFallback(
              nameVal,
              emailVal,
              messageVal,
              "One-time setup: FormSubmit just sent an 'Activate Form' email to keshavthevar7@gmail.com. Open it and click Activate, then future messages will arrive automatically."
            );
            return;
          }
          throw new Error(serverMsg || "Submission failed");
        }

        statusBox.textContent = `Thank you, ${nameVal}! Your message has been sent to Keshav's email.`;
        statusBox.hidden = false;
        contactForm.reset();
      } catch {
        renderMailtoFallback(
          nameVal,
          emailVal,
          messageVal,
          "Direct delivery could not complete right now. Use 'Open Email Draft' or 'Copy Message' below."
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }
    });
  }
})();
