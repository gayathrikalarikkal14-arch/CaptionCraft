/**
 * CaptionCraft Application Controller
 * Minimal single-control SaaS UX preserving all generation, emoji,
 * Explore, Copy, Generate More, and localStorage Favorites features.
 */
document.addEventListener("DOMContentLoaded", () => {
  const Data = window.CaptionCraftData;
  const Engine = window.CaptionCraftEngine;

  const PREFS_KEY = "captioncraft_session_prefs_v3";
  const FAVS_KEY = "captioncraft_favorites_v1";

  const THEME_KEYS = {
    "No Preference": "default",
    "80s Retro": "80s",
    "90s": "90s",
    "2000s / Y2K": "2000s",
    "Gen Z": "genz",
    "Gen Alpha": "genalpha",
    "All Generations": "default",
  };

  const DEFAULT_STATE = {
    topic: "",
    contentType: "Instagram photo captions",
    generation: "No Preference",
    tone: "Cute",
    platform: "Instagram",
    length: "Medium",
    emojiPreference: "Auto Suggest",
    relationship: "General",
    offset: 0,
    emojiShuffleSeed: 0,
  };

  let state = loadSessionPrefs();
  let favorites = loadFavorites();
  let hasGenerated = false;
  let currentResults = [];
  let currentEmojiSet = [];
  let toastTimer = null;

  // DOM References (one control per setting)
  const htmlEl = document.documentElement;
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const navFavCountEl = document.getElementById("nav-fav-count");
  const mobileFavCountEl = document.getElementById("mobile-fav-count");

  const captionForm = document.getElementById("caption-form");
  const topicInput = document.getElementById("topic-input");

  const generationSelect = document.getElementById("generation-select");
  const platformSelect = document.getElementById("platform-select");
  const toneSelect = document.getElementById("tone-select");
  const lengthSelect = document.getElementById("length-select");
  const contentTypeSelect = document.getElementById("content-type-select");
  const emojiSelect = document.getElementById("emoji-select");
  const relationshipSelect = document.getElementById("relationship-select");

  const resultsSection = document.getElementById("stage-results");
  const resultsHeading = document.getElementById("results-heading");
  const resultsSubheading = document.getElementById("results-subheading");
  const resultsList = document.getElementById("results-list");
  const generateMoreBtn = document.getElementById("generate-more-btn");

  const emojiStudioContextEl = document.getElementById("emoji-studio-context");
  const emojiStudioGridEl = document.getElementById("emoji-studio-grid");
  const shuffleEmojisBtn = document.getElementById("shuffle-emojis-btn");

  const exploreGrid = document.getElementById("explore-grid");
  const favoritesList = document.getElementById("favorites-list");
  const favoritesEmpty = document.getElementById("favorites-empty");
  const clearFavoritesBtn = document.getElementById("clear-favorites-btn");
  const toastEl = document.getElementById("toast");

  // ========================================================================
  // Storage & Utility Helpers
  // ========================================================================
  function loadSessionPrefs() {
    try {
      const raw = sessionStorage.getItem(PREFS_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      return { ...DEFAULT_STATE, ...JSON.parse(raw), offset: 0 };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveSessionPrefs() {
    try {
      sessionStorage.setItem(PREFS_KEY, JSON.stringify({ ...state, offset: 0 }));
    } catch {
      // Ignore storage errors cleanly
    }
  }

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAVS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors cleanly
    }
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function copyText(text, toastMessage = "Copied to clipboard") {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
      showToast(toastMessage);
    } catch {
      showToast("Ready to copy — press Ctrl+C");
    }
  }

  // ========================================================================
  // Populate Controls
  // ========================================================================
  function populateSelect(selectEl, items, selectedValue) {
    if (!selectEl) return;
    selectEl.innerHTML = "";
    items.forEach((item) => {
      const val = typeof item === "string" ? item : item.id;
      const label = typeof item === "string" ? item : item.label;
      const option = document.createElement("option");
      option.value = val;
      option.textContent = label;
      if (val === selectedValue) option.selected = true;
      selectEl.appendChild(option);
    });
  }

  function populateGroupedContentTypes() {
    if (!contentTypeSelect) return;
    contentTypeSelect.innerHTML = "";
    Data.CONTENT_GROUPS.forEach((groupObj) => {
      const optGroup = document.createElement("optgroup");
      optGroup.label = groupObj.group;
      groupObj.items.forEach((item) => {
        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        if (item === state.contentType) option.selected = true;
        optGroup.appendChild(option);
      });
      contentTypeSelect.appendChild(optGroup);
    });
  }

  function applyActiveTheme() {
    const themeKey = THEME_KEYS[state.generation] || "default";
    htmlEl.setAttribute("data-theme", themeKey);
  }

  // ========================================================================
  // Caption Generation & Results Rendering
  // ========================================================================
  function generateCaptions({ append = false, scroll = true } = {}) {
    const rawTopic = topicInput ? topicInput.value.trim() : "";
    const effectiveTopic = rawTopic || state.topic || "Everyday Moments";
    state.topic = effectiveTopic;
    if (topicInput && !topicInput.value.trim()) {
      topicInput.value = effectiveTopic;
    }

    if (!append) {
      state.offset = 0;
    }

    const excludeTexts = append
      ? new Set(currentResults.map((item) => item.coreText))
      : new Set();

    let batch = [];
    if (state.generation === "All Generations") {
      const bundles = Engine.generateAllGenerations({
        topic: effectiveTopic,
        contentType: state.contentType,
        tone: state.tone,
        platform: state.platform,
        length: state.length,
        emojiPreference: state.emojiPreference,
        relationship: state.relationship,
        perGenerationCount: 4,
        offset: state.offset,
      });

      for (let round = 0; round < 4; round++) {
        bundles.forEach((bundle) => {
          if (bundle.items[round]) batch.push(bundle.items[round]);
        });
      }
      state.offset += 4;
    } else {
      batch = Engine.generate({
        topic: effectiveTopic,
        contentType: state.contentType,
        generation: state.generation,
        tone: state.tone,
        platform: state.platform,
        length: state.length,
        emojiPreference: state.emojiPreference,
        relationship: state.relationship,
        count: 20,
        offset: state.offset,
        excludeTexts,
      });
      state.offset += 20;
    }

    currentResults = append ? [...currentResults, ...batch] : batch;
    hasGenerated = true;
    if (resultsSection) resultsSection.hidden = false;
    saveSessionPrefs();

    renderResults(effectiveTopic);
    renderEmojiSuggestions();

    if (scroll && resultsSection) {
      resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function buildCopyPayload(item) {
    if (item.hashtags && item.hashtags.length) {
      return `${item.text}\n\n${item.hashtags.join(" ")}`;
    }
    return item.text;
  }

  function renderResults(topic) {
    if (!resultsList) return;
    resultsList.innerHTML = "";

    const isAllGen = state.generation === "All Generations";
    if (resultsHeading) {
      resultsHeading.textContent = isAllGen
        ? `Captions across all generations for “${topic}”`
        : `Captions for “${topic}”`;
    }
    if (resultsSubheading) {
      resultsSubheading.textContent = `${currentResults.length} results · ${state.generation} · ${state.tone} · ${state.platform} · ${state.length}`;
    }

    currentResults.forEach((item) => {
      const li = document.createElement("li");
      li.className = "caption-bullet-item";

      const saved = isFavorited(item.text);
      const genPrefix = isAllGen
        ? `<span class="caption-inline-gen">[${escapeHtml(item.generation)}]</span>`
        : "";
      const hashtagsHtml =
        item.hashtags && item.hashtags.length
          ? `<div class="caption-bullet-hashtags">${escapeHtml(item.hashtags.join(" "))}</div>`
          : "";

      li.innerHTML = `
        <div class="caption-bullet-body">
          <span class="bullet-dot" aria-hidden="true">•</span>
          <div class="caption-bullet-content">
            <p class="caption-bullet-text">${genPrefix}${escapeHtml(item.text)}</p>
            ${hashtagsHtml}
          </div>
        </div>
        <div class="caption-bullet-actions">
          <button type="button" class="btn-copy-minimal copy-action">Copy</button>
          <button
            type="button"
            class="btn-fav-minimal fav-action ${saved ? "is-saved" : ""}"
            aria-label="${saved ? "Remove from favorites" : "Add to favorites"}"
            title="${saved ? "Saved in Favorites" : "Save to Favorites"}"
          >${saved ? "♥" : "♡"}</button>
        </div>
      `;

      const copyBtn = li.querySelector(".copy-action");
      const favBtn = li.querySelector(".fav-action");
      favBtn.dataset.favText = item.text;

      copyBtn.addEventListener("click", () => copyText(buildCopyPayload(item)));
      favBtn.addEventListener("click", () => toggleFavorite(item));

      resultsList.appendChild(li);
    });
  }

  // ========================================================================
  // Emoji Suggestions Panel (Right Side on Desktop, Below on Mobile)
  // ========================================================================
  function renderEmojiSuggestions() {
    if (!emojiStudioGridEl) return;

    if (emojiStudioContextEl) {
      const topicShort = (state.topic || "Everyday").trim();
      emojiStudioContextEl.textContent = `${state.generation} · ${state.tone} · ${topicShort}`;
    }

    const emojis = Engine.getEmojiStudioItems({
      topic: state.topic,
      contentType: state.contentType,
      tone: state.tone,
      generation: state.generation,
      shuffleSeed: state.emojiShuffleSeed,
      previousSet: currentEmojiSet,
    });
    currentEmojiSet = emojis;

    emojiStudioGridEl.innerHTML = "";
    emojis.forEach((emoji) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "emoji-pick-btn";
      btn.textContent = emoji;
      btn.setAttribute("aria-label", `Copy emoji ${emoji}`);
      btn.title = `Click to copy ${emoji}`;
      btn.addEventListener("click", () => {
        copyText(emoji, `Copied ${emoji}`);
        btn.classList.add("is-copied");
        setTimeout(() => btn.classList.remove("is-copied"), 280);
      });
      emojiStudioGridEl.appendChild(btn);
    });
  }

  // ========================================================================
  // Favorites & Explore
  // ========================================================================
  function isFavorited(text) {
    return favorites.some((fav) => fav.text === text);
  }

  function toggleFavorite(item) {
    const existsIndex = favorites.findIndex((fav) => fav.text === item.text);
    if (existsIndex >= 0) {
      favorites.splice(existsIndex, 1);
      showToast("Removed from Favorites");
    } else {
      favorites.unshift({
        id: item.id || `fav-${Date.now()}`,
        text: item.text,
        generation: item.generation,
        tone: item.tone,
        platform: item.platform,
        contentType: item.contentType,
        hashtags: item.hashtags || [],
        savedAt: new Date().toISOString(),
      });
      showToast("Saved to Favorites");
    }
    saveFavorites();
    renderFavorites();
    refreshResultFavoriteButtons();
  }

  function refreshResultFavoriteButtons() {
    document.querySelectorAll("[data-fav-text]").forEach((btn) => {
      const saved = isFavorited(btn.dataset.favText);
      btn.classList.toggle("is-saved", saved);
      btn.textContent = saved ? "♥" : "♡";
      btn.setAttribute("aria-label", saved ? "Remove from favorites" : "Add to favorites");
      btn.title = saved ? "Saved in Favorites" : "Save to Favorites";
    });
  }

  function renderExploreCategories() {
    if (!exploreGrid) return;
    exploreGrid.innerHTML = "";
    Data.EXPLORE_CATEGORIES.forEach((cat) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "explore-card";
      card.innerHTML = `
        <span class="explore-title">${escapeHtml(cat.title)}</span>
        <span class="explore-desc">${escapeHtml(cat.description)}</span>
      `;
      card.addEventListener("click", () => {
        state.topic = cat.topic;
        state.contentType = cat.contentType;
        if (topicInput) topicInput.value = cat.topic;
        if (contentTypeSelect) contentTypeSelect.value = cat.contentType;
        saveSessionPrefs();
        generateCaptions({ append: false, scroll: true });
      });
      exploreGrid.appendChild(card);
    });
  }

  function renderFavorites() {
    const count = favorites.length;
    if (navFavCountEl) navFavCountEl.textContent = String(count);
    if (mobileFavCountEl) mobileFavCountEl.textContent = String(count);
    if (clearFavoritesBtn) clearFavoritesBtn.hidden = count === 0;
    if (favoritesEmpty) favoritesEmpty.hidden = count > 0;
    if (!favoritesList) return;

    favoritesList.innerHTML = "";
    favorites.forEach((fav, index) => {
      const li = document.createElement("li");
      li.className = "caption-bullet-item";
      const hashtagsHtml =
        fav.hashtags && fav.hashtags.length
          ? `<div class="caption-bullet-hashtags">${escapeHtml(fav.hashtags.join(" "))}</div>`
          : "";

      li.innerHTML = `
        <div class="caption-bullet-body">
          <span class="bullet-dot" aria-hidden="true">•</span>
          <div class="caption-bullet-content">
            <p class="caption-bullet-text">${escapeHtml(fav.text)}</p>
            ${hashtagsHtml}
            <div class="favorites-meta">${escapeHtml(fav.generation || "No Preference")} · ${escapeHtml(fav.tone || "Cute")}</div>
          </div>
        </div>
        <div class="caption-bullet-actions">
          <button type="button" class="btn-copy-minimal fav-copy">Copy</button>
          <button type="button" class="btn-copy-minimal fav-remove">Remove</button>
        </div>
      `;

      li.querySelector(".fav-copy").addEventListener("click", () => copyText(buildCopyPayload(fav)));
      li.querySelector(".fav-remove").addEventListener("click", () => {
        favorites.splice(index, 1);
        saveFavorites();
        renderFavorites();
        refreshResultFavoriteButtons();
        showToast("Removed from Favorites");
      });

      favoritesList.appendChild(li);
    });
  }

  // ========================================================================
  // Event Listeners
  // ========================================================================
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  [...navLinks, ...mobileNavLinks].forEach((link) => {
    link.addEventListener("click", () => {
      const target = link.dataset.nav;
      navLinks.forEach((l) => l.classList.toggle("active", l.dataset.nav === target));
      mobileNavLinks.forEach((l) => l.classList.toggle("active", l.dataset.nav === target));
    });
  });

  if (topicInput) {
    topicInput.value = state.topic || "";
    topicInput.addEventListener("input", () => {
      state.topic = topicInput.value;
      saveSessionPrefs();
    });
  }

  if (captionForm) {
    captionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      generateCaptions({ append: false, scroll: true });
    });
  }

  function bindPrefSelect(el, key, onChangeExtra = null) {
    if (!el) return;
    el.addEventListener("change", () => {
      state[key] = el.value;
      if (onChangeExtra) onChangeExtra();
      saveSessionPrefs();
      if (hasGenerated) {
        generateCaptions({ append: false, scroll: false });
      }
    });
  }

  populateSelect(generationSelect, Data.GENERATIONS, state.generation);
  populateSelect(platformSelect, Data.PLATFORMS, state.platform);
  populateSelect(toneSelect, Data.TONES, state.tone);
  populateSelect(lengthSelect, Data.LENGTHS, state.length);
  populateGroupedContentTypes();
  populateSelect(emojiSelect, Data.EMOJI_PREFERENCES, state.emojiPreference);
  populateSelect(relationshipSelect, Data.RELATIONSHIPS, state.relationship);

  bindPrefSelect(generationSelect, "generation", applyActiveTheme);
  bindPrefSelect(platformSelect, "platform");
  bindPrefSelect(toneSelect, "tone");
  bindPrefSelect(lengthSelect, "length");
  bindPrefSelect(contentTypeSelect, "contentType");
  bindPrefSelect(emojiSelect, "emojiPreference");
  bindPrefSelect(relationshipSelect, "relationship");

  if (generateMoreBtn) {
    generateMoreBtn.addEventListener("click", () => {
      generateCaptions({ append: true, scroll: false });
      showToast("Added 20 more captions");
    });
  }

  if (shuffleEmojisBtn) {
    shuffleEmojisBtn.addEventListener("click", () => {
      state.emojiShuffleSeed += 1;
      renderEmojiSuggestions();
      showToast("Shuffled emojis");
    });
  }

  if (clearFavoritesBtn) {
    clearFavoritesBtn.addEventListener("click", () => {
      favorites = [];
      saveFavorites();
      renderFavorites();
      refreshResultFavoriteButtons();
      showToast("Cleared all favorites");
    });
  }

  // Init
  applyActiveTheme();
  renderExploreCategories();
  renderFavorites();
});
