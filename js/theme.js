/**
 * TRILAYER DESIGN SYSTEM — THEME & DENSITY ENGINE
 * Enforces pure light theme and manages [data-density] (compact, default, comfortable).
 * Persists user density preference in localStorage.
 */

const STORAGE_KEYS = {
  DENSITY: "trilayer_docs_density"
};

export class ThemeManager {
  constructor() {
    this.theme = "light";
    this.density = this.getStoredItem(STORAGE_KEYS.DENSITY, "default");
    this.init();
  }

  getStoredItem(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  setStoredItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  init() {
    document.documentElement.setAttribute("data-theme", "light");
    this.applyDensity(this.density);
    this.bindEvents();
  }

  applyDensity(density) {
    this.density = density;
    this.setStoredItem(STORAGE_KEYS.DENSITY, density);
    document.documentElement.setAttribute("data-density", density);

    this.updateDensityUI();
    window.dispatchEvent(new CustomEvent("tl:density-change", { detail: { density } }));
  }

  updateDensityUI() {
    const select = document.getElementById("tl-density-select");
    if (select) {
      select.value = this.density;
    }
  }

  bindEvents() {
    const densitySelect = document.getElementById("tl-density-select");
    if (densitySelect) {
      densitySelect.addEventListener("change", (e) => this.applyDensity(e.target.value));
    }
  }
}
