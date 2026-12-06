/* ==========================================================================
   Cake Planet — Interactive Business Card & Mobile-First Concierge
   ========================================================================== */

(function () {
  "use strict";

  const WA_NUMBER = "918879029411";
  const PHONE_DISPLAY = "+91 88790 29411";

  // ---------- Toast ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  // ---------- Year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- Mobile Nav ----------
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  const closeNav = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => link.addEventListener("click", closeNav));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  // ---------- Navbar Scroll Shadow ----------
  const navbar = document.getElementById("navbar");
  const updateNavbar = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 14);
  };
  window.addEventListener("scroll", updateNavbar, { passive: true });
  updateNavbar();

  // ---------- Interactive 3D Business Card ----------
  const cardScene = document.getElementById("biz-card-scene");
  const bizCard = document.getElementById("biz-card");
  const flipBtn = document.getElementById("flip-card-btn");

  const toggleFlip = () => {
    if (!bizCard) return;
    const flipped = bizCard.classList.toggle("is-flipped");
    bizCard.setAttribute("aria-pressed", String(flipped));
  };

  if (bizCard && cardScene) {
    bizCard.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", (e) => e.stopPropagation());
    });

    bizCard.addEventListener("click", toggleFlip);
    bizCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });

    if (flipBtn) {
      flipBtn.addEventListener("click", toggleFlip);
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      cardScene.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const rect = cardScene.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const tiltY = (x - 0.5) * 16;
        const tiltX = (0.5 - y) * 12;

        bizCard.classList.add("is-tilting");
        cardScene.style.setProperty("--rx", `${tiltX.toFixed(2)}deg`);
        cardScene.style.setProperty("--ry", `${tiltY.toFixed(2)}deg`);
        cardScene.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        cardScene.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      });

      cardScene.addEventListener("pointerleave", () => {
        bizCard.classList.remove("is-tilting");
        cardScene.style.setProperty("--rx", "0deg");
        cardScene.style.setProperty("--ry", "0deg");
        cardScene.style.setProperty("--gx", "50%");
        cardScene.style.setProperty("--gy", "50%");
      });
    }
  }

  // ---------- Save Contact (.vcf) ----------
  const downloadVCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Sawant;Sheetal;;;",
      "FN:Sheetal Sawant — Cake Planet",
      "ORG:Cake Planet",
      "TITLE:Home Baker (100% Pure Veg Guarantee)",
      "TEL;TYPE=CELL,VOICE:+918879029411",
      "ADR;TYPE=WORK:;;Dahisar (E);Mumbai;Maharashtra;400068;India",
      "URL:https://wa.me/918879029411",
      "NOTE:Specialized in Homemade Bakes | 100% Pure Veg Guarantee | Bulk Orders Accepted | Cakes, Fondant Theme Cakes, Tea Time Cakes, Cup Cakes, Jar Cakes & Brownies",
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Sheetal_Sawant_Cake_Planet.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Contact card saved (.vcf)");
  };

  document.querySelectorAll(".js-save-vcard").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeNav();
      downloadVCard();
    });
  });

  // ---------- Copy Phone ----------
  document.querySelectorAll(".js-copy-phone").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const phone = btn.getAttribute("data-phone") || "8879029411";
      try {
        await navigator.clipboard.writeText(phone);
        showToast(`Copied ${PHONE_DISPLAY}`);
      } catch {
        showToast(`Call or WhatsApp: ${PHONE_DISPLAY}`);
      }
    });
  });

  // ---------- Share Card ----------
  document.querySelectorAll(".js-share-card").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const shareData = {
        title: "Cake Planet by Sheetal Sawant",
        text: "100% Pure Veg Homemade Bakes in Dahisar (E), Mumbai — Cakes, Fondant Theme Cakes, Cup Cakes, Jar Cakes & Brownies.",
        url: window.location.href,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          // User cancelled; fall back silently or copy
        }
      }
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Business card link copied!");
      } catch {
        showToast("WhatsApp: +91 88790 29411");
      }
    });
  });

  // ---------- Menu Category Filters ----------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      menuCards.forEach((card) => {
        const matches = filter === "all" || card.getAttribute("data-category") === filter;
        if (matches) {
          card.style.display = "";
          requestAnimationFrame(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          });
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(8px)";
          card.style.display = "none";
        }
      });
    });
  });

  // ---------- Quick Order Concierge ----------
  const ORDER_CATALOG = {
    "Cakes": [
      { label: "500 g Celebration Cake", price: "Custom Quote" },
      { label: "1 kg Celebration Cake", price: "Custom Quote" },
      { label: "1.5 kg+ Custom Cake", price: "Custom Quote" },
    ],
    "Fondant Theme Cake": [
      { label: "1 kg (Serves 8–10)", price: "From ₹1,299" },
      { label: "1.5 kg (Serves 12–16)", price: "From ₹1,949" },
      { label: "2 kg+ Tiered Cake", price: "Custom Quote" },
    ],
    "Tea Time Cake": [
      { label: "500 g Loaf", price: "₹499" },
      { label: "1 kg Family Loaf", price: "₹949" },
      { label: "2 × 500 g Gift Pair", price: "₹998" },
    ],
    "Cup Cakes": [
      { label: "Box of 6 Cup Cakes", price: "₹240" },
      { label: "Box of 12 Cup Cakes", price: "₹480" },
      { label: "Party Pack (24+)", price: "₹40 each (Bulk)" },
    ],
    "Jar Cakes": [
      { label: "2 Jar Cakes", price: "₹300" },
      { label: "6 Jar Cakes (Gift Box)", price: "₹900" },
      { label: "12+ Jar Cakes (Bulk)", price: "₹150 / jar" },
    ],
    "Brownies": [
      { label: "Box of 4 Brownies", price: "₹240" },
      { label: "Box of 8 Brownies", price: "₹480" },
      { label: "Party Box (16 Brownies)", price: "₹960" },
    ],
    "Bulk Party Box": [
      { label: "15–25 Return Gift Boxes", price: "Custom Bulk Quote" },
      { label: "25–50+ Event / Corporate", price: "Custom Bulk Quote" },
    ],
  };

  const itemSelect = document.getElementById("order-item");
  const sizeSelect = document.getElementById("order-size");
  const occasionSelect = document.getElementById("order-occasion");
  const dateInput = document.getElementById("order-date");
  const noteInput = document.getElementById("order-note");

  const slipItem = document.getElementById("slip-item");
  const slipSize = document.getElementById("slip-size");
  const slipOccasion = document.getElementById("slip-occasion");
  const slipDate = document.getElementById("slip-date");
  const slipNote = document.getElementById("slip-note");
  const slipPrice = document.getElementById("slip-price");
  const slipWaBtn = document.getElementById("slip-wa-btn");

  const populateSizes = (itemName) => {
    if (!sizeSelect) return;
    const options = ORDER_CATALOG[itemName] || ORDER_CATALOG["Cakes"];
    sizeSelect.innerHTML = "";
    options.forEach((opt) => {
      const el = document.createElement("option");
      el.value = opt.label;
      el.textContent = `${opt.label} — ${opt.price}`;
      el.dataset.price = opt.price;
      sizeSelect.appendChild(el);
    });
  };

  const updateOrderSlip = () => {
    if (!itemSelect || !sizeSelect || !slipWaBtn) return;

    const item = itemSelect.value;
    const selectedOpt = sizeSelect.options[sizeSelect.selectedIndex];
    const size = selectedOpt ? selectedOpt.value : "";
    const price = selectedOpt ? selectedOpt.dataset.price : "";
    const occasion = occasionSelect ? occasionSelect.value : "Birthdays";
    const rawDate = dateInput ? dateInput.value : "";
    const note = noteInput && noteInput.value.trim() ? noteInput.value.trim() : "Custom flavor & design";

    let formattedDate = "Flexible";
    if (rawDate) {
      const parsed = new Date(`${rawDate}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) {
        formattedDate = parsed.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      }
    }

    if (slipItem) slipItem.textContent = item;
    if (slipSize) slipSize.textContent = size;
    if (slipOccasion) slipOccasion.textContent = occasion;
    if (slipDate) slipDate.textContent = formattedDate;
    if (slipNote) slipNote.textContent = note;
    if (slipPrice) slipPrice.textContent = price;

    const waMessage = [
      "Hi Sheetal! I'd like to inquire about an order from Cake Planet (100% Pure Veg):",
      `• Bake: ${item}`,
      `• Size / Qty: ${size}`,
      `• Occasion: ${occasion}`,
      `• Needed By: ${formattedDate}`,
      `• Notes / Flavor: ${note}`,
    ].join("\n");

    slipWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;
  };

  if (itemSelect) {
    if (dateInput) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }

    populateSizes(itemSelect.value);
    updateOrderSlip();

    itemSelect.addEventListener("change", () => {
      populateSizes(itemSelect.value);
      updateOrderSlip();
    });

    [sizeSelect, occasionSelect, dateInput, noteInput].forEach((el) => {
      if (el) el.addEventListener("input", updateOrderSlip);
      if (el) el.addEventListener("change", updateOrderSlip);
    });
  }

  // Menu item "Order This ->"
  document.querySelectorAll(".js-pick-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const itemName = btn.getAttribute("data-item");
      const orderSection = document.getElementById("order");
      if (itemSelect && itemName) {
        itemSelect.value = itemName;
        populateSizes(itemName);
        updateOrderSlip();
      }
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: "smooth" });
      }
      showToast(`Selected ${itemName}`);
    });
  });

  // Occasion chip click -> pre-selects occasion & jumps to #order
  document.querySelectorAll(".js-pick-occasion").forEach((btn) => {
    btn.addEventListener("click", () => {
      const occ = btn.getAttribute("data-occasion");
      const orderSection = document.getElementById("order");
      if (occasionSelect && occ) {
        occasionSelect.value = occ;
        updateOrderSlip();
      }
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: "smooth" });
      }
      showToast(`Occasion: ${occ}`);
    });
  });

  // ---------- Scroll Reveal ----------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }
})();
