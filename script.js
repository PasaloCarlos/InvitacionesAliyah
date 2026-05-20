(function () {
  "use strict";

  // ---------- 1. Utilities ----------

  function isNonEmptyString(v) {
    return typeof v === "string" && v.trim().length > 0;
  }

  function camelToKebab(s) {
    return s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function setText(bindKey, value) {
    document.querySelectorAll('[data-bind="' + bindKey + '"]').forEach(function (el) {
      el.textContent = value;
    });
  }

  // ---------- 2. Validation ----------

  function validateConfig(c) {
    var errors = [];

    if (!c) {
      errors.push("window.eventConfig is not defined — make sure event.config.js loads before script.js");
      return errors;
    }

    var meta = c.meta || {};
    ["lang", "pageTitle", "heroTitle", "eyebrow", "meetingPoint"].forEach(function (k) {
      if (!isNonEmptyString(meta[k])) errors.push("meta." + k + " must be a non-empty string");
    });
    if (meta.heroSubtitle != null && !isNonEmptyString(meta.heroSubtitle)) {
      errors.push("meta.heroSubtitle, if set, must be a non-empty string");
    }

    var proposalEnabled = !c.proposal || c.proposal.enabled !== false;
    if (proposalEnabled) {
      if (!isNonEmptyString(c.proposal && c.proposal.heading)) errors.push("proposal.heading must be a non-empty string");
      if (!Array.isArray(c.proposal && c.proposal.stops) || c.proposal.stops.length === 0) {
        errors.push("proposal.stops must be a non-empty array");
      } else {
        c.proposal.stops.forEach(function (stop, i) {
          if (!isNonEmptyString(stop.title)) errors.push("proposal.stops[" + i + "].title must be a non-empty string");
          if (!isNonEmptyString(stop.description)) errors.push("proposal.stops[" + i + "].description must be a non-empty string");
          var hasMapUrl = isNonEmptyString(stop.mapUrl);
          var hasMapLinkText = isNonEmptyString(stop.mapLinkText);
          if (hasMapUrl !== hasMapLinkText) {
            errors.push("proposal.stops[" + i + "]: mapUrl and mapLinkText must both be set or both omitted");
          }
          if (stop.hoverGif != null && !isNonEmptyString(stop.hoverGif)) {
            errors.push("proposal.stops[" + i + "].hoverGif, if set, must be a non-empty string");
          }
        });
      }
    }

    if (c.music && c.music.enabled === true) {
      ["audioSrc", "playButtonLabel", "pauseButtonLabel"].forEach(function (k) {
        if (!isNonEmptyString(c.music[k])) errors.push("music." + k + " must be a non-empty string");
      });
      if (!Array.isArray(c.music.gifPlaylist) || c.music.gifPlaylist.length === 0) {
        errors.push("music.gifPlaylist must be a non-empty array");
      } else {
        c.music.gifPlaylist.forEach(function (g, i) {
          if (!isNonEmptyString(g.src)) errors.push("music.gifPlaylist[" + i + "].src must be a non-empty string");
          if (typeof g.durationMs !== "number" || g.durationMs <= 0) {
            errors.push("music.gifPlaylist[" + i + "].durationMs must be a positive number");
          }
        });
      }
    }

    if (c.rsvp && c.rsvp.enabled === true) {
      ["heading", "yesLabel", "noLabel", "noHoverLabel", "noClickResponse"].forEach(function (k) {
        if (!isNonEmptyString(c.rsvp[k])) errors.push("rsvp." + k + " must be a non-empty string");
      });
      if (c.rsvp.celebrationGlyphs != null) {
        if (!Array.isArray(c.rsvp.celebrationGlyphs) || c.rsvp.celebrationGlyphs.length === 0) {
          errors.push("rsvp.celebrationGlyphs, if set, must be a non-empty array");
        } else {
          c.rsvp.celebrationGlyphs.forEach(function (g, i) {
            if (!g || !isNonEmptyString(g.char)) {
              errors.push("rsvp.celebrationGlyphs[" + i + "].char must be a non-empty string");
            }
          });
        }
      }
    }

    if (c.countdown && c.countdown.enabled === true) {
      var t = c.countdown.target;
      var hasFixed = !!(t && t.fixedDate);
      var hasWeekly = !!(t && t.weekly);
      if (hasFixed === hasWeekly) {
        errors.push("countdown.target must have exactly one of fixedDate or weekly");
      }
      if (hasFixed && isNaN(new Date(t.fixedDate).getTime())) {
        errors.push("countdown.target.fixedDate must be a valid ISO datetime");
      }
      if (hasWeekly) {
        var w = t.weekly;
        if (typeof w.dayOfWeek !== "number" || w.dayOfWeek < 0 || w.dayOfWeek > 6) {
          errors.push("countdown.target.weekly.dayOfWeek must be a number 0–6");
        }
        if (typeof w.hour !== "number" || w.hour < 0 || w.hour > 23) {
          errors.push("countdown.target.weekly.hour must be a number 0–23");
        }
        if (typeof w.rolloverHour !== "number" || w.rolloverHour < 0 || w.rolloverHour > 23) {
          errors.push("countdown.target.weekly.rolloverHour must be a number 0–23");
        }
      }
      ["kicker", "title", "calculatingLabel", "arrivedLabel", "closeAriaLabel"].forEach(function (k) {
        if (!isNonEmptyString(c.countdown[k])) errors.push("countdown." + k + " must be a non-empty string");
      });
      if (c.countdown.photo != null && !isNonEmptyString(c.countdown.photo)) {
        errors.push("countdown.photo, if set, must be a non-empty string");
      }
    }

    return errors;
  }

  function renderConfigErrors(errors) {
    var banner = document.createElement("div");
    banner.id = "config-error-banner";
    banner.style.cssText =
      "position:fixed;top:0;left:0;right:0;z-index:9999;" +
      "background:#b03a48;color:#fff;padding:14px 18px;" +
      "font:13px/1.4 Consolas,monospace;box-shadow:0 4px 12px rgba(0,0,0,0.3);";
    banner.innerHTML =
      "<strong>event.config.js validation failed:</strong><br>" +
      errors.map(function (e) { return "• " + escapeHtml(e); }).join("<br>");
    (document.body || document.documentElement).appendChild(banner);
  }

  // ---------- 3. Theme ----------

  function applyTheme(theme) {
    if (!theme) return;
    var root = document.documentElement;
    if (theme.palette) {
      Object.keys(theme.palette).forEach(function (key) {
        root.style.setProperty("--" + camelToKebab(key), theme.palette[key]);
      });
    }
    if (isNonEmptyString(theme.background)) {
      document.body.style.background = theme.background;
    }
    if (theme.fonts) {
      if (isNonEmptyString(theme.fonts.googleFontsUrl)) {
        var link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = theme.fonts.googleFontsUrl;
        document.head.appendChild(link);
      }
      if (isNonEmptyString(theme.fonts.display)) root.style.setProperty("--font-display", theme.fonts.display);
      if (isNonEmptyString(theme.fonts.body)) root.style.setProperty("--font-body", theme.fonts.body);
    }
    if (isNonEmptyString(theme.cursor)) {
      root.style.setProperty("--cursor-url", 'url("' + theme.cursor + '")');
    }
  }

  // ---------- 4. Static hydration ----------

  function hydrateStatic(c) {
    document.documentElement.lang = c.meta.lang;
    document.title = c.meta.pageTitle;
    setText("eyebrow", c.meta.eyebrow);
    setText("heroTitle", c.meta.heroTitle);
    setText("meetingPoint", c.meta.meetingPoint);

    var subtitleEl = document.querySelector('[data-bind="heroSubtitle"]');
    if (subtitleEl) {
      if (isNonEmptyString(c.meta.heroSubtitle)) {
        subtitleEl.textContent = c.meta.heroSubtitle;
      } else {
        subtitleEl.remove();
      }
    }
  }

  // ---------- 5. Stops ----------

  function renderStops(c) {
    if (c.proposal && c.proposal.enabled === false) {
      var section = document.querySelector('[data-section="proposal"]');
      if (section) section.remove();
      return;
    }
    setText("proposalHeading", c.proposal.heading);

    var template = document.getElementById("stopTemplate");
    var list = document.querySelector("[data-stop-list]");
    if (!template || !list) return;

    var stickerClasses = ["sticker-a", "sticker-b", "sticker-c"];

    c.proposal.stops.forEach(function (stop, i) {
      var frag = template.content.cloneNode(true);
      var article = frag.querySelector(".parada-card");
      var stickerEl = frag.querySelector('[data-bind-stop="title"]');
      var descEl = frag.querySelector('[data-bind-stop="description"]');
      var linkEl = frag.querySelector('[data-bind-stop="mapLink"]');
      var gifEl = frag.querySelector('[data-bind-stop="hoverGif"]');
      var paradaNumEl = frag.querySelector('[data-bind-stop="paradaNum"]');

      article.classList.add("parada-" + (i + 1));
      stickerEl.classList.add(stickerClasses[i % stickerClasses.length]);
      stickerEl.textContent = stop.title;
      descEl.textContent = stop.description;
      paradaNumEl.textContent = String(i + 1);

      if (isNonEmptyString(stop.mapUrl) && isNonEmptyString(stop.mapLinkText)) {
        linkEl.href = stop.mapUrl;
        linkEl.textContent = stop.mapLinkText;
      } else {
        linkEl.remove();
      }

      if (isNonEmptyString(stop.hoverGif)) {
        gifEl.src = stop.hoverGif;
        gifEl.alt = "Gif sorpresa de la parada " + (i + 1);
        (function (g, src) {
          article.addEventListener("mouseenter", function () {
            g.src = src + "?v=" + Date.now();
          });
        })(gifEl, stop.hoverGif);
      } else {
        gifEl.remove();
      }

      list.appendChild(frag);
    });
  }

  // ---------- 6. Music ----------

  function setupMusic(c) {
    if (!c.music || c.music.enabled !== true) {
      document.querySelectorAll('[data-section="music"]').forEach(function (el) { el.remove(); });
      var audio = document.querySelector("[data-audio]");
      if (audio) audio.remove();
      return;
    }

    setText("musicPlayLabel", c.music.playButtonLabel);

    var audioEl = document.querySelector("[data-audio]");
    var source = audioEl.querySelector("source");
    source.src = c.music.audioSrc;
    audioEl.load();

    var musicToggle = document.getElementById("musicToggle");
    var musicStage = document.getElementById("musicStage");
    var musicGif = document.getElementById("musicGif");

    var gifIndex = 0;
    var gifTimer = null;
    var partyTimer = null;

    function pickRandomIndex() {
      return Math.floor(Math.random() * c.music.gifPlaylist.length);
    }

    function setGifFrame(idx) {
      musicGif.src = c.music.gifPlaylist[idx].src + "?v=" + Date.now();
    }

    function scheduleNextGif() {
      var current = c.music.gifPlaylist[gifIndex];
      setGifFrame(gifIndex);
      gifTimer = setTimeout(function () {
        gifIndex = pickRandomIndex();
        scheduleNextGif();
      }, current.durationMs);
    }

    function spawnPartyGif() {
      var item = c.music.gifPlaylist[pickRandomIndex()];
      var img = document.createElement("img");
      img.src = item.src + "?v=" + Date.now();
      img.alt = "";
      img.className = "party-gif";
      img.setAttribute("aria-hidden", "true");
      // Random position avoiding the edges
      img.style.left = (5 + Math.random() * 80) + "vw";
      img.style.top = (10 + Math.random() * 75) + "vh";
      img.style.width = (110 + Math.random() * 80) + "px";
      img.style.setProperty("--rot", (-12 + Math.random() * 24) + "deg");
      document.body.appendChild(img);
      setTimeout(function () { img.remove(); }, 3200);
    }

    function schedulePartyGif() {
      spawnPartyGif();
      partyTimer = setTimeout(schedulePartyGif, 1600 + Math.random() * 900);
    }

    function startGifRotation() {
      stopGifRotation();
      musicStage.classList.add("active");
      gifIndex = pickRandomIndex();
      scheduleNextGif();
      schedulePartyGif();
    }

    function stopGifRotation() {
      if (gifTimer) { clearTimeout(gifTimer); gifTimer = null; }
      if (partyTimer) { clearTimeout(partyTimer); partyTimer = null; }
      musicStage.classList.remove("active");
    }

    musicGif.addEventListener("error", function () {
      if (c.music.gifPlaylist.length > 1) {
        gifIndex = pickRandomIndex();
      }
    });

    musicToggle.addEventListener("click", function () {
      if (audioEl.paused) {
        audioEl.play().then(function () {
          musicToggle.textContent = c.music.pauseButtonLabel;
          startGifRotation();
        }).catch(function () {
          var responseEl = document.getElementById("responseText");
          if (responseEl) {
            responseEl.textContent = "No se pudo reproducir. Verifica que exista " + c.music.audioSrc + ".";
            responseEl.classList.remove("accepted");
          }
        });
      } else {
        audioEl.pause();
        musicToggle.textContent = c.music.playButtonLabel;
        stopGifRotation();
      }
    });
  }

  // ---------- 7. Countdown ----------

  function getTargetDateTime(target) {
    if (target.fixedDate) return new Date(target.fixedDate);
    var w = target.weekly;
    var now = new Date();
    var out = new Date(now);
    var today = now.getDay();
    var daysUntil = (w.dayOfWeek - today + 7) % 7;
    if (daysUntil === 0 && now.getHours() >= w.rolloverHour) daysUntil = 7;
    out.setDate(now.getDate() + daysUntil);
    out.setHours(w.hour, 0, 0, 0);
    return out;
  }

  function setupCountdown(c) {
    if (!c.countdown || c.countdown.enabled !== true) {
      var modalEl = document.getElementById("countdownModal");
      if (modalEl) modalEl.remove();
      return null;
    }

    setText("countdownKicker", c.countdown.kicker);
    setText("countdownTitle", c.countdown.title);
    setText("countdownCalculating", c.countdown.calculatingLabel);

    var photoEl = document.querySelector('[data-bind="countdownPhoto"]');
    if (photoEl) {
      if (isNonEmptyString(c.countdown.photo)) {
        photoEl.src = c.countdown.photo;
        photoEl.alt = c.countdown.title;
      } else {
        photoEl.remove();
      }
    }

    var closeBtn = document.getElementById("modalCloseBtn");
    if (closeBtn) closeBtn.setAttribute("aria-label", c.countdown.closeAriaLabel);

    var modal = document.getElementById("countdownModal");
    var textEl = document.getElementById("modalCountdownText");
    var timer = null;

    function update() {
      if (!textEl) return;
      var now = new Date();
      var target = getTargetDateTime(c.countdown.target);
      var diff = target.getTime() - now.getTime();
      if (diff <= 0) { textEl.textContent = c.countdown.arrivedLabel; return; }
      var totalMin = Math.floor(diff / 60000);
      var days = Math.floor(totalMin / (60 * 24));
      var hours = Math.floor((totalMin % (60 * 24)) / 60);
      var minutes = totalMin % 60;
      var seconds = Math.floor((diff % 60000) / 1000);
      textEl.textContent = days + "d " + hours + "h " + minutes + "m " + seconds + "s";
    }

    function open() {
      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
      update();
      if (timer) clearInterval(timer);
      timer = setInterval(update, 1000);
    }

    function close() {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
      if (timer) { clearInterval(timer); timer = null; }
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    window.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    // Auto-open modal on load when RSVP is disabled (no Yes button to trigger it).
    if (!c.rsvp || c.rsvp.enabled !== true) open();

    return { open: open, close: close };
  }

  // ---------- 8. RSVP ----------

  var DEFAULT_GLYPHS = [
    { char: "❤", type: "heart" },
    { char: "✨", type: "sparkle" },
    { char: "♫", type: "note" },
    { char: "♪", type: "note" }
  ];

  function setupRSVP(c, countdownApi) {
    if (!c.rsvp || c.rsvp.enabled !== true) {
      var card = document.getElementById("rsvpCard");
      if (card) card.remove();
      return;
    }

    setText("rsvpHeading", c.rsvp.heading);
    setText("yesLabel", c.rsvp.yesLabel);
    setText("noLabel", c.rsvp.noLabel);

    var yesBtn = document.getElementById("yesBtn");
    var noBtn = document.getElementById("noBtn");
    var responseText = document.getElementById("responseText");

    yesBtn.addEventListener("click", function () { celebrate(c, countdownApi); });

    noBtn.addEventListener("mouseenter", function () { noBtn.textContent = c.rsvp.noHoverLabel; });
    noBtn.addEventListener("mouseleave", function () { noBtn.textContent = c.rsvp.noLabel; });
    noBtn.addEventListener("click", function () {
      responseText.textContent = c.rsvp.noClickResponse;
      responseText.classList.remove("accepted");
    });
  }

  function celebrate(c, countdownApi) {
    var responseText = document.getElementById("responseText");
    if (responseText) {
      responseText.textContent = "";
      responseText.classList.remove("accepted");
    }
    if (countdownApi) countdownApi.open();

    var old = document.querySelector(".yes-party");
    if (old) old.remove();

    var glyphs = (c.rsvp.celebrationGlyphs && c.rsvp.celebrationGlyphs.length > 0)
      ? c.rsvp.celebrationGlyphs : DEFAULT_GLYPHS;

    var party = document.createElement("div");
    party.className = "yes-party";
    party.setAttribute("aria-hidden", "true");

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var lowCpu = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    var baseBurst = reducedMotion ? 36 : (lowCpu ? 56 : 88);
    var secondBurstDelay = reducedMotion ? 700 : 850;
    var removeDelay = reducedMotion ? 3800 : 5200;

    function spawnBurst(count, delayMs) {
      setTimeout(function () {
        var fragment = document.createDocumentFragment();
        for (var i = 0; i < count; i += 1) {
          var piece = document.createElement("span");
          var pick = glyphs[Math.floor(Math.random() * glyphs.length)];
          piece.className = "party-piece" + (pick.type ? " " + pick.type : "");
          piece.textContent = pick.char;
          piece.style.left = Math.random() * 100 + "%";
          piece.style.animationDelay = Math.random() * 240 + "ms";
          piece.style.animationDuration = 1400 + Math.random() * 1300 + "ms";
          piece.style.fontSize = 16 + Math.random() * 34 + "px";
          piece.style.setProperty("--drift", -100 + Math.random() * 200 + "px");
          fragment.appendChild(piece);
        }
        party.appendChild(fragment);
      }, delayMs);
    }

    spawnBurst(baseBurst, 0);
    spawnBurst(baseBurst, secondBurstDelay);
    document.body.appendChild(party);
    setTimeout(function () { party.remove(); }, removeDelay);
  }

  // ---------- 9. Init ----------

  document.addEventListener("DOMContentLoaded", function () {
    var config = window.eventConfig;
    var errors = validateConfig(config);
    if (errors.length > 0) {
      renderConfigErrors(errors);
      return;
    }
    applyTheme(config.theme);
    hydrateStatic(config);
    renderStops(config);
    setupMusic(config);
    var countdownApi = setupCountdown(config);
    setupRSVP(config, countdownApi);
  });
})();
