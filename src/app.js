// Data utama undangan - ubah sesuai kebutuhan
const weddingData = {
  bride: {
    name: "Sarah",
    fullName: "Sarah Jennifer",
    parents: "Putri dari Bapak Ahmad & Ibu Siti",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
  },
  groom: {
    name: "John",
    fullName: "John Michael",
    parents: "Putra dari Bapak Budi & Ibu Ani",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  },
  event: {
    date: "15 Februari 2025",
    city: "Jakarta",
    weddingDate: "2025-02-15T08:00:00+07:00",
    akad: {
      date: "Sabtu, 15 Februari 2025",
      time: "08:00 - 10:00 WIB",
      location: "Masjid Agung Jakarta, Jl. Sudirman No. 123",
      mapLink: "https://maps.google.com"
    },
    resepsi: {
      date: "Sabtu, 15 Februari 2025",
      time: "11:00 - 15:00 WIB",
      location: "Grand Ballroom Hotel Santika, Jl. Thamrin No. 45",
      mapLink: "https://maps.google.com"
    }
  }
};

const params = new URLSearchParams(window.location.search);
const guestName = params.get("to")?.trim() || "Tamu Terhormat";

const setText = (id, value) => {
  const el = document.getElementById(id);
  if (el && value) el.textContent = value;
};

const setAttr = (id, attr, value) => {
  const el = document.getElementById(id);
  if (el && value) el.setAttribute(attr, value);
};

function applyWeddingData() {
  const couple = `${weddingData.bride.name} & ${weddingData.groom.name}`;
  setText("brand", couple);
  setText("title-couple", couple);
  setText("summary-couple", couple);
  setText("footer-couple", couple);
  setText("wedding-date", weddingData.event.date);
  setText("summary-date", weddingData.event.date);
  setText("summary-location", weddingData.event.city);
  setText("hero-date", `${weddingData.event.date} • ${weddingData.event.city}`);
  setText("info-date", weddingData.event.date);
  setText("info-city", weddingData.event.city);

  setText("bride-full-name", weddingData.bride.fullName);
  setText("bride-parents", weddingData.bride.parents);
  setAttr("bride-photo", "src", weddingData.bride.photo);

  setText("groom-full-name", weddingData.groom.fullName);
  setText("groom-parents", weddingData.groom.parents);
  setAttr("groom-photo", "src", weddingData.groom.photo);

  setText("akad-date", weddingData.event.akad.date);
  setText("akad-time", weddingData.event.akad.time);
  setText("akad-location", weddingData.event.akad.location);
  setAttr("akad-map", "href", weddingData.event.akad.mapLink);

  setText("resepsi-date", weddingData.event.resepsi.date);
  setText("resepsi-time", weddingData.event.resepsi.time);
  setText("resepsi-location", weddingData.event.resepsi.location);
  setAttr("resepsi-map", "href", weddingData.event.resepsi.mapLink);

  setText("gift-name-1", weddingData.bride.fullName);
  setText("gift-name-2", weddingData.groom.fullName);
  
  setText("footer-couple-2", couple);

  document.title = `Undangan ${couple}`;
}

function renderGuestName() {
  const guestTargets = document.querySelectorAll("#guest-name, [data-guest]");
  guestTargets.forEach((el) => (el.textContent = guestName));
  setText("hero-guest", `Kepada Yth. ${guestName}, senang rasanya bila Anda hadir.`);
}

function syncQueryOnLinks() {
  if (!params.get("to")) return;
  document.querySelectorAll("[data-sync-query]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    const url = new URL(href, window.location.origin);
    url.searchParams.set("to", params.get("to"));
    link.setAttribute("href", url.pathname + url.search);
  });
}

function initCountdown() {
  const countdownEl = document.getElementById("countdown");
  if (!countdownEl) return;
  const target = new Date(weddingData.event.weddingDate).getTime();
  const update = () => {
    const now = Date.now();
    const distance = target - now;
    if (distance <= 0) {
      countdownEl.innerHTML = "<p class='text-center text-sm font-semibold text-indigo-700'>Hari bahagia telah tiba 🎉</p>";
      return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);
    setText("days", String(days).padStart(2, "0"));
    setText("hours", String(hours).padStart(2, "0"));
    setText("minutes", String(minutes).padStart(2, "0"));
    setText("seconds", String(seconds).padStart(2, "0"));
  };
  update();
  setInterval(update, 1000);
}

// Music controls with gentle fade
let fadeInterval = null;
const MAX_VOLUME = 0.5;
function fadeIn(audio) {
  clearInterval(fadeInterval);
  audio.volume = 0;
  audio.play().then(() => {
    fadeInterval = setInterval(() => {
      audio.volume = Math.min(audio.volume + 0.05, MAX_VOLUME);
      if (audio.volume >= MAX_VOLUME) clearInterval(fadeInterval);
    }, 80);
  }).catch(() => {});
}
function fadeOut(audio) {
  clearInterval(fadeInterval);
  fadeInterval = setInterval(() => {
    audio.volume = Math.max(audio.volume - 0.05, 0);
    if (audio.volume <= 0) {
      audio.pause();
      clearInterval(fadeInterval);
    }
  }, 80);
}
function initMusic() {
  const music = document.getElementById("bg-music");
  const play = document.getElementById("icon-play");
  const pause = document.getElementById("icon-pause");
  const toggleBtn = document.getElementById("music-toggle");
  if (!music || !toggleBtn) return;
  music.volume = MAX_VOLUME;
  const setState = (playing) => {
    play?.classList.toggle("hidden", playing);
    pause?.classList.toggle("hidden", !playing);
    localStorage.setItem("musicPlaying", playing ? "true" : "false");
  };
  toggleBtn.addEventListener("click", () => {
    if (music.paused) {
      fadeIn(music);
      setState(true);
    } else {
      fadeOut(music);
      setState(false);
    }
  });
  document.body.addEventListener("click", () => {
    if (localStorage.getItem("musicPlaying") === "true" && music.paused) {
      fadeIn(music);
      setState(true);
    }
  }, { once: true });
}

function initMobileMenu() {
  const toggle = document.getElementById("mobile-toggle");
  const menu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");
  
  if (!toggle || !menu) return;
  
  toggle.addEventListener("click", () => {
    menu.classList.toggle("hidden");
    if (menuIcon && closeIcon) {
      menuIcon.classList.toggle("hidden");
      closeIcon.classList.toggle("hidden");
    }
  });
  
  document.querySelectorAll("#mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
      if (menuIcon && closeIcon) {
        menuIcon.classList.remove("hidden");
        closeIcon.classList.add("hidden");
      }
    });
  });
}

function copyToClipboard(text) {
  if (!text) return;
  navigator.clipboard?.writeText(text).then(() => {
    alert("Nomor rekening disalin: " + text);
  }).catch(() => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    alert("Nomor rekening disalin: " + text);
  });
}

function bindCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      copyToClipboard(btn.dataset.copy);
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  applyWeddingData();
  renderGuestName();
  syncQueryOnLinks();
  initCountdown();
  initMusic();
  initMobileMenu();
  bindCopyButtons();
});
