/* =========================================================
   Roast & Co | Script
   - Menu data (edit prices and items here)
   - English / Arabic switch with RTL layout
   - Mobile navigation toggle
   - Navbar shadow on scroll
   ========================================================= */

/* ---------- MENU DATA: edit items and prices here ---------- */
const MENU = [
  {
    id: "signature",
    title: { en: "Signature Drinks", ar: "المشروبات المميزة" },
    items: [
      {
        name: { en: "Roast & Co Latte", ar: "لاتيه روست آند كو" },
        desc: { en: "Double shot, brown sugar syrup, velvet milk.", ar: "شوتين إسبريسو، شراب السكر البني، حليب مخملي." },
        price: 85
      },
      {
        name: { en: "Smoked Date Cortado", ar: "كورتادو التمر المدخّن" },
        desc: { en: "Espresso balanced with cardamom milk and smoked date.", ar: "إسبريسو متوازن مع حليب الهيل وتمر مدخّن." },
        price: 75
      },
      {
        name: { en: "Saffron Cold Brew", ar: "كولد برو بالزعفران" },
        desc: { en: "Slow-steeped for 18 hours, finished with saffron and orange peel.", ar: "منقوع لمدة 18 ساعة، يُختم بالزعفران وقشر البرتقال." },
        price: 95
      }
    ]
  },
  {
    id: "hot-iced",
    title: { en: "Hot & Iced", ar: "ساخن ومثلج" },
    items: [
      {
        name: { en: "Espresso", ar: "إسبريسو" },
        desc: { en: "Single or double, from our house blend.", ar: "شوت واحد أو اثنان من مزيج المحل." },
        price: 45
      },
      {
        name: { en: "Pour-over of the Day", ar: "تقطير اليوم" },
        desc: { en: "Single-origin, brewed by hand. Ask us what's open.", ar: "صنف واحد، يُقطَّر يدويًا. اسألنا عن الصنف المتاح." },
        price: 80
      },
      {
        name: { en: "Iced Americano", ar: "أمريكانو مثلج" },
        desc: { en: "Crisp, clean and refreshing over ice.", ar: "منعش ونظيف فوق الثلج." },
        price: 60
      },
      {
        name: { en: "Iced Spanish Latte", ar: "سبانش لاتيه مثلج" },
        desc: { en: "Sweetened condensed milk, espresso and ice.", ar: "حليب مكثف محلّى مع إسبريسو وثلج." },
        price: 90
      }
    ]
  },
  {
    id: "desserts",
    title: { en: "Desserts", ar: "الحلويات" },
    items: [
      {
        name: { en: "Basque Cheesecake", ar: "تشيز كيك باسكي" },
        desc: { en: "Burnt top, creamy center, baked this morning.", ar: "قمة محروقة قليلًا وقلب كريمي، خُبز هذا الصباح." },
        price: 110
      },
      {
        name: { en: "Pistachio Croissant", ar: "كرواسان الفستق" },
        desc: { en: "Laminated butter pastry with pistachio cream.", ar: "عجينة زبدة متعددة الطبقات مع كريمة الفستق." },
        price: 75
      },
      {
        name: { en: "Dark Chocolate Brownie", ar: "براوني الشوكولاتة الداكنة" },
        desc: { en: "Fudgy center, sea salt finish.", ar: "قلب لزج، ولمسة من ملح البحر." },
        price: 65
      }
    ]
  }
];

/* ---------- LANGUAGE ---------- */
const STORAGE_KEY = "roastco-lang";
let currentLang = "en";

function applyLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";
  const html = document.documentElement;
  html.lang = currentLang;
  html.dir = currentLang === "ar" ? "rtl" : "ltr";

  // Swap every element that has data-en / data-ar attributes
  document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
    el.textContent = el.dataset[currentLang];
  });

  // Toggle button shows the language you will switch TO
  const toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.textContent = currentLang === "ar" ? "English" : "عربي";

  renderMenu();

  try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* storage unavailable: ignore */ }
}

function initLanguage() {
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  applyLanguage(saved || "en");

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ar" : "en");
  });
}

/* ---------- MENU RENDERING ---------- */
function formatPrice(value) {
  // Prices are plain numbers; add your currency symbol or code here if needed
  const formatted = new Intl.NumberFormat(currentLang === "ar" ? "ar-EG" : "en-US").format(value);
  return formatted;
}

function renderMenu() {
  const root = document.getElementById("menu-root");
  if (!root) return;

  root.innerHTML = MENU.map((group) => `
    <div class="menu-group" id="menu-${group.id}">
      <h3>${group.title[currentLang]}</h3>
      <div class="menu-grid">
        ${group.items.map((item) => `
          <article class="menu-item">
            <div class="menu-item-head">
              <h4>${item.name[currentLang]}</h4>
              <span class="price">${formatPrice(item.price)}</span>
            </div>
            <p>${item.desc[currentLang]}</p>
          </article>
        `).join("")}
      </div>
    </div>
  `).join("");
}

/* ---------- MOBILE NAV ---------- */
function initMobileNav() {
  const nav = document.getElementById("top");
  const toggle = document.getElementById("menu-toggle");
  const links = document.querySelectorAll("#nav-links a");
  if (!nav || !toggle) return;

  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  // Close with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* ---------- NAVBAR SHADOW ON SCROLL ---------- */
function initNavShadow() {
  const nav = document.getElementById("top");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initLanguage();
  initMobileNav();
  initNavShadow();
});
