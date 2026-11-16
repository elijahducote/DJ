import BlurryImageLoad from "./blurry-load.js";
import { throttle } from "./utility.js";

const content = document.getElementById("content");
const drawer = document.getElementById("drawer");
const navUX = document.getElementById("nav-ux");
const menu = document.getElementById("menu");
const socialLinks = Array.from(document.querySelectorAll(".newmedia"));
const bgImg = document.querySelector("img.d-ev-music-image");
const desktopBg = window.matchMedia("(min-width: 772px) and (orientation: landscape)");
const pickBg = () => desktopBg.matches
  ? "/cdn/media/img/bg-desktop.png"
  : "/cdn/media/img/bg-mobile.png";

let navigating = false;

function updateNavIcons(pathSwap) {
  const current = pathSwap !== undefined
    ? pathSwap
    : (window.location.pathname.replace(/^\/+|\/+$/g, "") || "home");

  document.querySelectorAll("h2[data-link] .letter-icon").forEach(icon => {
    const section = icon.closest("h2");
    const dataLink = section.dataset.link || "/";
    const normalizedLink = dataLink === "/" ? "home" : dataLink;

    if (normalizedLink === current) {
      icon.style.opacity = "1";
      icon.style.filter = "brightness(0) saturate(100%) invert(84%) sepia(100%) saturate(1000%) hue-rotate(0deg)";
      section.style.color = "yellow";
    } else {
      icon.style.opacity = section.classList.contains("nav-top-section") ? "0.5" : "1";
      icon.style.filter = "grayscale(100%)";
      section.style.color = "";
    }
  });
}

function openMenu() {
  Object.assign(navUX.style, { display: "initial", visibility: "visible" });
  window.setTimeout(() => {
    navUX.style.opacity = "1";
  }, 100);
}

function closeMenu() {
  navUX.addEventListener("transitionend", function () {
    Object.assign(navUX.style, { display: "none", visibility: "hidden", opacity: "0" });
  }, { once: true });
  navUX.style.opacity = "0";
}

function setSocials(visible) {
  socialLinks.forEach(link => {
    link.style.setProperty("display", "revert", "important");
    link.style.setProperty("visibility", "visible", "important");
    link.style.setProperty("opacity", visible ? "1" : "0", "important");
  });
}

function handleScroll() {
  const max = content.scrollHeight - content.clientHeight;
  const height = max > 0 ? content.scrollTop / max : 0;
  const valU = Math.min(Math.max(0, 1 - height), 1);
  const percentage = Math.round(valU * 100);

  if (percentage < 50) {
    drawer.classList.add("aloft");
    setSocials(false);
  } else {
    drawer.classList.remove("aloft");
    setSocials(true);
  }
}

function applyBackground() {
  const url = pickBg();
  if (!bgImg) return;
  bgImg.setAttribute("data-large", url);
  if (!bgImg.classList.contains("blurry-load")) bgImg.src = url;
}

function scrollToTop() {
  content.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function initDrawer() {
  if (!drawer) return;

  drawer.addEventListener("click", (event) => {
    const target = event.target;

    if (target.classList.contains("aloft")) {
      target.classList.add("aloft-b");

      target.addEventListener("mouseout", (mouseEvent) => {
        mouseEvent.target.classList.remove("aloft-b");
      }, { once: true });

      target.addEventListener("touchend", (touchEvent) => {
        touchEvent.target.classList.remove("aloft-b");
      }, { once: true });

      scrollToTop();
      return;
    }

    openMenu();
  });

  drawer.addEventListener("touchend", (event) => {
    const target = event.target;

    if (target.classList.contains("aloft")) {
      target.classList.add("aloft-b");
      window.setTimeout(() => {
        document.getElementById("drawer").classList.remove("aloft-b");
      }, 1000);

      scrollToTop();
      return;
    }

    openMenu();
  });

  drawer.addEventListener("mouseenter", () => {
    if (navUX.style.opacity !== "1") openMenu();
  });
}

function pagePath(pathname) {
  return pathname.replace(/^\/+|\/+$/g, "") || "home";
}

function isCurrentPage(link) {
  const url = new URL(link.href, window.location.href);
  return url.origin === window.location.origin && pagePath(url.pathname) === pagePath(window.location.pathname);
}

function initMenu() {
  if (!menu) return;

  const exit = menu.querySelector(".exit-icon");
  if (exit) {
    exit.addEventListener("click", closeMenu);
    exit.addEventListener("touchend", throttle(closeMenu, 3000));
  }
}

function initNavLinks() {
  document.querySelectorAll("a.nav-link").forEach(link => {
    link.addEventListener("click", (event) => {
      if (link.target === "_blank") {
        if (menu && menu.contains(link)) closeMenu();
        return;
      }

      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      // A second navigation while a cross-document transition is running makes
      // Chromium abort that transition, so let the in-flight one finish.
      if (navigating) {
        event.preventDefault();
        return;
      }

      // The legacy SPA ignored clicks on the section already being viewed;
      // do the same instead of reloading the document.
      if (isCurrentPage(link)) event.preventDefault();
    });
  });
}

function initViewTransitions() {
  window.addEventListener("pageswap", () => {
    navigating = true;

    // Clear the guard if this navigation never commits.
    window.setTimeout(() => {
      navigating = false;
    }, 1500);
  });

  // Chromium also rejects the aborted transition as an unhandled promise
  // rejection; that is expected browser behaviour, not a script failure.
  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason;

    if (reason?.name === "AbortError" && /Transition was skipped/.test(reason.message || "")) {
      event.preventDefault();
    }
  });
}

function init() {
  updateNavIcons();
  initDrawer();
  initMenu();
  initNavLinks();
  initViewTransitions();
  applyBackground();

  desktopBg.addEventListener("change", applyBackground);

  const blurryLoader = new BlurryImageLoad();
  blurryLoader.load();
  window.addEventListener("load", () => blurryLoader.load(), { once: true });

  content.addEventListener("scroll", throttle(handleScroll, 250), { passive: true });
  content.addEventListener("scrollend", handleScroll);

  window.addEventListener("pageshow", () => updateNavIcons());
  window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") updateNavIcons();
  });
}

init();

export { updateNavIcons, openMenu, closeMenu, setSocials };
