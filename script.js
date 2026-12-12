/**
 * Portfolio de Said Amor
 * Développement : JavaScript Vanilla (sans dépendance)
 * Fonctionnalités :
 * - Changement de thème clair/sombre
 * - Animation du terminal
 * - Révélation progressive des sections
 * - Navigation dynamique
 * - Défilement fluide
 */

"use strict";

/* ------------------------------------------------- Theme ------------------------------------------------------------ */
const ThemeManager = (() => {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");

  const ICONS = {
    dark: `
    <svg width="18" height="18" viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  `,

    light: `
    <svg width="18" height="18" viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3
               7 7 0 0 0 21 12.79z"></path>
    </svg>
  `,
  };
  function updateIcons(theme) {
    document.querySelectorAll(".theme-icon-switch").forEach((skillIcon) => {
      const src = skillIcon.getAttribute("src");

      if (!src) return;

      if (theme === "dark") {
        if (!src.includes("-white")) {
          skillIcon.src = src.replace(".svg", "-white.svg");
        }
      } else {
        skillIcon.src = src.replace("-white.svg", ".svg");
      }
    });
  }
  function apply(theme) {
    PortfolioTheme.apply(theme, true);
    icon.innerHTML = ICONS[theme];
    updateIcons(theme);
    btn.setAttribute(
      "aria-label",
      `Basculer vers le mode ${theme === "dark" ? "clair" : "sombre"}`,
    );
  }

  function toggle() {
    apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }

  function init() {
    apply(PortfolioTheme.resolve());
    btn.addEventListener("click", toggle);
    btn.hidden = false;
  }

  return { init };
})();

/* -------------------------------------------------------- Navbar ----------------------------------------------------  */
const NavManager = (() => {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("navHamburger");
  const links = document.getElementById("navLinks");
  const navLinks = document.querySelectorAll(".nav-link");
  let isOpen = false;

  function toggleMenu() {
    isOpen = !isOpen;
    hamburger.classList.toggle("open", isOpen);
    links.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);

    if (window.innerWidth <= 481) {
      document.body.style.overflow = isOpen ? "hidden" : "";
    }
  }

  function closeMenu() {
    if (!isOpen) return;

    isOpen = false;
    hamburger.classList.remove("open");
    links.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");

    if (window.innerWidth <= 768) {
      document.body.style.overflow = "";
    }
  }

  function updateActive() {
  let current = null;

  const scrollY = window.scrollY + window.innerHeight * 0.35;
  const sections = document.querySelectorAll("section[id]");

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollY >= top && scrollY < top + height) {
      current = id;
    }
  });

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
    current = "contact";
  }

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
}
  function init() {
    hamburger.addEventListener("click", toggleMenu);
    hamburger.hidden = false;
    navbar.setAttribute("data-menu-ready", "");

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener(
      "scroll",
      () => {
        navbar.classList.toggle("scrolled", window.scrollY > 20);
        updateActive();
      },
      { passive: true },
    );

    updateActive();
  }

  return { init };
})();

/* ------------------------------------ Animations d'apparition au défilement -------------------------------------------*/
const RevealManager = (() => {
  function init() {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    document.documentElement.setAttribute("data-reveal-ready", "");
  }

  return { init };
})();

/* ------------------------------------------ Terminal ---------------------------------------------------------------- */
const Terminal = (() => {
  const container = document.getElementById("terminalBody");
  const SPEED = 1.6; // Multiplicateur de vitesse :
  // Script du terminal — simulation réaliste d'un dev session
  const SCRIPT = [
    { type: "prompt", delay: 400, text: "$ whoami" },
    { type: "output", delay: 200, text: "said.amor — Développeur Web & Mobile Full Stack" },
    { type: "empty", delay: 100 },
    { type: "prompt", delay: 800, text: "$ ls skills/" },
    {
      type: "output",
      delay: 150,
      text: "angular/   typescript/  symfony/\nphp/       nodejs/      python/",
    },
    { type: "output", delay: 50, text: "flutter/   dart/        django/\nmysql/     mongodb/     doctrine/\ndocker/    git/         linux/" },
    { type: "empty", delay: 100 },
    { type: "prompt", delay: 900, text: "$ cat status.json" },
    { type: "info", delay: 100, text: "{" },
    { type: "info", delay: 60, text: '  "status": "available",' },
    { type: "info", delay: 60, text: '  "formation": "Développement Web et Web Mobile",' },
    { type: "info", delay: 60, text: '  "domaine": "Web & Mobile",' },
    {
      type: "info",
      delay: 60,
      text: '  "interests": [\n    "dev", "security", "oss",\n    "automation"\n  ]',
    },
    { type: "info", delay: 60, text: "}" },
    { type: "empty", delay: 100 },
    { type: "prompt", delay: 700, text: "$ ls projects/" },
    {
      type: "output",
      delay: 80,
      text: "factura/   gullu/   portfolio/",
    },
    { type: "output", delay: 80, text: "" },
    {
      type: "output",
      delay: 80,
      text: "",
    },
    { type: "empty", delay: 100 },
    { type: "prompt", delay: 600, text: '$ echo "Ready for new challenges"' },
    { type: "success", delay: 100, text: "✓ Ready for new challenges" },
    { type: "empty", delay: 200 },
    { type: "cursor", delay: 300 },
  ];

  function createLine(type, text) {
    const line = document.createElement("div");
    line.className = `terminal-line ${type}`;
    if (type === "cursor") {
      line.innerHTML = '<span class="cursor">|</span>';
    } else if (type === "empty") {
      // just spacing
    } else {
      line.textContent = text;
    }
    return line;
  }

  const toggle = document.getElementById("terminalToggle");
  const terminal = container.closest(".terminal");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let timer = null;
  let deadline = 0;
  let index = 0;
  let remaining = 2600 + SCRIPT[0].delay * SPEED;
  let pausedByUser = false;

  function stopTimer() {
    if (timer === null) return;
    clearTimeout(timer);
    timer = null;
    remaining = Math.max(0, deadline - performance.now());
  }

  function schedule() {
    const paused = pausedByUser || document.hidden || reduced.matches;
    terminal.toggleAttribute("data-paused", paused);

    if (paused) {
      stopTimer();
    } else if (timer === null) {
      deadline = performance.now() + remaining;
      timer = setTimeout(advance, remaining);
    }
  }

  function advance() {
    timer = null;
    if (index === SCRIPT.length) {
      container.replaceChildren();
      index = 0;
      remaining = SCRIPT[0].delay * SPEED;
    } else {
      const { type, text } = SCRIPT[index++];
      container.appendChild(createLine(type, text));
      container.scrollTop = container.scrollHeight;
      remaining = index === SCRIPT.length ? 10500 : SCRIPT[index].delay * SPEED;
    }
    schedule();
  }

  function applyMotionPreference() {
    stopTimer();
    toggle.hidden = reduced.matches;
    if (reduced.matches) {
      container.replaceChildren(
        ...SCRIPT.filter(({ type }) => type !== "cursor").map(({ type, text }) =>
          createLine(type, text),
        ),
      );
    } else {
      container.replaceChildren();
      index = 0;
      remaining = 2600 + SCRIPT[0].delay * SPEED;
    }
    schedule();
  }

  function init() {
    toggle.addEventListener("click", () => {
      pausedByUser = !pausedByUser;
      toggle.setAttribute("aria-pressed", String(pausedByUser));
      schedule();
    });
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", applyMotionPreference);
    applyMotionPreference();
  }

  return { init };
})();

/* ------------------------------------- Défilement fluide entre les sections ------------------------------------- */
const SmoothScroll = (() => {
  function init() {
    document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const target = document.querySelector(anchor.getAttribute("href"));
        if (!target) return;
        e.preventDefault();
        const offset =
          parseInt(
            getComputedStyle(document.documentElement).getPropertyValue(
              "--nav-h",
            ),
          ) || 64;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }
  return { init };
})();

/* ------------------------- Initialisation de l'application - Point d'entrée du portfolio ---------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  ThemeManager.init();
  NavManager.init();
  RevealManager.init();
  Terminal.init();
  SmoothScroll.init();
  initProjects();
  initProjectCoverflow();
});

/* Galerie FACTURA et visionneuse des projets */
function initProjects() {
  const section = document.getElementById("projects");
  const galleryButton = section?.querySelector('[data-project-open="factura"]');
  if (!galleryButton) return;

  const screenshots = [
    ["01-connexion.webp", "Connexion", "Écran de connexion à FACTURA"],
    ["02-dashboard.webp", "Tableau de bord", "Tableau de bord de FACTURA"],
    ["3-clients-desktop.webp", "Clients", "Liste des clients de FACTURA sur ordinateur"],
    ["04-fiche-client.webp", "Fiche client", "Fiche client dans FACTURA"],
    ["4.2-fiche-client-desktop.webp", "Détail de la fiche client", "Détail de la fiche client dans FACTURA sur ordinateur"],
    ["5-devis-desktop.webp", "Devis", "Gestion des devis dans FACTURA sur ordinateur"],
    ["6-produits-services-desktop.webp", "Produits et services", "Catalogue des produits et services dans FACTURA"],
    ["7-parametres-desktop.webp", "Paramètres", "Écran des paramètres de FACTURA"],
    ["8-facture-pdf.webp", "Facture PDF", "Aperçu du document de facture PDF généré par FACTURA"],
    ["9-clients-mobile.webp", "Clients sur mobile", "Liste des clients de FACTURA sur mobile"],
    ["10-devis-mobile.webp", "Devis sur mobile", "Gestion des devis dans FACTURA sur mobile"],
    ["11-notifications-mobile.webp", "Notifications sur mobile", "Notifications de FACTURA sur mobile"],
  ];
  const preview = galleryButton.querySelector("[data-project-preview]");
  const themedImages = section.querySelectorAll("img[data-project-dark]");
  const portfolioButton = section.querySelector('[data-project-open="portfolio"]');
  const portfolioImage = portfolioButton.querySelector("img");
  const viewer = section.querySelector("#project-viewer");
  const viewerMedia = viewer.querySelector(".project-viewer-media");
  const viewerImage = viewerMedia.querySelector("img");
  const viewerTitle = viewer.querySelector("#project-viewer-title");
  const viewerSteps = viewerMedia.querySelectorAll("[data-project-step]");
  const viewerNext = viewerMedia.querySelector('[data-project-step="1"]');
  const closeButton = viewer.querySelector("[data-project-close]");
  const viewerStatus = viewer.querySelector(".project-viewer-status");
  const viewerCaption = viewerStatus.querySelector("[data-project-caption]");
  const viewerCount = viewerStatus.querySelector("[data-project-count]");

  let index = 0;
  let active = null;

  function setImage(image, src, alt) {
    if (image.getAttribute("src") !== src) image.setAttribute("src", src);
    if (image.alt !== alt) image.alt = alt;
  }

  function renderViewer() {
    const isGallery = active.kind === "factura";
    const source = isGallery ? preview : portfolioImage;

    setImage(viewerImage, source.getAttribute("src"), source.alt);
    viewerTitle.textContent = isGallery ? "FACTURA" : "Portfolio personnel";
    for (const step of viewerSteps) step.hidden = !isGallery;
    viewerStatus.hidden = !isGallery;
    if (isGallery) {
      viewerCaption.textContent = screenshots[index][1];
      viewerCount.textContent = (index + 1) + " / " + screenshots.length;
    }
  }

  function renderGallery() {
    const [file, , alt] = screenshots[index];
    setImage(preview, "./assets/img/factura/" + file, alt);
    if (viewer.open && active?.kind === "factura") renderViewer();
  }

  function move(direction) {
    index = (index + direction + screenshots.length) % screenshots.length;
    renderGallery();
  }

  function applyProjectTheme() {
    const dark = document.documentElement.dataset.theme === "dark";
    for (const image of themedImages) {
      const { projectDark, projectLight, projectDarkAlt, projectLightAlt } = image.dataset;
      const src = dark ? projectDark : projectLight;
      const alt = (dark ? projectDarkAlt : projectLightAlt) || image.alt;
      setImage(image, src, alt);
    }
    if (viewer.open && active?.kind === "portfolio") renderViewer();
  }

  function clearViewerSelection() {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    for (let i = selection.rangeCount - 1; i >= 0; i--) {
      const range = selection.getRangeAt(i);
      if (range.intersectsNode(viewer)) selection.removeRange(range);
    }
  }

  function openViewer(button) {
    if (viewer.open) return;

    clearViewerSelection();

    active = { kind: button.dataset.projectOpen, button, left: window.scrollX, top: window.scrollY };
    renderViewer();
    viewer.showModal();
    closeButton.focus({ preventScroll: true });
  }

  function closeViewer() {
    if (!active) return;
    clearViewerSelection();
    if (viewer.open) viewer.close();

    const { button, left, top } = active;
    active = null;
    button.focus({ preventScroll: true });
    window.scrollTo({ left, top, behavior: "instant" });
  }

  function handleArrows(event) {
    if (event.altKey || event.ctrlKey || event.metaKey ||
        (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;

    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function bindSwipe(surface, step) {
    let start = null;
    let suppressClickUntil = 0;

    surface.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch" && event.isPrimary && !event.target.closest("button")) {
        start = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }
    });
    surface.addEventListener("pointerup", (event) => {
      if (!start || event.pointerId !== start.id) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      start = null;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        suppressClickUntil = Date.now() + 400;
        step(dx < 0 ? 1 : -1);
      }
    });
    surface.addEventListener("pointercancel", (event) => {
      if (start?.id === event.pointerId) start = null;
    });
    surface.addEventListener("click", (event) => {
      if (event.detail > 0 && Date.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, { capture: true });
  }

  section.addEventListener("click", (event) => {
    const control = event.target.closest("button");
    if (control?.hasAttribute("data-project-open")) {
      openViewer(control);
    } else if (control === closeButton) {
      closeViewer();
    } else if (viewer.open && active?.kind === "factura" &&
               control?.hasAttribute("data-project-step") && viewerMedia.contains(control)) {
      move(Number(control.dataset.projectStep));
    }
  });
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey) {
      const lastButton = viewerNext.hidden ? closeButton : viewerNext;
      const currentButton = document.activeElement;
      if (event.shiftKey && currentButton === closeButton) {
        event.preventDefault();
        lastButton.focus();
      } else if (!event.shiftKey && currentButton === lastButton) {
        event.preventDefault();
        closeButton.focus();
      }
    }
    if (active?.kind === "factura") handleArrows(event);
  });
  viewer.addEventListener("click", (event) => {
    if (!event.target.closest("button, img")) closeViewer();
  });
  viewer.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeViewer();
  });
  viewer.addEventListener("close", closeViewer);

  bindSwipe(viewerMedia, (direction) => {
    if (active?.kind === "factura") move(direction);
  });
  new MutationObserver(applyProjectTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  applyProjectTheme();
  renderGallery();
  galleryButton.disabled = false;
  portfolioButton.disabled = false;
  section.setAttribute("data-project-gallery-ready", "");
}

/* Navigation entre projets, indépendante de la galerie FACTURA. */
function initProjectCoverflow() {
  const section = document.getElementById("projects");
  const coverflow = section?.querySelector("[data-coverflow]");
  if (!coverflow || section.hasAttribute("data-coverflow-initialized") ||
      !("inert" in HTMLElement.prototype) || !CSS.supports("container-type", "inline-size")) return;

  const stage = coverflow.querySelector("[data-coverflow-stage]");
  const arrows = [...coverflow.querySelectorAll("[data-coverflow-step]")];
  const rotationButton = coverflow.querySelector("[data-coverflow-rotation]");
  const indicators = [...coverflow.querySelectorAll("[data-coverflow-select]")];
  const slots = [...stage.querySelectorAll(":scope > [data-coverflow-project]")];
  const articles = slots.map((slot) => slot.querySelector("article"));
  const previews = slots.map((slot) => slot.querySelector(".coverflow-preview"));
  const status = coverflow.querySelector("[data-coverflow-status]");
  const viewer = section.querySelector("#project-viewer");
  if (slots.length !== 4 || indicators.length !== slots.length || !viewer || !rotationButton) return;

  const phone = matchMedia("(max-width: 600px)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const hoverAvailable = matchMedia("(any-hover: hover)");
  const visibilityThreshold = 0.2;
  let activeIndex = 0;
  let gesture = null;
  let suppressedClick = null;
  let rotationTimer = 0;
  let inView = false;
  let pageActive = true;
  let hovering = false;
  let paused = false;
  let allowReducedMotion = false;
  let transitionFrame = 0;
  const wrapIndex = (index) => (index + slots.length) % slots.length;
  const positions = ["active", "next", "off", "previous"];
  const canPointToPreview = () => coverflow.clientWidth > 800;

  function isRotationPaused() {
    return paused || (reducedMotion.matches && !allowReducedMotion);
  }

  function updateRotationButton() {
    const stopped = isRotationPaused();
    rotationButton.toggleAttribute("data-paused", stopped);
    rotationButton.setAttribute("aria-label", stopped
      ? "Reprendre la rotation du carrousel de projets"
      : "Mettre en pause le carrousel de projets");
  }

  function canRotate() {
    return inView && pageActive && !document.hidden &&
      !isRotationPaused() && !gesture && !hovering && !viewer.open &&
      !stage.contains(document.activeElement);
  }

  function scheduleRotation() {
    clearTimeout(rotationTimer);
    rotationTimer = 0;
    if (canRotate()) {
      rotationTimer = setTimeout(() => {
        rotationTimer = 0;
        if (!canRotate()) return;
        const { top, bottom, height } = stage.getBoundingClientRect();
        const visibleHeight = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
        if (visibleHeight >= height * visibilityThreshold) move(1, false);
      }, 6000);
    }
  }

  function pauseForKeyboard() {
    paused = true;
    updateRotationButton();
    scheduleRotation();
  }

  function updateLayout() {
    const compact = phone.matches;
    const focused = document.activeElement;
    if (compact && arrows.includes(focused)) {
      indicators[activeIndex].focus({ preventScroll: true });
    }
    coverflow.toggleAttribute("data-coverflow-compact", compact);
    for (const arrow of arrows) arrow.hidden = compact;
    scheduleRotation();
  }

  function render(nextIndex, announce) {
    const focused = document.activeElement;
    if (announce && slots.some((slot) => slot.contains(focused))) {
      indicators[nextIndex].focus({ preventScroll: true });
    }

    activeIndex = nextIndex;
    slots.forEach((slot, index) => {
      const position = positions[wrapIndex(index - activeIndex)];
      const entering = slot.dataset.position === "off" && position !== "off";
      slot.toggleAttribute("data-entering", entering);
      slot.dataset.position = position;
      articles[index].inert = position !== "active";
      previews[index].hidden = position !== "previous" && position !== "next";
      if (position === "active") indicators[index].setAttribute("aria-current", "true");
      else indicators[index].removeAttribute("aria-current");
    });

    cancelAnimationFrame(transitionFrame);
    transitionFrame = requestAnimationFrame(() => {
      transitionFrame = requestAnimationFrame(() => {
        for (const slot of slots) slot.removeAttribute("data-entering");
      });
    });

    if (announce) {
      status.textContent = indicators[activeIndex].getAttribute("aria-label") + ", projet " +
        (activeIndex + 1) + " sur " + slots.length;
    }
  }

  function select(index, announce = true) {
    if (viewer.open || index < 0) return;
    if (index !== activeIndex) render(index, announce);
    scheduleRotation();
  }

  function move(direction, announce = true) {
    select(wrapIndex(activeIndex + direction), announce);
  }

  coverflow.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || viewer.open) return;
    if (button.hasAttribute("data-coverflow-step")) {
      move(Number(button.dataset.coverflowStep));
    } else if (button.hasAttribute("data-coverflow-select")) {
      select(indicators.indexOf(button));
    } else if (canPointToPreview() && button.classList.contains("coverflow-preview")) {
      select(previews.indexOf(button));
    }
  });

  coverflow.addEventListener("keydown", (event) => {
    if (!event.target.closest("[data-coverflow-controls], .coverflow-preview") ||
        event.altKey || event.ctrlKey || event.metaKey || viewer.open) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      pauseForKeyboard();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  });

  coverflow.addEventListener("pointerdown", (event) => {
    suppressedClick = null;
    if (event.button !== 0 || viewer.open) return;
    if (!event.isPrimary) {
      if (gesture) gesture.canSwipe = false;
      return;
    }
    gesture = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      canSwipe: event.pointerType === "touch" && Boolean(event.target.closest('[data-position="active"]')),
    };
    scheduleRotation();
  });

  coverflow.addEventListener("pointerup", (event) => {
    if (event.pointerId !== gesture?.id) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    const swipe = gesture.canSwipe && Math.abs(dx) >= 45 &&
      Math.abs(dx) > Math.abs(dy) * 1.3;
    gesture = null;
    if (swipe) {
      suppressedClick = { id: event.pointerId, until: performance.now() + 400 };
      move(dx < 0 ? 1 : -1);
    } else {
      scheduleRotation();
    }
  });

  function cancelGesture(event) {
    if (event.pointerId !== gesture?.id) return;
    gesture = null;
    scheduleRotation();
  }

  window.addEventListener("pointerup", cancelGesture);
  window.addEventListener("pointercancel", cancelGesture);
  coverflow.addEventListener("lostpointercapture", cancelGesture);
  coverflow.addEventListener("click", (event) => {
    if (event.detail === 0 || !suppressedClick) return;
    const { id, until } = suppressedClick;
    suppressedClick = null;
    if (performance.now() < until &&
        (event.pointerId === undefined || event.pointerId === id)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, { capture: true });

  rotationButton.addEventListener("click", () => {
    const resume = isRotationPaused();
    paused = !resume;
    allowReducedMotion = resume && reducedMotion.matches;
    updateRotationButton();
    scheduleRotation();
  });
  coverflow.addEventListener("focusin", (event) => {
    if (event.target.matches(":focus-visible")) pauseForKeyboard();
    else scheduleRotation();
  });
  coverflow.addEventListener("focusout", () => queueMicrotask(scheduleRotation));
  coverflow.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "touch" || !hoverAvailable.matches) return;
    hovering = true;
    scheduleRotation();
  });
  coverflow.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "touch") return;
    hovering = false;
    scheduleRotation();
  });
  hoverAvailable.addEventListener("change", () => {
    if (!hoverAvailable.matches) hovering = false;
    scheduleRotation();
  });
  reducedMotion.addEventListener("change", () => {
    allowReducedMotion = false;
    updateRotationButton();
    scheduleRotation();
  });
  phone.addEventListener("change", updateLayout);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) gesture = null;
    scheduleRotation();
  });
  window.addEventListener("pagehide", () => {
    pageActive = false;
    gesture = null;
    hovering = false;
    scheduleRotation();
  });
  window.addEventListener("pageshow", () => {
    pageActive = true;
    scheduleRotation();
  });
  new MutationObserver(scheduleRotation).observe(viewer, {
    attributes: true,
    attributeFilter: ["open"],
  });
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= visibilityThreshold;
        scheduleRotation();
      }, { threshold: visibilityThreshold })
    : null;

  const desktop = new ResizeObserver(() => {
    if (phone.matches !== coverflow.hasAttribute("data-coverflow-compact")) updateLayout();
    const focused = document.activeElement;
    if (!canPointToPreview() && previews.includes(focused)) {
      indicators[activeIndex].focus({ preventScroll: true });
    }
  });
  desktop.observe(coverflow);
  render(0, false);
  coverflow.setAttribute("data-coverflow-ready", "");
  section.setAttribute("data-coverflow-initialized", "");
  for (const control of coverflow.querySelectorAll("[data-coverflow-controls]")) control.hidden = false;
  updateLayout();
  updateRotationButton();
  rotationButton.hidden = !observer;
  observer?.observe(stage);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => coverflow.setAttribute("data-coverflow-motion", ""));
  });
}
