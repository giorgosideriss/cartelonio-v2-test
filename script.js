let cartelonioCo2Override = false;
let cartelonioCo2Edition = null;
let cartelonioEuroOverride = false;
// Referral links are remembered for 30 days; crediting happens only in SQL.
const CARTELONIO_REFERRAL_STORAGE = 'cartelonio:pending-referral:v1';
(function captureReferralLink(){
  try {
    const url = new URL(location.href);
    const code = url.searchParams.get('ref');
    if (code && /^[a-f0-9]{32}$/.test(code)) {
      localStorage.setItem(CARTELONIO_REFERRAL_STORAGE, JSON.stringify({code,expiresAt:Date.now()+30*86400000}));
      url.searchParams.delete('ref');
      history.replaceState(history.state, '', url.pathname+url.search+url.hash);
    }
  } catch (_) { /* The page remains usable if local storage is unavailable. */ }
})();
/* === ΡΥΘΜΙΣΗ ΠΗΓΩΝ ΔΕΔΟΜΕΝΩΝ === */
/* === ΡΥΘΜΙΣΗ ΠΗΓΩΝ ΔΕΔΟΜΕΝΩΝ (AUTO-GENERATED 2015–2025) === */

// 1) Λίστα μαρκών (όπως ακριβώς θέλεις να εμφανίζονται στο UI)
const BRANDS = [
  "Abarth",
  "Alfa Romeo",
  "Alpine",
  "Aston Martin",
  "Audi",
  "Bentley",
  "BMW",
  "BYD",
  "Citroen",
  "Cupra",
  "Dacia",
  "DS",
  "Ferrari",
  "Fiat",
  "Ford",
  "Honda",
  "Hyundai",
  "INEOS",
  "Infiniti",
  "Jaguar",
  "Jeep",
  "Kia",
  "Lamborghini",
  "Land Rover",
  "Lexus",
  "Lotus",
  "Maserati",
  "Mazda",
  "McLaren",
  "Mercedes-Benz",
  "MG",
  "MINI",
  "Mitsubishi",
  "Morgan",
  "Nissan",
  "Opel",
  "Peugeot",
  "Polestar",
  "Porsche",
  "Renault",
  "Rolls-Royce",
  "Seat",
  "Skoda",
  "Smart",
  "Subaru",
  "Suzuki",
  "Tesla",
  "Toyota",
  "Volkswagen",
  "Volvo"
];

// 2) Έτη 2015–2025
const YEARS = Array.from({ length: 11 }, (_, i) => 2015 + i);

// 3) Μετατροπή μάρκας -> folder name (π.χ. "Alfa Romeo" -> "alfa-romeo")
function slugifyBrand(name) {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")                    // σπάει τόνους
    .replace(/[\u0300-\u036f]/g, "")     // αφαιρεί τόνους
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")         // spaces/σύμβολα -> "-"
    .replace(/^-+|-+$/g, "");            // trim "-” στα άκρα
}

// Sanitized catalogue API. Prices never enter the browser.
let DATA_SOURCES = {};
const CARTELONIO_API_BASE = "https://szgsqorrcktrcfmfmqaa.supabase.co/functions/v1";
const catalogReady = fetch(`${CARTELONIO_API_BASE}/catalog`, {cache:"no-store"}).then(r=>{if(!r.ok)throw Error("catalog_unavailable");return r.json()}).then(m=>{DATA_SOURCES=Object.fromEntries(Object.entries(m.brands||{}).map(([slug,x])=>[x.name,Object.fromEntries(x.years.map(y=>[String(y),{slug,year:String(y)}]))]))});

/* Λογότυπα LIGHT theme — άλλαξε τα URLs μόνο σε αυτή τη λίστα. */
const BRAND_LOGOS_LIGHT = {
  "Abarth": "https://logos-world.net/wp-content/uploads/2021/08/Abarth-Logo-2007-present.png",
  "Alfa Romeo": "https://logos-world.net/wp-content/uploads/2021/09/Alfa-Romeo-Logo-500x281.png",
  "Alpine": "https://logos-world.net/wp-content/uploads/2021/08/Alpine-Logo-700x394.png",
  "Aston Martin": "https://iconlogovector.com/uploads/images/2025/01/lg-6796d9cf7fba0-Aston-Martin.webp",
  "Audi": "https://cdn.freebiesupply.com/logos/large/2x/audi-14-logo-png-transparent.png",
  "BMW": "https://logos-world.net/wp-content/uploads/2020/04/BMW-Logo-1997-2020.png",
  "BYD": "https://1000logos.net/wp-content/uploads/2020/07/BYD-Logo.png",
  "Bentley": "https://1000logos.net/wp-content/uploads/2025/09/Bentley-Logo.png",
  "Chery": "https://logos-world.net/wp-content/uploads/2021/09/Chery-Logo-500x281.png",
  "Citroen": "https://images.seeklogo.com/logo-png/45/2/citroen-new-2022-logo-png_seeklogo-452308.png",
  "Cupra": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Cupra_symbol.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
  "DS": "https://upload.wikimedia.org/wikipedia/commons/9/99/DS_Automobiles_2009_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
  "Dacia": "https://logos-world.net/wp-content/uploads/2021/06/Dacia-Logo.png",
  "Ferrari": "https://logoeps.com/wp-content/uploads/2026/07/Scuderia-Ferrari-logoeps.com_.png",
  "Fiat": "https://crystalpng.com/wp-content/uploads/2025/07/Fiat-Logo.png",
  "Ford": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Ford-Motor-Company-Logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
  "Geely": "https://logos-world.net/wp-content/uploads/2021/08/Geely-Logo.png",
  "Genesis": "https://logos-world.net/wp-content/uploads/2020/05/Genesis-Logo.png",
  "Honda": "https://logos-world.net/wp-content/uploads/2021/03/Honda-Logo-700x394.png",
  "Hyundai": "https://car-brand-names.com/wp-content/uploads/2016/01/Hyundai-Logo.png",
  "INEOS": "https://www.yunsanmotorsgroup.com/wp-content/uploads/2022/11/INEOS-Grenadier-Stacked-Logo-POS.png",
  "Infiniti": "https://logos-world.net/wp-content/uploads/2021/09/Infiniti-Logo.png",
  "Jaecoo": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Jaecoo_wordmark.svg",
  "Jaguar": "https://cdn.freebiesupply.com/logos/large/2x/jaguar-1-logo-png-transparent.png",
  "Jeep": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Jeep_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
  "Kia": "https://logos-world.net/wp-content/uploads/2021/03/Kia-Logo.png",
  "Lamborghini": "https://api.freelogodesign.org/assets/blog/img/lamborghini-logo-1998%20(1).png",
  "Land Rover": "https://logos-world.net/wp-content/uploads/2021/10/Land-Rover-Logo-500x281.png",
  "Lexus": "https://1000logos.net/wp-content/uploads/2020/02/Lexus-Logo-1989.png",
  "Lotus": "https://cdn.freebiesupply.com/logos/thumbs/2x/lotus-1-logo.png",
  "MG": "https://cdn.freebiesupply.com/logos/large/2x/mg-logo-black-and-white.png",
  "MINI": "https://upload.wikimedia.org/wikipedia/commons/e/e9/MINI_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
  "Maserati": "https://logos-world.net/wp-content/uploads/2021/04/Maserati-Logo.png",
  "Mazda": "https://logos-world.net/wp-content/uploads/2020/05/Mazda-Logo.png",
  "McLaren": "https://listcarbrands.com/wp-content/uploads/2016/12/McLaren-Logo-1998.png",
  "Mercedes-Benz": "https://logos-world.net/wp-content/uploads/2020/05/Mercedes-Benz-Logo-700x394.png",
  "Mitsubishi": "https://logos-world.net/wp-content/uploads/2021/09/Mitsubishi-Logo-700x394.png",
  "Morgan": "https://1000logos.net/wp-content/uploads/2020/10/Morgan-Emblem.png",
  "Nissan": "https://images.seeklogo.com/logo-png/38/2/nissan-2020-logo-png_seeklogo-383848.png",
  "Opel": "https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/logos/opel-kpsuo5urlpamxvmonsc99h.png/opel-0kjzhj8h7j4dt6iwbpt72b.png?_a=DATAiZAAZAA0",
  "Peugeot": "https://logos-world.net/wp-content/uploads/2021/10/Peugeot-Logo.png",
  "Polestar": "https://images.seeklogo.com/logo-png/41/2/polestar-logo-png_seeklogo-410668.png",
  "Porsche": "https://logos-world.net/wp-content/uploads/2023/06/Porsche-New-Logo-500x281.png",
  "Renault": "https://1000logos.net/wp-content/uploads/2021/03/Renault-logo.png",
  "Rolls-Royce": "https://logos-world.net/wp-content/uploads/2021/04/Rolls-Royce-Logo-700x394.png",
  "Seat": "https://www.freelogovectors.net/wp-content/uploads/2023/05/seat_logo-freelogovectors.net_.png",
  "Skoda": "https://logos-world.net/wp-content/uploads/2022/09/Skoda-logo.png",
  "Smart": "https://logos-world.net/wp-content/uploads/2021/04/Smart-Symbol.png",
  "Subaru": "https://freepngimg.com/thumb/car_logo/7-subaru-car-logo-png-brand-image.png",
  "Suzuki": "https://logo-teka.com/wp-content/uploads/2025/07/suzuki-sign-logo.png",
  "Tesla": "https://logos-world.net/wp-content/uploads/2020/10/Tesla-Logo.png",
  "Toyota": "https://logolook.net/wp-content/uploads/2021/07/Toyota-Logo.png",
  "Volkswagen": "https://www.pngall.com/wp-content/uploads/15/Volkswagen-VW-Logo-PNG-Image-HD.png",
  "Volvo": "https://logodownload.org/wp-content/uploads/2017/10/volvo-logo-0.png",
};

/* Λογότυπα DARK theme — ανεξάρτητη λίστα με τα ίδια αρχικά URLs. */
const BRAND_LOGOS_DARK = {
  "Abarth": "https://logos-world.net/wp-content/uploads/2021/08/Abarth-Logo-2007-present.png",
  "Alfa Romeo": "https://logos-world.net/wp-content/uploads/2021/09/Alfa-Romeo-Logo-500x281.png",
  "Alpine": "https://logos-world.net/wp-content/uploads/2021/08/Alpine-Logo-700x394.png",
  "Aston Martin": "https://logos-world.net/wp-content/uploads/2021/03/Aston-Martin-Logo-2003-2021.png",
  "Audi": "https://cdn.simpleicons.org/audi/B8BCB9",
  "BMW": "https://logos-world.net/wp-content/uploads/2020/04/BMW-Logo-1997-2020.png",
  "BYD": "https://1000logos.net/wp-content/uploads/2020/07/BYD-Logo.png",
  "Bentley": "https://1000logos.net/wp-content/uploads/2025/09/Emblem-Bentley.png",
  "Chery": "https://logos-world.net/wp-content/uploads/2021/09/Chery-Logo-500x281.png",
  "Citroen": "https://images.seeklogo.com/logo-png/18/2/citroen-logo-png_seeklogo-189481.png",
  "Cupra": "https://upload.wikimedia.org/wikipedia/commons/0/09/Cupra_White.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
  "DS": "https://logos-world.net/wp-content/uploads/2021/08/DS-Automobiles-Logo-700x394.png",
  "Dacia": "https://logos-world.net/wp-content/uploads/2021/06/Dacia-Logo.png",
  "Ferrari": "https://logoeps.com/wp-content/uploads/2026/07/Scuderia-Ferrari-logoeps.com_.png",
  "Fiat": "https://listcarbrands.com/wp-content/uploads/2016/02/Fiat-Logo-2003.png",
  "Ford": "https://logos-world.net/wp-content/uploads/2021/03/Ford-Logo-1965-present.png",
  "Geely": "https://logos-world.net/wp-content/uploads/2021/08/Geely-Logo.png",
  "Genesis": "https://logos-world.net/wp-content/uploads/2020/05/Genesis-Logo.png",
  "Honda": "https://logos-world.net/wp-content/uploads/2021/03/Honda-Logo-700x394.png",
  "Hyundai": "https://logos-world.net/wp-content/uploads/2021/03/Hyundai-Logo-700x394.png",
  "INEOS": "https://stmaaprodfwsite.blob.core.windows.net/assets/sites/9/2020/06/ineos-grenadier-logo.png.png",
  "Infiniti": "https://freepngimg.com/thumb/car_logo/18-infiniti-car-logo-png-brand-image.png",
  "Jaecoo": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Jaecoo_wordmark.svg",
  "Jaguar": "https://loodibee.com/wp-content/uploads/Jaguar-logo.png",
  "Jeep": "https://logos-world.net/wp-content/uploads/2021/09/Jeep-Logo-700x394.png",
  "Kia": "https://logos-world.net/wp-content/uploads/2021/03/Kia-Logo.png",
  "Lamborghini": "https://api.freelogodesign.org/assets/blog/img/lamborghini-logo-1998%20(1).png",
  "Land Rover": "https://logos-world.net/wp-content/uploads/2021/10/Land-Rover-Logo-500x281.png",
  "Lexus": "https://pngimg.com/uploads/lexus/lexus_PNG22.png",
  "Lotus": "https://cdn.freebiesupply.com/logos/thumbs/2x/lotus-1-logo.png",
  "MG": "https://logos-world.net/wp-content/uploads/2021/09/MG-Logo-700x394.png",
  "MINI": "https://cdn.simpleicons.org/mini/B8BCB9",
  "Maserati": "https://pngimg.com/uploads/maserati/maserati_PNG85.png",
  "Mazda": "https://logos-world.net/wp-content/uploads/2020/05/Mazda-Logo-700x394.png",
  "McLaren": "https://freepngimg.com/thumb/categories/331.webp",
  "Mercedes-Benz": "https://logos-world.net/wp-content/uploads/2020/05/Mercedes-Benz-Logo-700x394.png",
  "Mitsubishi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mitsubishi_logo.svg/1280px-Mitsubishi_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
  "Morgan": "https://1000logos.net/wp-content/uploads/2020/10/Morgan-Emblem.png",
  "Nissan": "https://cdn.simpleicons.org/nissan/B8BCB9",
  "Opel": "https://cdn.simpleicons.org/opel/B8BCB9",
  "Peugeot": "https://logos-world.net/wp-content/uploads/2021/10/Peugeot-Logo.png",
  "Polestar": "https://logos-world.net/wp-content/uploads/2022/12/Polestar-Logo-500x281.png",
  "Porsche": "https://logos-world.net/wp-content/uploads/2023/06/Porsche-New-Logo-500x281.png",
  "Renault": "https://logos-world.net/wp-content/uploads/2021/04/Renault-Symbol-700x394.png",
  "Rolls-Royce": "https://freepngimg.com/thumb/rolls_royce/55676-rolls-royce-logo.png",
  "Seat": "https://logos-world.net/wp-content/uploads/2021/03/SEAT-Logo.png",
  "Skoda": "https://images.seeklogo.com/logo-png/53/2/skoda-logo-png_seeklogo-537287.png",
  "Smart": "https://logos-world.net/wp-content/uploads/2021/04/Smart-Symbol.png",
  "Subaru": "https://freepngimg.com/thumb/car_logo/7-subaru-car-logo-png-brand-image.png",
  "Suzuki": "https://logos-world.net/wp-content/uploads/2021/10/Suzuki-Logo-700x394.png",
  "Tesla": "https://logos-world.net/wp-content/uploads/2020/10/Tesla-Logo.png",
  "Toyota": "https://1000logos.net/wp-content/uploads/2018/02/Toyota-logo.png",
  "Volkswagen": "https://www.freepnglogos.com/uploads/vw-png-logo/volkswagen-logo-hd-png-5.png",
  "Volvo": "https://logos-world.net/wp-content/uploads/2021/05/Volvo-Logo-1959.png",
};

function getBrandLogo(brand) {
  const logos = document.documentElement.dataset.appearance === 'dark'
    ? BRAND_LOGOS_DARK : BRAND_LOGOS_LIGHT;
  return logos[brand] || '';
}

// Σήμανση των logos ώστε να ενημερώνονται και όσα είναι ήδη στην οθόνη.
function setBrandLogoElement(element, brand) {
  if (!element) return;
  element.dataset.brandLogo = brand || '';
  const source = getBrandLogo(brand);
  if (element.tagName === 'IMG') {
    if (source) element.src = cartelonioPublicAssetUrl(source);
    else element.removeAttribute('src');
    element.style.display = source ? '' : 'none';
  } else {
    element.style.backgroundImage = source
      ? `url(${JSON.stringify(cartelonioPublicAssetUrl(source))})` : 'none';
    element.classList.toggle('has-logo', Boolean(source));
  }
}
// Brand artwork is optional and some manufacturers use third-party hosts.
function updateBrandImageVisibility(event) {
  const image=event.target;
  if (image instanceof HTMLImageElement && image.hasAttribute("data-brand-logo")) {
    image.classList.toggle("brand-image-unavailable",event.type==="error");
  }
}
document.addEventListener("error",updateBrandImageVisibility,true);
document.addEventListener("load",updateBrandImageVisibility,true);

function refreshBrandLogos() {
  document.querySelectorAll('[data-brand-logo]').forEach(element => {
    setBrandLogoElement(element, element.dataset.brandLogo);
  });
}

/*  statistics: decorative brand logos; independent of calculation logic. */
(function initOnboardingBrandAmbient(){
  const ambient = document.getElementById('onboardingBrandAmbient');
  if (!ambient) return;
  const names = ['Abarth','Alfa Romeo','Audi','Bentley','BMW','Citroen','Dacia','Fiat','Ford','Honda','Hyundai','Jaguar','Jeep','Kia','Land Rover','Mercedes','MINI','Porsche','Toyota'];
  names.forEach((name,index) => {
    const source = getBrandLogo(name);
    if (!source) return;
    const logo = document.createElement('img');
    setBrandLogoElement(logo, name);
    logo.alt = '';
    logo.loading = 'lazy';
    logo.decoding = 'async';
    logo.style.setProperty('--brand-delay', `${-((index * 1.37) % 10).toFixed(2)}s`);
    ambient.appendChild(logo);
  });
})();



/* =========================================================
   (ΠΡΟΑΙΡΕΤΙΚΟ) BING IMAGE SEARCH API — AUTO IMAGE FETCHER
   ========================================================= */
const BING_API_KEY = "ΒΑΛΕ_ΤΟ_ΚΛΕΙΔΙ_ΣΟΥ_ΕΔΩ";
const BING_ENDPOINT = "https://api.bing.microsoft.com/v7.0/images/search";

/**
 * Online αναζήτηση εικόνας για το επιλεγμένο αυτοκίνητο
 * και ενημέρωση του <img id="carImage">
 */

function getSelectedVehicleIdentity() {
  const brand = document.getElementById("brandSelect")?.value || "";
  const year = document.getElementById("yearSelect")?.value || "";
  const model = document.getElementById("modelSelect")?.value || "";
  const verValue = document.getElementById("versionSelect")?.value || "";
  let editionName = "";

  const edIndex = parseInt(verValue, 10);
  if (currentDataset && model && !isNaN(edIndex)) {
    editionName = currentDataset.models?.[model]?.editions?.[edIndex]?.name || "";
  }
  return { brand, year, model, editionName };
}

// Fit long manufacturer names inside the existing identity rail without changing its layout.
function fitVehicleBrandName() {
  if (document.querySelector(".vehicle-preview-v3")) return;
  const name = document.getElementById("vehicleImageBrand");
  const rail = document.getElementById("vehicleImageIdentity");
  if (!name || !rail || !name.textContent.trim()) return;
  const mobile = window.matchMedia("(max-width: 820px)").matches && !rail.classList.contains("no-image");
  // Mobile identity is a horizontal flex row: reserve room for its other items.
  let available = name.clientWidth;
  if (mobile) {
    const style = getComputedStyle(rail);
    const gap = parseFloat(style.columnGap) || 0;
    const padding = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
    const others = Array.from(rail.children).filter(el => el !== name);
    available = rail.clientWidth - padding - gap * Math.max(0, rail.children.length - 1)
      - others.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0);
  }
  if (available <= 0) return;
  const baseSize = rail.classList.contains("no-image") ? (mobile ? 34 : 54) : (mobile ? 20 : 36);
  const minSize = mobile ? 10 : 12;
  name.style.setProperty("font-size", `${baseSize}px`, "important");
  const computed = getComputedStyle(name);
  const canvas = fitVehicleBrandName.canvas || (fitVehicleBrandName.canvas = document.createElement("canvas"));
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const fontFamily = computed.fontFamily;
  const weight = computed.fontWeight;
  const spacing = parseFloat(computed.letterSpacing) || 0;
  const characters = Array.from(name.textContent);
  let size = baseSize;
  while (size > minSize) {
    ctx.font = `${weight} ${size}px ${fontFamily}`;
    const width = ctx.measureText(name.textContent).width + spacing * (characters.length - 1) * size / baseSize;
    if (width <= available - 2) break;
    size -= 0.5;
  }
  name.style.setProperty("font-size", `${size}px`, "important");
}
window.addEventListener("resize", () => requestAnimationFrame(fitVehicleBrandName));

// Display-only cleanup for edition names.
// Removes the selected brand and model wherever they appear in the edition text.
// The original JSON / option value / history record is never modified.
function cleanEditionDisplayName(editionName, brandName = "", modelName = "") {
  let text = String(editionName || "").trim();
  if (!text) return "";

  const escapeRegExp = value => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const terms = [brandName, modelName]
    .map(value => String(value || "").trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  terms.forEach(term => {
    const escaped = escapeRegExp(term).replace(/\\[ -]/g, "[\\s-]+");
    const pattern = new RegExp(`(^|[\\s\\-–—:|/(),])${escaped}(?=$|[\\s\\-–—:|/(),])`, "gi");
    let previous;
    do {
      previous = text;
      text = text.replace(pattern, (match, prefix) => prefix || " ");
    } while (text !== previous && pattern.test(text));
  });

  const cleaned = text
    .replace(/\s+/g, " ")
    .replace(/^\s*[-–—:|/,]+\s*|\s*[-–—:|/,]+\s*$/g, "")
    .replace(/\s+([,;:)])/g, "$1")
    .replace(/([(])\s+/g, "$1")
    .trim();
  return cleaned || "Βασική έκδοση";
}

function updateVehicleImageIdentity(hasImage = null) {
  const overlay = document.getElementById("vehicleImageIdentity");
  if (!overlay) return;

  const { brand, year, model, editionName } = getSelectedVehicleIdentity();
  const complete = Boolean(brand && year && editionName);

  document.getElementById("vehicleImageBrand").textContent = brand;
  const brandLogo = document.getElementById("vehicleImageBrandLogo");
  if (brandLogo) {
    const logoUrl = getBrandLogo(brand) || "";
    setBrandLogoElement(brandLogo, brand);
    brandLogo.alt = brand ? `${brand} logo` : "";
    brandLogo.style.display = logoUrl ? "block" : "none";
    brandLogo.onerror = () => { brandLogo.style.display = "none"; };
  }
  const modelEl = document.getElementById("vehicleImageModel");
  const editionEl = document.getElementById("vehicleImageEdition");

  // Vehicle card: hide brand/model repetitions anywhere inside the edition label.
  const modelText = String(model || "").trim();
  const displayEdition = cleanEditionDisplayName(editionName, brand, modelText);

  document.getElementById("vehicleImageBrand").textContent = [brand, modelText].filter(Boolean).join(" ");
  if (modelEl) { modelEl.textContent = ""; modelEl.hidden = true; }
  if (editionEl) {
    editionEl.textContent = displayEdition;
    editionEl.classList.remove("has-model-separator");
  }
  document.getElementById("vehicleImageYear").textContent = year;

  overlay.classList.toggle("is-visible", complete);
  if (hasImage !== null) overlay.classList.toggle("no-image", !hasImage);
  requestAnimationFrame(fitVehicleBrandName);
}

function parseLocalizedNumber(value) {
  // Keep source JSON numbers as numbers. The input field, however, is
  // displayed with Greek thousands separators and must be parsed accordingly.
  if (typeof value === "number") return value;
  const raw = String(value ?? "").trim().replace(/[\s\u00a0\u202f€]/g, "");
  if (!raw) return NaN;
  if (!/^[+-]?[\d.,]+$/.test(raw)) return NaN;

  if (raw.includes(",")) {
    // 184.787,35 or 48600,35; also accept 48,600.35 if pasted.
    if (/^[+-]?\d{1,3}(?:,\d{3})+\.\d{1,2}$/.test(raw)) {
      return Number(raw.replace(/,/g, ""));
    }
    if (!/^[+-]?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?$/.test(raw)) return NaN;
    return Number(raw.replace(/\./g, "").replace(",", "."));
  }
  // A dot followed by exactly three digits is a Greek thousands separator:
  // 184.787 -> 184787; 1.234.567 -> 1234567.
  if (/^[+-]?\d{1,3}(?:\.\d{3})+$/.test(raw)) {
    return Number(raw.replace(/\./g, ""));
  }
  // Unformatted decimal input (e.g. 48600.35) remains supported.
  if (/^[+-]?\d+(?:\.\d+)?$/.test(raw)) return Number(raw);
  return NaN;
}

function formatGreekNumber(value, minDigits = 0, maxDigits = 2) {
  const n = parseLocalizedNumber(value);
  if (!Number.isFinite(n)) return "";
  return n.toLocaleString("el-GR", { minimumFractionDigits:minDigits, maximumFractionDigits:maxDigits });
}

function formatPriceField() {
  const input = document.getElementById("price");
  if (!input || !input.value.trim()) return;
  const n = parseLocalizedNumber(input.value);
  if (!Number.isFinite(n)) return;
  input.value = n.toLocaleString("el-GR", {
    style: "currency", currency: "EUR",
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });
}

// Avoid duplicating the large public image tree in the staging repository.
// Production keeps using its normal relative asset paths.
function cartelonioPublicAssetUrl(value) {
  const path = String(value || "").trim();
  if (!path || /^(?:https?:)?\/\//i.test(path) || /^(?:data:|blob:)/i.test(path)) return path;
  const isGithubStaging = location.hostname !== "cartelonio.gr";
  if (!isGithubStaging) return path;
  const normalized = path.replace(/^\.\//, "").replace(/^\//, "");
  return normalized.startsWith("images/")
    ? `https://cartelonio.gr/${normalized}`
    : path;
}

const cartelonioSiteLogo = document.querySelector(".site-logo");
if (cartelonioSiteLogo) cartelonioSiteLogo.src = cartelonioPublicAssetUrl(cartelonioSiteLogo.getAttribute("src"));

// Bring the completed result into view without obscuring it behind the sticky header.
function revealCalculatedVehicleResult() {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const resultCard = document.getElementById("resultCard");
    if (!resultCard) return;
    const headerHeight = document.querySelector(".v2-nav")?.getBoundingClientRect().height || 0;
    const top = Math.max(0, resultCard.getBoundingClientRect().top + window.scrollY - headerHeight - 16);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({top, behavior: reduceMotion ? "instant" : "smooth"});
  }));
}

function updateVehicleSummaryCo2() {
  const out = document.getElementById("vehicleSummaryCo2");
  const input = document.getElementById("co2");
  if (!out || !input) return;
  const raw = String(input.value || "").trim();
  const value = Number(raw.replace(",", "."));
  document.getElementById("vehiclePreviewCard")?.classList.toggle("has-preview-co2", Boolean(raw) && Number.isFinite(value));
  out.textContent = raw && Number.isFinite(value) ? `${value.toLocaleString("el-GR")} g/km` : "—";
}

let vehiclePreviewRevision = 0;
function setRegistrationTaxMiniResult(value) {
  updateVehicleSummaryCo2();
  const el = document.getElementById("registrationTaxMiniValue");
  if (!el) return;
  const valid = typeof value === "number" && Number.isFinite(value);
  const card = document.getElementById("registrationTaxMiniCard");
  const details = document.getElementById("registrationTaxDetailsBtn");
  const preview = document.getElementById("vehiclePreviewCard");
  const animateLayout = preview && window.matchMedia("(min-width: 821px)").matches
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    && preview.classList.contains("has-preview-result") !== valid;
  const metricRows = animateLayout ? [...preview.querySelectorAll(".vehicle-summary-row:not(.vehicle-summary-tax-row)")] : [];
  const oldPositions = metricRows.map(row => row.getBoundingClientRect().top);
  if (card) card.hidden = !valid;
  if (details) details.hidden = !valid;
  document.querySelector(".vehicle-preview-v3")?.classList.toggle("has-preview-result", valid);
  if (valid) {
    el.classList.remove("is-empty");
    el.innerHTML = `<strong>€${value.toLocaleString("el-GR",{minimumFractionDigits:2,maximumFractionDigits:2})}</strong>`;
  } else {
    el.classList.add("is-empty");
    el.innerHTML = `<span class="registration-tax-mini-placeholder">Προσθέστε τα στοιχεία και κάντε υπολογισμό</span>`;
  }
  metricRows.forEach((row, index) => {
    const delta = oldPositions[index] - row.getBoundingClientRect().top;
    if (Math.abs(delta) > 1 && typeof row.animate === "function") {
      row.getAnimations().forEach(animation => animation.cancel());
      row.animate([{ transform: `translateY(${delta}px)` }, { transform: "translateY(0)" }],
        { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" });
    }
  });
}

function catalogVehicleImagePath(brand, model, editionIndex) {
  const modelData = brand ? currentDataset?.models?.[model] : null;
  const edition = editionIndex !== "" ? modelData?.editions?.[Number(editionIndex)] : null;
  const image = String(edition?.image || modelData?.image || "").trim();
  if (!image) return "";
  return image.startsWith("/") || image.startsWith("./") || image.startsWith("../") || image.includes("/")
    ? image : `images/cars/${slugifyBrand(brand)}/${image}`;
}

async function updateCarImage() {
  const brand    = document.getElementById("brandSelect").value;
  const model    = document.getElementById("modelSelect").value;
  const year     = document.getElementById("yearSelect").value;
  const verValue = document.getElementById("versionSelect").value;
  const carImage = document.getElementById("carImage");

  if (!carImage) return;

  const edIndex = parseInt(verValue, 10);
  const modelObj = brand && model && currentDataset && currentDataset.models
    ? currentDataset.models[model]
    : null;
  const edition = modelObj && Array.isArray(modelObj.editions) && !isNaN(edIndex)
    ? modelObj.editions[edIndex]
    : null;

  const resolvedImage = catalogVehicleImagePath(brand, model, verValue);

  if (resolvedImage) {
    carImage.onload = () => {
      carImage.classList.remove("image-unavailable");
      updateVehicleImageIdentity(true);
    };
    carImage.onerror = () => {
      carImage.removeAttribute("src");
      carImage.classList.add("image-unavailable");
      updateVehicleImageIdentity(false);
    };
    carImage.src = cartelonioPublicAssetUrl(resolvedImage);
    carImage.alt = `${brand} ${model}${edition?.name ? " - " + edition.name : ""}`;
    updateVehicleImageIdentity(true);
    return;
  }

  if (brand && model && year && BING_API_KEY && BING_API_KEY !== "ΒΑΛΕ_ΤΟ_ΚΛΕΙΔΙ_ΣΟΥ_ΕΔΩ") {
    const query = `${brand} ${model} ${year} PNG`;
    try {
      const res = await fetch(`${BING_ENDPOINT}?q=${encodeURIComponent(query)}&count=1`, {
        headers: { "Ocp-Apim-Subscription-Key": BING_API_KEY }
      });
      if (!res.ok) throw new Error("Image API error");
      const data = await res.json();
      const imgUrl = data.value && data.value[0] ? data.value[0].contentUrl : null;
      if (imgUrl) {
        carImage.onload = () => {
          carImage.classList.remove("image-unavailable");
          updateVehicleImageIdentity(true);
        };
        carImage.onerror = () => {
          carImage.removeAttribute("src");
          carImage.classList.add("image-unavailable");
          updateVehicleImageIdentity(false);
        };
        carImage.src = imgUrl;
        carImage.alt = `${brand} ${model}`;
        updateVehicleImageIdentity(true);
        return;
      }
    } catch (err) {
      console.warn("Image search failed:", err);
    }
  }

  carImage.removeAttribute("src");
  carImage.classList.add("image-unavailable");
  updateVehicleImageIdentity(false);
}

// Τρέχον σετ δεδομένων
let currentDataset = null;

// Extras
let currentBasePrice = 0;        // ΛΤΠΦ χωρίς extras
let currentExtras    = [];       // λίστα extras της έκδοσης
let selectedExtras   = new Set();// indexes επιλεγμένων extras

/* Tax coefficients and calculation logic are server-side only. */
const categories={"Επιλέξτε Κατηγορία Αμαξώματος":null,"SUV":true,"Hatchback":true,"Sedan":true,"Cabrio":true,"Coupe/Roadster":true,"MPV":true};
/* ========== EXTRAS HELPERS ========== */

function getExtrasTotal() {
  return 0; // prices are deliberately unavailable to the browser
}

function recalcPriceWithExtras() {
  const priceInput = document.getElementById("price");
  const labelSpan  = document.querySelector(".extras-toggle-label");

  const extrasTotal = getExtrasTotal();
  const finalPrice  = currentBasePrice + extrasTotal;

  if (!isNaN(finalPrice)) {
    priceInput.value = formatGreekNumber(finalPrice, 0, 2); formatPriceField();
  }

  if (!labelSpan) {
    updateCarSummary();
    return;
  }

  const count = selectedExtras.size;
  if (currentExtras.length === 0) {
    labelSpan.textContent = "Δεν υπάρχουν extras";
  } else if (count === 0) {
    labelSpan.textContent = "Χωρίς επιπλέον extras";
  } else {
    labelSpan.textContent = `${count} επιλεγμένα extras`;
  }

  updateCarSummary();
}

function handleExtraCheckboxChange(e) {
  const idx = Number(e.target.value);
  if (e.target.checked) {
    selectedExtras.add(idx);
  } else {
    selectedExtras.delete(idx);
  }
  const priceInput=document.getElementById("price");priceInput.value="";priceInput.placeholder="μετά τον υπολογισμό";priceInput.readOnly=true;
  // Refresh the extras counter immediately after every selection or deselection.
  const extrasLabel = document.querySelector(".extras-toggle-label");
  if (extrasLabel) {
    const count = selectedExtras.size;
    extrasLabel.textContent = count === 0
      ? "Χωρίς επιπλέον extras"
      : `${count} επιλεγμένα extras`;
  }
}

function loadExtras(extrasList) {
  const panel     = document.getElementById("extrasPanel");
  const toggleBtn = document.getElementById("extrasToggle");
  const labelSpan = document.querySelector(".extras-toggle-label");

  currentExtras = extrasList || [];
  selectedExtras.clear();

  if (!panel) return;
  panel.innerHTML = "";

  if (!currentExtras || currentExtras.length === 0) {
    if (toggleBtn) toggleBtn.disabled = true;
    if (labelSpan) labelSpan.textContent = "Δεν υπάρχουν extras";
    recalcPriceWithExtras();
    return;
  }

  if (toggleBtn) toggleBtn.disabled = false;
  if (labelSpan) labelSpan.textContent = "Επιλέξτε extras";

  currentExtras.forEach((extra, idx) => {
    const row = document.createElement("label");
    row.className = "extras-option";

    const cb = document.createElement("input");
    cb.type  = "checkbox";
    cb.value = String(idx);
    cb.addEventListener("change", handleExtraCheckboxChange);

    const text = document.createElement("span");
    text.className = "extras-option-text";
    text.textContent = extra.name;

    row.appendChild(cb);
    row.appendChild(text);
    panel.appendChild(row);
  });

  recalcPriceWithExtras();
}

/* ========== DROPDOWNS ΜΑΡΚΑ / ΕΤΟΣ / ΜΟΝΤΕΛΟ / ΕΚΔΟΣΗ / ΛΤΠΦ ========== */

async function loadDatasetForSelection() {
  const brandEl  = document.getElementById("brandSelect");
  const yearEl   = document.getElementById("yearSelect");
  const modelEl  = document.getElementById("modelSelect");
  const verEl    = document.getElementById("versionSelect");
  const colorEl  = document.getElementById("colorSelect");

  const brand = brandEl.value;
  const year  = yearEl.value;

  currentDataset = null;
  window.CartelonioPriceSource?.preview(null);
  modelEl.innerHTML  = '<option value="">Επιλέξτε Μοντέλο</option>';
  verEl.innerHTML    = '<option value="">Επιλέξτε Έκδοση</option>';
  colorEl.innerHTML  = '<option value="">Επιλέξτε ΛΤΠΦ</option>';
  loadExtras([]);

  if (!brand || !year) return;

  const source = DATA_SOURCES[brand] && DATA_SOURCES[brand][year];
  if (!source) {
    console.warn("Δεν βρέθηκαν δεδομένα για", brand, year);
    return;
  }

  try {
    const res = await fetch(`${CARTELONIO_API_BASE}/catalog?brand=${encodeURIComponent(source.slug)}&year=${encodeURIComponent(source.year)}`,{cache:"no-store"});
    if (!res.ok) throw new Error("HTTP " + res.status);
    currentDataset = await res.json();
    populateModels();
  } catch (err) {
    console.error("Σφάλμα φόρτωσης δεδομένων:", err);
  }
}

/* === Αλφαβητικα === */

function sortAlpha(arr) {
  return arr.slice().sort((a, b) => a.localeCompare(b, "el", { sensitivity: "base" }));
}

function sortYears(arr) {
  return arr.slice().sort((a, b) => Number(a) - Number(b));
}


/* === BRAND POPULATION (κρυφό select + custom menu) === */



function populateBrandSelect() {
  const selectEl     = document.getElementById("brandSelect");
  const menuEl       = document.getElementById("brandMenu");
  const buttonLabel  = document.getElementById("brandButtonLabel");
  const buttonLogo   = document.getElementById("brandButtonLogo");

  if (!selectEl) return;

  // native select (hidden)
  selectEl.innerHTML = '<option value=""></option>';

  // custom menu
  if (menuEl) menuEl.innerHTML = "";

BRANDS.forEach(brand => {
    const available = Boolean(DATA_SOURCES[brand] && Object.keys(DATA_SOURCES[brand]).length);
    // option στο select (state)
    const opt = document.createElement("option");
    opt.value = brand;
    opt.textContent = brand;
    opt.disabled = !available;
    selectEl.appendChild(opt);

    // custom επιλογή στο menu
    if (menuEl) {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "brand-option";
      item.dataset.value = brand;
      item.disabled = !available;
      item.classList.toggle("brand-option-unavailable", !available);

      const logoSpan = document.createElement("span");
      logoSpan.className = "brand-option-logo";
      if (getBrandLogo(brand)) {
        setBrandLogoElement(logoSpan, brand);
      }

      const textSpan = document.createElement("span");
      textSpan.className = "brand-option-label";
      textSpan.textContent = brand;

      item.appendChild(logoSpan);
      item.appendChild(textSpan);

      if (!available) {
        const badge = document.createElement("span");
        badge.className = "brand-availability-badge";
        badge.textContent = "Σύντομα";
        item.appendChild(badge);
      }

      if (available) item.addEventListener("click", () => {
        selectEl.value = brand;

        if (buttonLabel) buttonLabel.textContent = brand;
        if (buttonLogo) {
          if (getBrandLogo(brand)) {
            setBrandLogoElement(buttonLogo, brand);
            buttonLogo.classList.add("has-logo");
          } else {
            setBrandLogoElement(buttonLogo, "");
            buttonLogo.classList.remove("has-logo");
          }
        }

        menuEl.classList.remove("open");

        // ενεργοποίηση του κλασικού change listener
        selectEl.dispatchEvent(new Event("change"));
      });

      menuEl.appendChild(item);
    }
  });

  if (buttonLabel) buttonLabel.textContent = "Επιλέξτε μάρκα";
  if (buttonLogo) {
    setBrandLogoElement(buttonLogo, "");
    buttonLogo.classList.remove("has-logo");
  }
}

function populateYearSelect() {
  const brandEl = document.getElementById("brandSelect");
  const yearEl  = document.getElementById("yearSelect");
  const brand   = brandEl.value;

  yearEl.innerHTML = '<option value="">Επιλέξτε Χρονολογία</option>';

  if (!brand || !DATA_SOURCES[brand]) return;

sortYears(Object.keys(DATA_SOURCES[brand])).forEach(year => {
    const opt = document.createElement("option");
    opt.value = year;
    opt.textContent = year;
    yearEl.appendChild(opt);
  });
}

function populateModels() {
  const modelEl = document.getElementById("modelSelect");
  const verEl   = document.getElementById("versionSelect");
  const colorEl = document.getElementById("colorSelect");

  modelEl.innerHTML = '<option value="">Επιλέξτε Μοντέλο</option>';
  verEl.innerHTML   = '<option value="">Επιλέξτε Έκδοση</option>';
  colorEl.innerHTML = '<option value="">Επιλέξτε ΛΤΠΦ</option>';
  loadExtras([]);

  if (!currentDataset || !currentDataset.models) return;

sortAlpha(Object.keys(currentDataset.models)).forEach(modelName => {
    const opt = document.createElement("option");
    opt.value = modelName;
    opt.textContent = modelName;
    modelEl.appendChild(opt);
  });
}

function populateVersions() {
  const modelEl  = document.getElementById("modelSelect");
  const verEl    = document.getElementById("versionSelect");
  const colorEl  = document.getElementById("colorSelect");
  const model    = modelEl.value;

  verEl.innerHTML   = '<option value="">Επιλέξτε Έκδοση</option>';
  colorEl.innerHTML = '<option value="">Επιλέξτε ΛΤΠΦ</option>';
  loadExtras([]);

  if (!currentDataset || !currentDataset.models || !model) return;

  const modelObj = currentDataset.models[model];
  if (!modelObj || !Array.isArray(modelObj.editions)) return;

  const editionGroups = new Map();
  modelObj.editions.forEach((ed, index) => {
    const opt = document.createElement("option");
    opt.value = String(index);
    const selectedBrand = document.getElementById("brandSelect")?.value || "";
    const displayName = cleanEditionDisplayName(ed.name, selectedBrand, model);
    opt.textContent = displayName;
    if(ed.selectionGroup){
      if(!editionGroups.has(ed.selectionGroup)){const group=document.createElement("optgroup");group.label=ed.selectionGroup;editionGroups.set(ed.selectionGroup,group);verEl.appendChild(group);}
      editionGroups.get(ed.selectionGroup).appendChild(opt);
    }else verEl.appendChild(opt);
  });

  updateCarSummary();
}

function populateColors() {
  const modelEl  = document.getElementById("modelSelect");
  const verEl    = document.getElementById("versionSelect");
  const colorEl  = document.getElementById("colorSelect");

  const model    = modelEl.value;
  const edIndex  = parseInt(verEl.value, 10);

  colorEl.innerHTML = '<option value="">Επιλέξτε ΛΤΠΦ</option>';
  loadExtras([]);

  if (!currentDataset || !currentDataset.models || !model) return;
  if (isNaN(edIndex)) return;

  const modelObj = currentDataset.models[model];
  const edition  = modelObj && modelObj.editions && modelObj.editions[edIndex];
  if (!edition || !Array.isArray(edition.variants)) return;

  edition.variants.forEach((variant, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = variant.color || "Standard";
    colorEl.appendChild(opt);
  });

  // extras για την έκδοση
  loadExtras(edition.extras || []);

  if (edition.variants.length > 0) {
    colorEl.value = "0";
    autoFillCarData();
  }

  updateCarSummary();
}

function autoFillCarData() {
  const modelEl  = document.getElementById("modelSelect");
  const verEl    = document.getElementById("versionSelect");
  const colorEl  = document.getElementById("colorSelect");

  const model    = modelEl.value;
  const edIndex  = parseInt(verEl.value, 10);
  const colorIdx = parseInt(colorEl.value, 10);

  if (!currentDataset || !currentDataset.models || !model) return;
  if (isNaN(edIndex) || isNaN(colorIdx)) return;

  const modelObj = currentDataset.models[model];
  const edition  = modelObj && modelObj.editions && modelObj.editions[edIndex];
  if (!edition) return;

  const variant  = edition.variants && edition.variants[colorIdx];
  if (!variant) return;

  currentBasePrice = 0;
  window.CartelonioPriceSource?.preview(variant.priceSource || edition.priceSource);

  if (Array.isArray(edition.extras)) {
    loadExtras(edition.extras);
  } else {
    loadExtras([]);
  }

  recalcPriceWithExtras();

  cartelonioCo2Edition = edition;
  cartelonioCo2Override = false;
  const registrationCycle = document.getElementById("firstReg")?.value >= "2021-01-01" ? "WLTP" : "NEDC";
  document.getElementById("co2").value = edition.co2ByCycle?.[registrationCycle] ?? edition.co2 ?? "";
  updateCatalogueCo2Note();

  // Auto-fill tax metadata when it is available in the selected edition.
  // The controls remain editable so the user can override them from the vehicle CoC.
  const euroEl = document.getElementById("euroClass");
  const euroProfile = window.CartelonioEuro.valid(edition.euroTaxProfile?.code)
    ? edition.euroTaxProfile : window.CartelonioEuro.resolve(edition,{year:currentDataset.year});
  euroEl.value = euroProfile?.code || window.CartelonioEuro.normalize(edition.euro);
  cartelonioEuroOverride = false;
  const powertrainEl = document.getElementById("powertrain");
  if (powertrainEl) {
    // The existing form/backend uses "hybrid" for hybrid vehicles, including PHEVs.
    // Normalize catalogue aliases without adding an unsupported API value.
    const rawPowertrain = String(edition.powertrain ?? "").trim();
    const normalizedPowertrain = /^(?:phev|plug[ -]?in(?:[ -]?hybrid)?|plugin[ -]?hybrid|plug[ -]?in[ -]?υβριδικό)$/i.test(rawPowertrain)
      ? "hybrid"
      : rawPowertrain;
    powertrainEl.value = [...powertrainEl.options].some(o => o.value === normalizedPowertrain)
      ? normalizedPowertrain : "";
  }

  syncElectricVehicleFields();

  const autoBodyType = edition.bodyType || modelObj.category;
  document.getElementById("category").value = autoBodyType && categories[autoBodyType] ? autoBodyType : "Επιλέξτε Κατηγορία Αμαξώματος";

  updateCarSummary();
}

/* ========== ΣΥΝΟΨΗ ΟΧΗΜΑΤΟΣ ========== */

function updateCarSummary() {
  updatePriceSourcePreview();
  const summaryEl = document.getElementById("carSummary");
  if (!summaryEl) return;

  const brand    = document.getElementById("brandSelect").value || "—";
  const year     = document.getElementById("yearSelect").value  || "—";
  const model    = document.getElementById("modelSelect").value || "—";
  const verIdx   = document.getElementById("versionSelect").value;
  const colorIdx = document.getElementById("colorSelect").value;

  let editionName = "—";
  let variantName = "—";

  if (currentDataset && model && !isNaN(parseInt(verIdx,10))) {
    const ed = currentDataset.models[model]?.editions[parseInt(verIdx,10)];
    if (ed) {
      editionName = ed.name || "—";
      if (Array.isArray(ed.variants) && !isNaN(parseInt(colorIdx,10))) {
        const v = ed.variants[parseInt(colorIdx,10)];
        if (v) variantName = v.color || "Standard";
      }
    }
  }

  const priceVal  = document.getElementById("price").value;
  const parsedPriceVal = parseLocalizedNumber(priceVal);
  const priceText = priceVal && Number.isFinite(parsedPriceVal)
    ? parsedPriceVal.toLocaleString("el-GR",{minimumFractionDigits:0,maximumFractionDigits:2})+" €"
    : "—";

  summaryEl.innerHTML = `
    <p><strong>Μάρκα:</strong> ${brand}</p>
    <p><strong>Έτος:</strong> ${year}</p>
    <p><strong>Μοντέλο:</strong> ${model}</p>
    <p><strong>Έκδοση:</strong> ${editionName}</p>
    <p><strong>ΛΤΠΦ (με extras):</strong> ${priceText}</p>
  `;

  // Προαιρετικά, προσπάθησε να ενημερώσεις και την εικόνα
  updateCarImage();
}

/* ========== ΚΥΡΙΑ ΣΥΝΑΡΤΗΣΗ ΥΠΟΛΟΓΙΣΜΟΥ ========== */

function clearCalculationWarnings() {
  document.querySelectorAll(".required-field-wrap.has-warning,.category-field-wrap.has-warning")
    .forEach(element => element.classList.remove("has-warning"));
  document.querySelectorAll(".calculation-field-invalid")
    .forEach(element => element.classList.remove("calculation-field-invalid"));
  document.getElementById("resultCard")?.classList.remove("has-calculation-error");
}

function markCalculationWarning(field) {
  const wrapper = document.querySelector(`[data-field="${field}"]`);
  if (wrapper) wrapper.classList.add("has-warning");
  const direct = document.getElementById(field);
  if (direct && !wrapper) direct.classList.add("calculation-field-invalid");
}

function showCalculationError(message, fields = []) {
  clearCalculationWarnings();
  fields.forEach(markCalculationWarning);
  document.getElementById("resultCard")?.classList.add("has-calculation-error");
  document.getElementById("results").innerHTML = `
    <div class="calculation-error-message" role="alert">
      <span class="calculation-error-icon" aria-hidden="true">!</span>
      <div><strong>Ο υπολογισμός δεν μπορεί να πραγματοποιηθεί.</strong><p>${message}</p></div>
    </div>`;
}

function calculationErrorDetails(code) {
  const errors = {
    insufficient_tokens: ["Δεν υπάρχουν διαθέσιμα tokens για νέο υπολογισμό.", []],
    invalid_co2_cycle: ["Η τιμή CO₂ του καταλόγου αφορά διαφορετικό κύκλο μέτρησης. Συμπλήρωσε την τιμή που αντιστοιχεί στην πρώτη άδεια του συγκεκριμένου οχήματος.", ["co2"]],
    invalid_co2: ["Δεν υπάρχουν πιστοποιημένα στοιχεία εκπομπών CO₂ για τη συγκεκριμένη έκδοση.", ["co2"]],
    invalid_euro_class: ["Επίλεξε έγκυρη κατηγορία Euro για το όχημα.", ["euroClass"]],
    invalid_powertrain: ["Δεν υπάρχει πιστοποιημένος τύπος κίνησης για τη συγκεκριμένη έκδοση.", ["powertrain"]],
    invalid_category: ["Δεν έχει προσδιοριστεί η κατηγορία αμαξώματος του οχήματος.", ["category"]],
    invalid_catalog_selection: ["Η επιλεγμένη έκδοση οχήματος δεν βρέθηκε στα επαληθευμένα δεδομένα.", []],
    invalid_extra: ["Κάποιο επιλεγμένο extra δεν υπάρχει πλέον στα επαληθευμένα δεδομένα.", []],
    invalid_ltpf: ["Συμπλήρωσε έγκυρη ΛΤΠΦ μεγαλύτερη από 0.", ["manualLtpf"]],
  };
  return errors[code] || ["Παρουσιάστηκε τεχνικό πρόβλημα. Δεν αφαιρέθηκε token. Δοκίμασε ξανά.", []];
}

document.addEventListener("input", event => {
  const wrapper = event.target.closest?.(".required-field-wrap,.category-field-wrap");
  wrapper?.classList.remove("has-warning");
  event.target.classList?.remove("calculation-field-invalid");
});
document.addEventListener("change", event => {
  const wrapper = event.target.closest?.(".required-field-wrap,.category-field-wrap");
  wrapper?.classList.remove("has-warning");
  event.target.classList?.remove("calculation-field-invalid");
});

function renderDetailedCalculationBreakdown(serverBreakdown, ctx){
  const {r,v,isManual,ltpfLabel,firstRegistration,importDate,mileage,technicalCategory,technicalEuro,technicalPowertrain,eur,pct,esc}=ctx;
  const b=serverBreakdown||{};
  const row=(label,value,note="",cls="")=>`<div class="result-detail-row ${cls}"><div><span>${label}</span>${note?`<small>${note}</small>`:""}</div><strong>${value}</strong></div>`;
  const money=x=>x!=null&&x!==""&&Number.isFinite(Number(x))?`€${eur(Number(x))}`:"—";
  const percent=x=>x!=null&&x!==""&&Number.isFinite(Number(x))?pct(Number(x)):"—";
  const expectedKm=b.depreciation?.expectedMileage;
  const mileageDelta=b.depreciation?.mileageDifference;
  const mileageDep=b.depreciation?.mileageDepreciation;
  const depAmount=b.depreciation?.depreciationAmount ?? (v.ltpf!=null&&r.finalPrice!=null?Number(v.ltpf)-Number(r.finalPrice):null);
  const baseTax=b.tax?.baseRegistrationTax;
  const co2Adj=b.tax?.co2AdjustmentPercent;
  const euroAdj=b.tax?.euroAdjustmentPercent;
  const hybridAdj=b.tax?.powertrainReductionPercent;
  const brackets=Array.isArray(b.tax?.progressiveParts)?b.tax.progressiveParts:[];
  const bracketHtml=brackets.length?`<div class="result-tax-brackets"><span class="result-detail-subtitle">Προοδευτικά κλιμάκια</span>${brackets.map((part,i)=>row(esc(part.label||`Κλιμάκιο ${i+1}`),money(part.tax),`${money(part.taxableAmount)} × ${Number(part.rate||0).toLocaleString("el-GR",{style:"percent",maximumFractionDigits:2})}`)).join("")}</div>`:"";
  return `<div class="result-breakdown-panel result-breakdown-details" data-breakdown-panel="details" hidden>
    <div class="result-detail-group"><span class="result-detail-kicker">01 · ΑΞΙΑ ΟΧΗΜΑΤΟΣ</span>
      ${row(ltpfLabel,money(v.ltpf),isManual?"Τιμή που δηλώθηκε στη χειροκίνητη εισαγωγή":window.CartelonioPriceSource.isReference(v)?window.CartelonioPriceSource.note(v):"Τιμή που επαληθεύτηκε από τον κατάλογο")}
      ${b.vehicleValue?.baseLtpf!=null?row("Βασική ΛΤΠΦ",money(b.vehicleValue.baseLtpf)):""}
      ${b.vehicleValue?.extrasTotal!=null?row("Αξία επιλεγμένων extras",money(b.vehicleValue.extrasTotal)):""}
    </div>
    <div class="result-detail-group"><span class="result-detail-kicker">02 · ΑΠΟΜΕΙΩΣΗ</span>
      ${row("Ηλικία κατά την εισαγωγή",`${r.exactMonths??"—"} μήνες`,`${formatResultYears(r.exactYears)} έτη · ${esc(firstRegistration)} → ${esc(importDate)}`)}
      ${row("Απομείωση ηλικίας / αμαξώματος",r.yearDep==null?"—":`−${percent(r.yearDep)}`,`Κατηγορία: ${esc(technicalCategory)}`)}
      ${expectedKm!=null?row("Αναμενόμενα χιλιόμετρα",`${Number(expectedKm).toLocaleString("el-GR")} km`):""}
      ${row("Πραγματικά χιλιόμετρα",mileage==null||!Number.isFinite(Number(mileage))?"—":`${Number(mileage).toLocaleString("el-GR")} km`)}
      ${mileageDelta!=null?row("Διαφορά χιλιομέτρων",`${Number(mileageDelta)>=0?"+":""}${Number(mileageDelta).toLocaleString("el-GR")} km`):""}
      ${mileageDep!=null?row("Πρόσθετη απομείωση χιλιομέτρων",`−${percent(mileageDep)}`):""}
      ${row("Συνολική απομείωση",r.totalDep==null?"—":`−${percent(r.totalDep)}`)}
      ${row("Ποσό απομείωσης",`−${money(depAmount)}`)}
      ${row("Φορολογητέα αξία",money(r.finalPrice),"ΛΤΠΦ μετά τη συνολική απομείωση","is-emphasis")}
    </div>
    <div class="result-detail-group"><span class="result-detail-kicker">03 · ΥΠΟΛΟΓΙΣΜΟΣ ΤΕΛΟΥΣ</span>
      ${bracketHtml}
      ${baseTax!=null?row("Βασικό τέλος ταξινόμησης",money(baseTax)):""}
      ${row("Εκπομπές CO₂",v.co2==null?"—":`${Number(v.co2).toLocaleString("el-GR")} g/km`,b.environment?.co2Standard?`Πρότυπο: ${esc(b.environment.co2Standard)}`:"")}
      ${co2Adj!=null?row("Προσαρμογή λόγω CO₂",`${Number(co2Adj)>=0?"+":""}${Number(co2Adj).toLocaleString("el-GR")} %`):""}
      ${row("Κατηγορία Euro",esc(technicalEuro))}
      ${euroAdj!=null?row("Προσαρμογή λόγω Euro",`${Number(euroAdj)>=0?"+":""}${Number(euroAdj).toLocaleString("el-GR")} %`):""}
      ${row("Τύπος κίνησης",esc(technicalPowertrain))}
      ${hybridAdj!=null?row("Μείωση λόγω τύπου κίνησης",`−${Number(hybridAdj).toLocaleString("el-GR")} %`):""}
      ${row("Τέλος ταξινόμησης",money(r.registrationTax),"Μετά τις εφαρμοζόμενες προσαρμογές","is-emphasis")}
      ${row("Περιβαλλοντικό τέλος",money(r.environmentalFee),b.environment?.environmentalFeeReason?esc(b.environment.environmentalFeeReason):"")}
    </div>
    <div class="result-detail-total"><span>Τελικό ποσό</span><strong>${money(r.totalTax)}</strong></div>
    ${!serverBreakdown?`<p class="result-breakdown-pending">Δεν υπάρχει αποθηκευμένη πλήρης ανάλυση για αυτόν τον υπολογισμό. Εμφανίζονται τα διαθέσιμα στοιχεία.</p>`:""}
  </div>`;
}

function formatResultYears(value) {
  return value != null && Number.isFinite(Number(value)) ? Number(value).toFixed(2) : "—";
}
function resultVehicleFacts(category,powertrain,km,firstDate) {
  return `<dl class="vehicle-facts">${[
    ["Πρώτη άδεια",firstDate], ["Χιλιόμετρα",km==="—"?km:km+" km"],
    ["Αμάξωμα",category], ["Κίνηση",powertrain]
  ].map(([label,value])=>`<div><dt>${label}</dt><dd>${escapeResultHtml(value)}</dd></div>`).join("")}</dl>`;
}

function renderCalculationDashboard(ctx) {
  const {r,v,isManual,vehicleResultCard,ltpfLabel,provenanceNote,firstRegistration,importDate,mileageRaw,technicalCategory,technicalEuro,technicalPowertrain,co2Display,mileageDisplay,envFee,eur,pct,esc,dateEl,calculationBreakdown}=ctx;
  return `
     <div class="result-dashboard ${isManual?"is-manual":"is-catalog"}">
       ${vehicleResultCard}
       <section class="result-total-card">
         <span>Συνολικό Τέλος Ταξινόμησης</span>
         <strong>${eur(r.totalTax)} €</strong>
         <small>Εκτιμώμενο ποσό με βάση ${window.CartelonioPriceSource.isGerman(v)?"γερμανικές τιμές αναφοράς και τα διαθέσιμα στοιχεία":isManual?"τα δηλωμένα στοιχεία":"τα στοιχεία καταλόγου"}</small>
       </section>
       <section class="result-breakdown-card">
         <div class="result-breakdown-head">
           <div class="result-section-title"><span class="result-section-icon">▤</span><strong>Ανάλυση υπολογισμού</strong></div>
           <div class="result-breakdown-tabs" role="tablist" aria-label="Προβολή ανάλυσης">
             <button type="button" class="is-active" data-breakdown-tab="summary" role="tab" aria-selected="true">Συνοπτικά</button>
             <button type="button" data-breakdown-tab="details" role="tab" aria-selected="false">Αναλυτικά</button>
           </div>
         </div>
         <div class="result-breakdown-panel is-active" data-breakdown-panel="summary">
           <div class="result-data-row"><span>${ltpfLabel} ${window.CartelonioPriceSource.badge(v)}</span><strong>€${eur(v.ltpf)}</strong></div>
           <div class="result-data-row"><span>Απομείωση ηλικίας / αμαξώματος <em>${r.exactMonths??"—"} μήνες · ${formatResultYears(r.exactYears)} έτη</em></span><strong>${r.yearDep==null?"—":`−${pct(r.yearDep)}`}</strong></div>
           <div class="result-data-row"><span>Συνολική απομείωση</span><strong>${r.totalDep==null?"—":`−${pct(r.totalDep)}`}</strong></div>
           <div class="result-data-row result-data-row-emphasis"><span>Φορολογητέα αξία</span><strong>€${eur(r.finalPrice)}</strong></div>
           <div class="result-data-row"><span>Τέλος ταξινόμησης</span><strong>€${eur(r.registrationTax)}</strong></div>
           <div class="result-data-row"><span>Περιβαλλοντικό τέλος</span><strong>€${eur(envFee)}</strong></div>
         </div>
         ${renderDetailedCalculationBreakdown(calculationBreakdown, {r,v,isManual,ltpfLabel,firstRegistration,importDate,mileage:mileageRaw==null?null:Number(mileageRaw),technicalCategory,technicalEuro,technicalPowertrain,eur,pct,esc})}
       </section>
       <section class="result-info-card">
         <div class="result-section-title"><span class="result-section-icon">◷</span><strong>Στοιχεία εισαγωγής & υπολογισμού</strong></div>
         <div class="result-info-grid">
           <div><span>Ημερομηνία πρώτης άδειας</span><strong>${dateEl(firstRegistration)}</strong></div>
           <div><span>Ημερομηνία εισαγωγής</span><strong>${dateEl(importDate)}</strong></div>
           <div><span>Διανυθέντα χιλιόμετρα</span><strong>${mileageDisplay} km</strong></div>
           <div><span>Ηλικία οχήματος</span><strong>${r.exactMonths??"—"} μήνες (${formatResultYears(r.exactYears)} έτη)</strong></div>
           <div><span>Κατηγορία αμαξώματος</span><strong>${esc(technicalCategory)}</strong></div>
           <div><span>Πηγή στοιχείων</span><strong>${isManual?"Χειροκίνητη εισαγωγή":"Κατάλογος Cartelonio"}</strong></div>
           ${isManual?"<div><span>Τύπος κίνησης</span><strong>"+esc(technicalPowertrain)+"</strong></div>":""}
         </div>
       </section>
       <section class="result-info-card result-technical-card">
         <div class="result-indicators">
           <div><span>Εκπομπές CO₂</span><strong>${co2Display}${co2Display==="—"?"":" <small>g/km</small>"}</strong><span>${esc(technicalEuro)}</span></div>
           <div><span>Απομείωση</span><strong>${r.totalDep==null?"—":pct(r.totalDep)}</strong><span>${r.exactMonths==null?"":esc(r.exactMonths)+" μήνες"}</span></div>
         </div>
       </section>
       <p class="result-provenance-note">ⓘ ${esc(provenanceNote)}</p>
       <section class="result-final-bar"><div><span>Τελικό ποσό προς καταβολή</span><small>Άθροισμα τέλους ταξινόμησης και περιβαλλοντικού τέλους</small></div><strong>€${eur(r.totalTax)}</strong></section>
     </div>`;
}

function initResultBreakdownTabs(root=document.getElementById("results")){
  if(!root)return;
  root.querySelectorAll("[data-breakdown-tab]").forEach(button=>button.addEventListener("click",()=>{
    const target=button.dataset.breakdownTab;
    root.querySelectorAll("[data-breakdown-tab]").forEach(x=>{const active=x===button;x.classList.toggle("is-active",active);x.setAttribute("aria-selected",String(active));});
    root.querySelectorAll("[data-breakdown-panel]").forEach(panel=>{const active=panel.dataset.breakdownPanel===target;panel.classList.toggle("is-active",active);panel.hidden=!active;});
  }));
}

function openTokenPurchaseOptions(message = "Δεν μπορείς να κάνεις νέο υπολογισμό χωρίς tokens. Επίλεξε πακέτο για να συνεχίσεις.") {
  openTokensMenu();
  const panel = authElement("tokensPurchasePanel");
  if (panel) panel.hidden = false;
  authElement("tokensPurchaseToggle")?.setAttribute("aria-expanded", "true");
  setTokenPurchaseNotice(message);
  panel?.scrollIntoView?.({block:"nearest", behavior:"smooth"});
  authElement("tokenCheckoutButton")?.focus({preventScroll:true});
}
function showTokensRequired() {
  setRegistrationTaxMiniResult(null);
  showCalculationError("Δεν μπορείς να κάνεις υπολογισμό χωρίς διαθέσιμα tokens. Αγόρασε ένα πακέτο ή κέρδισε υπολογισμούς προσκαλώντας φίλους.");
  const action=document.createElement("button");
  action.type="button";action.className="calculation-buy-tokens";action.textContent="Αγορά tokens";
  action.addEventListener("click",()=>openTokenPurchaseOptions());
  document.getElementById("results")?.querySelector(".calculation-error-message > div")?.append(action);
  const referralAction=document.createElement("button");
  referralAction.type="button";referralAction.className="calculation-referral-action";
  referralAction.textContent=cartelonioSession?.user && !cartelonioSession.user.is_anonymous ? "Προσκάλεσε φίλο · +5 υπολογισμοί" : "Εγγραφή για προσκλήσεις φίλων";
  referralAction.addEventListener("click",()=>{
    if(cartelonioSession?.user && !cartelonioSession.user.is_anonymous) openReferralDialog();
    else openAuthModal("signup");
  });
  document.getElementById("results")?.querySelector(".calculation-error-message > div")?.append(referralAction);
  openTokenPurchaseOptions();
  // Keep both ways to get tokens visible, rather than scrolling past referrals.
  const tokenPanel=document.querySelector('#tokensMenu .tokens-panel');
  if(tokenPanel) tokenPanel.scrollTop=0;
  if(cartelonioSession?.user && !cartelonioSession.user.is_anonymous) {
    document.getElementById('tokensReferralBtn')?.focus({preventScroll:true});
    setTokenPurchaseNotice('Αγόρασε ένα πακέτο ή προσκάλεσε φίλους για δωρεάν υπολογισμούς.');
  }
}

async function calculate(){
 const previewRevisionAtStart = vehiclePreviewRevision;
 clearCalculationWarnings();
 await cartelonioAuthReady;
 const stage=document.querySelector('.vehicle-configurator-v2');
 if(stage?.dataset.inputMode==='listing'){showCalculationError('Διάβασε την αγγελία και επίλεξε έκδοση πριν από τον υπολογισμό.',[]);return;}
 const inputMode=stage?.dataset.inputMode==='manual'?'manual':'catalog';
 const isManual=inputMode==='manual';
 // Always synchronize the visible first-registration control before validation/request.
 // This is especially important in manual mode, where the user edits firstRegManualDate.
 syncFirstRegistrationDate();
 const firstRegistration=document.getElementById("firstReg").value;
 const importDate=document.getElementById("importDate").value;
 const mileageRaw=document.getElementById("mileage").value.trim();
 const selection=historySelection();
 const manualLtpfEl=document.getElementById("manualLtpf");
 const manualLtpf=isManual?parseLocalizedNumber(manualLtpfEl?.value):NaN;
 const missing=[];
 if(!isManual&&(!selection.brand||!selection.year||!selection.model||selection.edition_index===""||selection.variant_index==="")) missing.push("vehicle");
 if(isManual&&(!Number.isFinite(manualLtpf)||manualLtpf<=0)) missing.push("manualLtpf");
 if(!firstRegistration) missing.push("firstReg");
 if(!importDate||importDate<firstRegistration) missing.push("importDate");
 if(mileageRaw===""||!Number.isFinite(Number(mileageRaw))||Number(mileageRaw)<0) missing.push("mileage");
 if(document.getElementById("co2").value==="") missing.push("co2");
 if(!document.getElementById("euroClass").value) missing.push("euroClass");
 if(!document.getElementById("powertrain").value) missing.push("powertrain");
 if(!categories[document.getElementById("category").value]) missing.push("category");
 if(missing.length){
   setRegistrationTaxMiniResult(null);
   const technical=missing.filter(field=>["co2","euroClass","powertrain","category"].includes(field));
   const message=isManual
     ? "Συμπλήρωσε τη ΛΤΠΦ και όλα τα απαραίτητα τεχνικά στοιχεία του οχήματος."
     : technical.length
       ? "Συμπλήρωσε τα τεχνικά στοιχεία που λείπουν (CO₂, κατηγορία Euro, τύπος κίνησης ή αμάξωμα) από το CoC ή τα έγγραφα του οχήματος."
       : "Έλεγξε την επιλογή οχήματος, τις ημερομηνίες και τα διανυθέντα χιλιόμετρα.";
   showCalculationError(message,missing.filter(field=>field!=="vehicle"));
   return;
 }
 await cartelonioAuthReady;
 if(!cartelonioSession?.access_token)return;
 const requestId=crypto.randomUUID(),button=document.getElementById("calcBtn");
 const technicalInputs={co2Override:!isManual&&cartelonioCo2Override,euroOverride:!isManual&&cartelonioEuroOverride,co2:Number(document.getElementById("co2").value),euroClass:document.getElementById("euroClass").value,powertrain:document.getElementById("powertrain").value,category:document.getElementById("category").value};
 let requestBody={inputMode,firstRegistration,importDate,mileage:Number(mileageRaw),technicalInputs};
 if(isManual){
   requestBody.manualLtpf=manualLtpf;
 }else{
   const source=DATA_SOURCES[selection.brand]?.[selection.year];
   if(!source){showCalculationError("Η επιλεγμένη έκδοση οχήματος δεν βρέθηκε στα επαληθευμένα δεδομένα.",[]);return;}
   requestBody.vehicle={brandSlug:source.slug,year:selection.year,model:selection.model,editionId:selection.edition_index,variantId:selection.variant_index,extraIds:selection.extras_indices};
 }
 if(button.disabled)return;
 const snapshot={requestId,requestBody,selection,userId:cartelonioSession.user.id,
   catalogImagePath:isManual?"":catalogVehicleImagePath(selection.brand,selection.model,selection.edition_index),
   imageSrc:document.getElementById("carImage")?.getAttribute("src")||""};
 await submitCalculation(snapshot,previewRevisionAtStart);
}

const pendingEstimateKey="cartelonio:pending-tax-estimate:v1";

function savePendingEstimate(value){
 try {
   if(value) sessionStorage.setItem(pendingEstimateKey,JSON.stringify(value));
   else sessionStorage.removeItem(pendingEstimateKey);
 }catch(_){ /* The estimate remains usable in the current page. */ }
}

function updateEstimateAction(){
 const action=document.getElementById("taxEstimateAction");
 if(!action)return;
 const sameAccount=action.dataset.userId===cartelonioSession?.user?.id;
 action.disabled=!sameAccount;
 action.textContent=Number(cartelonioProfile?.token_balance)>0
   ? "Ξεκλείδωμα με 1 token" : "Αγορά tokens";
}

const escapeResultHtml=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

function renderResultVehicleCard(identity,imageSrc,{manual=false,details=""}={}){
 const esc=escapeResultHtml;
 const {brand,year,model,editionName}=identity;
 const title=manual?"Χειροκίνητη εισαγωγή":[brand,model].filter(Boolean).join(" ");
 const edition=manual?"":cleanEditionDisplayName(editionName,brand,model);
 const subtitle=[edition,year].filter(Boolean).join(" · ");
 const logo=manual?"":cartelonioPublicAssetUrl(getBrandLogo(brand));
 return `<article class="result-vehicle-card">
   <div class="result-vehicle-badge">${manual?"Χειροκίνητη εισαγωγή":"Επιλογή από κατάλογο"}</div>
   ${manual?"":`<div class="result-vehicle-head">
     ${logo?`<img class="result-vehicle-logo" data-brand-logo="${esc(brand)}" src="${esc(logo)}" alt="">`:""}
     <div><strong>${esc(title)}</strong><span>${esc(subtitle)}</span></div>
   </div>`}
   ${imageSrc || !details?`<div class="result-vehicle-image-wrap">${imageSrc?`<img src="${esc(imageSrc)}" alt="${esc(title)}">`:""}</div>`:""}
   ${details}
 </article>`;
}

function renderTaxEstimate(snapshot,estimate){
 const results=document.getElementById("results");
 const number=new Intl.NumberFormat("el-GR");
 const {requestBody,selection}=snapshot;
 const registration=requestBody.firstRegistration.split("-").reverse().join("/");
 const manual=requestBody.inputMode==="manual";
 const mileage=`${number.format(requestBody.mileage)} km`;
 if(estimate.min===0 && estimate.max===0){
   results.innerHTML=`<section class="tax-estimate-card">
     <h3>Συνολικό τέλος ταξινόμησης</h3>
     <p class="tax-estimate-vehicle"></p>
     <div class="tax-estimate-actions"><strong>0 €</strong></div>
   </section>`;
   const identity=manual?["Χειροκίνητη εισαγωγή"]:[selection.brand,selection.model,selection.edition];
   results.querySelector(".tax-estimate-vehicle").textContent=[...identity,registration,mileage].filter(Boolean).join(" · ");
   revealCalculatedVehicleResult();
   return;
 }
 const powertrain=requestBody.technicalInputs.powertrain;
 const powertrainLabel=[...document.getElementById("powertrain").options]
   .find(option=>option.value===powertrain)?.textContent.trim()||powertrain||"—";
 const esc=escapeResultHtml;
 const details=`<dl class="tax-estimate-specs">
   <div><dt>Πρώτη άδεια</dt><dd>${esc(registration)}</dd></div>
   <div><dt>Χιλιόμετρα</dt><dd>${esc(mileage)}</dd></div>
   <div><dt>Τύπος κίνησης</dt><dd>${esc(powertrainLabel)}</dd></div>
 </dl>`;
 const imagePath=manual?"":snapshot.catalogImagePath
   ?? catalogVehicleImagePath(selection.brand,selection.model,selection.edition_index);
 const imageSrc=cartelonioPublicAssetUrl(imagePath);
 const vehicleCard=renderResultVehicleCard({...selection,editionName:selection.edition},imageSrc,{manual,details});
 results.innerHTML=`<div class="result-dashboard tax-estimate-range">
   ${vehicleCard}
   <section class="result-total-card">
     <span>Εκτίμηση συνολικού τέλους ταξινόμησης</span>
     <div class="tax-estimate-actions">
       <strong>${number.format(estimate.min)}–${number.format(estimate.max)} €</strong>
       <button type="button" id="taxEstimateAction"></button>
     </div>
     <small>Το ακριβές ποσό και η ανάλυση ξεκλειδώνουν με 1 token.</small>
     <p class="tax-estimate-status" role="status" hidden></p>
   </section>
 </div>`;
 const image=results.querySelector(".result-vehicle-image-wrap img");
 if(image){
   const removeImage=()=>image.parentElement?.remove();
   image.addEventListener("error",removeImage,{once:true});
   if(image.complete && !image.naturalWidth)removeImage();
 }
 const action=document.getElementById("taxEstimateAction");
 action.dataset.userId=snapshot.userId;
 action.addEventListener("click",async()=>{
   if(snapshot.userId!==cartelonioSession?.user?.id || action.disabled)return;
   if(Number(cartelonioProfile?.token_balance)>0){
     action.disabled=true;
     try{await submitCalculation(snapshot,vehiclePreviewRevision,true);}
     finally{updateEstimateAction();}
   }else{
     openTokenPurchaseOptions("Επίλεξε πακέτο για να ξεκλειδώσεις το ακριβές ποσό.");
   }
 });
 updateEstimateAction();
 revealCalculatedVehicleResult();
}

async function submitCalculation(snapshot,previewRevisionAtStart,unlock=false){
 const {requestId,requestBody,selection,userId}=snapshot;
 const {inputMode,firstRegistration,importDate,mileage:mileageRaw}=requestBody;
 const isManual=inputMode==="manual";
 const manualLtpfEl=document.getElementById("manualLtpf");
 const button=document.getElementById("calcBtn");
 if(button.disabled || userId!==cartelonioSession?.user?.id)return;
 button.disabled=true;
 portalTrack("start");
 try{
   const response=await fetch(`${CARTELONIO_API_BASE}/calculate`,{method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${cartelonioSession.access_token}`,"Idempotency-Key":requestId},body:JSON.stringify(requestBody)});
   const payload=await response.json();
   if(userId!==cartelonioSession?.user?.id)return;
   if(!response.ok)throw Error(payload.error||"calculation_failed");
   if(payload.estimate){
     const {min,max}=payload.estimate;
     const zero=min===0 && max===0;
     if(!zero && (!Number.isFinite(min)||!Number.isFinite(max)||min<0||max<=min))throw Error("calculation_failed");
     if(!cartelonioProfile)cartelonioProfile={};
     cartelonioProfile.token_balance=Number(payload.remainingTokens);
     renderAccountState();
     setRegistrationTaxMiniResult(null);
     savePendingEstimate(zero?null:{snapshot,estimate:{min,max}});
     renderTaxEstimate(snapshot,{min,max});
     portalTrack("complete");
     return;
   }
   const r=payload.result,v=payload.vehicle;
   if(!cartelonioProfile)cartelonioProfile={};
   cartelonioProfile.token_balance=Number(payload.remainingTokens);renderAccountState();
   const formMatches=previewRevisionAtStart===vehiclePreviewRevision
     && (!unlock || sameEstimateVehicle(snapshot));
   if(formMatches){
     document.getElementById("price").value=formatGreekNumber(v.ltpf,0,2);formatPriceField();
     window.CartelonioPriceSource.preview(isManual?null:v);
     // Catalogue mode may safely refresh the form from server-verified vehicle data.
     // In manual mode, never overwrite the user's technical selections after Calculate.
     if(!isManual){
       document.getElementById("category").value=v.body_type;
       document.getElementById("co2").value=v.co2;
       document.getElementById("euroClass").value=v.euro_class;
       document.getElementById("powertrain").value=v.powertrain;
     }
     if(isManual&&manualLtpfEl){manualLtpfEl.value=Number(v.ltpf).toLocaleString("el-GR",{style:"currency",currency:"EUR",minimumFractionDigits:2,maximumFractionDigits:2});}
     setRegistrationTaxMiniResult(r.totalTax);
   }
   const pct=x=>`${(x*100).toFixed(1).replace(".0","")}%`,eur=x=>Number(x).toLocaleString("el-GR",{minimumFractionDigits:2,maximumFractionDigits:2});
   const ltpfLabel=isManual?"Δηλωμένη ΛΤΠΦ":window.CartelonioPriceSource.label(v,"Επαληθευμένη ΛΤΠΦ");
   let provenanceNote=isManual?"Η ΛΤΠΦ και τα τεχνικά στοιχεία δηλώθηκαν χειροκίνητα από τον χρήστη.":(v.input_provenance?.euroResolution?.isEstimate?"Η ΛΤΠΦ και τα extras προέρχονται από τον κατάλογο. Η κατηγορία Euro βασίζεται σε εκτίμηση.":Object.values(v.input_provenance||{}).includes("user_provided")?"Η ΛΤΠΦ και τα extras προέρχονται από τον κατάλογο. Ορισμένα τεχνικά στοιχεία δηλώθηκαν από τον χρήστη.":"Στοιχεία οχήματος και ΛΤΠΦ από τον κατάλογο.");
   if(!isManual && window.CartelonioPriceSource.isReference(v)) provenanceNote=window.CartelonioPriceSource.note(v)+" "+provenanceNote;
   const esc=escapeResultHtml;
   const dateEl=value=>{if(!value)return "—";const [y,m,d]=String(value).split("-");return d&&m&&y?`${d}/${m}/${y}`:esc(value);};
   const technicalLabel=(id,value)=>[...document.getElementById(id).options].find(option=>option.value===String(value))?.textContent.trim()||value||"—";
   const technicalCategory=technicalLabel("category",v.body_type);
   const technicalEuro=technicalLabel("euroClass",v.euro_class)+(v.input_provenance?.euroResolution?.isEstimate?" (εκτίμηση)":"");
   const technicalPowertrain=technicalLabel("powertrain",v.powertrain);
   const co2Display=v.co2==null?"—":Number(v.co2).toLocaleString("el-GR");
   const mileageDisplay=Number(mileageRaw).toLocaleString("el-GR");
   const envFee=Number(r.environmentalFee||0);
   const identity={
     brand:v.brand||selection.brand,
     year:v.year||selection.year,
     model:v.model||selection.model,
     editionName:v.edition||selection.edition
   };
   const vehicleResultCard=isManual?"":renderResultVehicleCard(identity,snapshot.imageSrc,{details:resultVehicleFacts(technicalCategory,technicalPowertrain,mileageDisplay,dateEl(firstRegistration))});
   document.getElementById("results").innerHTML=renderCalculationDashboard({r,v,isManual,vehicleResultCard,ltpfLabel,provenanceNote,firstRegistration,importDate,mileageRaw,technicalCategory,technicalEuro,technicalPowertrain,co2Display,mileageDisplay,envFee,eur,pct,esc,dateEl,calculationBreakdown:payload.calculationBreakdown});
   initResultBreakdownTabs();
   portalTrack("complete");
   savePendingEstimate(null);
   revealCalculatedVehicleResult();
 }catch(error){
   const [message,fields]=calculationErrorDetails(error.message);
   const notice=unlock&&document.querySelector(".tax-estimate-status");
   if(notice){notice.textContent=message;notice.hidden=false;}
   else if(error.message==="insufficient_tokens")showTokensRequired();
   else showCalculationError(message,fields);
   await loadCartelonioProfile().catch(()=>{});
 }finally{button.disabled=false;}
}

function sameEstimateVehicle({requestBody:body,selection}){
 const get=id=>document.getElementById(id)?.value;
 const mode=document.querySelector(".vehicle-configurator-v2")?.dataset.inputMode;
 if(mode!==body.inputMode || get("firstReg")!==body.firstRegistration
   || get("importDate")!==body.importDate || Number(get("mileage"))!==body.mileage)return false;
 const tech=body.technicalInputs;
 if(Number(get("co2"))!==tech.co2 || get("euroClass")!==tech.euroClass
   || get("powertrain")!==tech.powertrain || get("category")!==tech.category)return false;
 if(mode==="manual")return parseLocalizedNumber(get("manualLtpf"))===body.manualLtpf;
 const current=historySelection();
 return ["brand","year","model","edition_index","variant_index"].every(key=>current[key]===selection[key])
   && current.extras_indices.join(",")===selection.extras_indices.join(",");
}

async function restorePendingEstimate(){
 await cartelonioAuthReady;
 let saved;
 try{saved=JSON.parse(sessionStorage.getItem(pendingEstimateKey));}catch(_){return false;}
 const snapshot=saved?.snapshot;
 if(!snapshot || snapshot.userId!==cartelonioSession?.user?.id || !saved.estimate)return false;
 const {requestBody:body,selection}=snapshot;
 const get=id=>document.getElementById(id);
 document.querySelector(`.vehicle-input-mode[data-input-mode="${body.inputMode}"]`)?.click();
 if(body.inputMode==="manual"){
   get("manualLtpf").value=String(body.manualLtpf).replace(".",",");
   get("firstRegManualDate").value=body.firstRegistration;
 }else{
   await catalogReady;
   get("brandSelect").value=selection.brand;
   setBrandUI(selection.brand);
   populateYearSelect();
   get("yearSelect").value=selection.year;
   await loadDatasetForSelection();
   get("modelSelect").value=selection.model;
   populateVersions();
   get("versionSelect").value=selection.edition_index;
   populateColors();
   get("colorSelect").value=selection.variant_index;
   autoFillCarData();
   selectedExtras=new Set(selection.extras_indices);
   for(const checkbox of document.querySelectorAll(".extras-option input")){
     checkbox.checked=selection.extras_indices.includes(Number(checkbox.value));
   }
   recalcPriceWithExtras();
   const [year,month,day]=body.firstRegistration.split("-");
   get("firstRegYear").value=year;
   get("firstRegMonth").value=String(Number(month));
   get("firstRegDay").value=String(Number(day));
 }
 const tech=body.technicalInputs;
 for(const [id,value] of Object.entries({importDate:body.importDate,mileage:body.mileage,
   co2:tech.co2,euroClass:tech.euroClass,powertrain:tech.powertrain,category:tech.category})){
   get(id).value=String(value);
 }
 cartelonioCo2Override=tech.co2Override;
 cartelonioEuroOverride=tech.euroOverride;
 syncFirstRegistrationDate();
 updateCarSummary();
 renderTaxEstimate(snapshot,saved.estimate);
 return true;
}

/* ========== ΠΡΩΤΗ ΑΔΕΙΑ (safe sync) ========== */
function syncFirstRegistrationDate() {
  const stage = document.querySelector('.vehicle-configurator-v2');
  const manualMode = stage?.dataset.inputMode === 'manual';
  const hidden = document.getElementById("firstReg");
  if (!hidden) return;

  if (manualMode) {
    const manualDate = document.getElementById("firstRegManualDate");
    hidden.value = manualDate?.value || "";
    return;
  }

  const day = document.getElementById("firstRegDay");
  const month = document.getElementById("firstRegMonth");
  const year = document.getElementById("firstRegYear");
  if (!day || !month || !year) return;
  if (day.value && month.value && year.value) {
    hidden.value = `${year.value}-${String(month.value).padStart(2, "0")}-${String(day.value).padStart(2, "0")}`;
  } else {
    hidden.value = "";
  }
}


/* ========== ΤΥΧΑΙΑ ΕΠΙΛΟΓΗ ========== */
// Όλες οι διαθέσιμες μάρκες/χρονιές από το πραγματικό ευρετήριο του catalog API.
// Νέα datasets συμμετέχουν αυτόματα, χωρίς δεύτερη χειροκίνητη λίστα.
function getRandomAvailableDatasets(){
  return Object.entries(DATA_SOURCES)
    .sort(([a],[b])=>a.localeCompare(b,'en',{sensitivity:'base'}))
    .flatMap(([brand,years])=>Object.keys(years)
      .sort((a,b)=>Number(a)-Number(b))
      .map(year=>[brand,year]));
}

function randomItem(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function localISODate(date=new Date()){
  const y=date.getFullYear(), m=String(date.getMonth()+1).padStart(2,"0"), d=String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}
function setBrandUI(brand){
  const label=document.getElementById("brandButtonLabel");
  const logo=document.getElementById("brandButtonLogo");
  if(label) label.textContent=brand;
  if(logo){
    if(getBrandLogo(brand)){ setBrandLogoElement(logo, brand); logo.classList.add("has-logo"); }
    else { setBrandLogoElement(logo, ""); logo.classList.remove("has-logo"); }
  }
}
function randomValidDay(year,month){
  const maxDay=new Date(Number(year),Number(month),0).getDate();
  return 1+Math.floor(Math.random()*maxDay);
}

async function randomSelectAndCalculate(){
  const btn=document.getElementById("randomSelectBtn");
  if(btn){ btn.disabled=true; btn.textContent="Επιλογή…"; }
  try{
    // Δοκιμάζουμε διαθέσιμα datasets μέχρι να βρούμε ένα με πραγματικές εκδόσεις/τιμή.
    await catalogReady;
    const candidates=getRandomAvailableDatasets().sort(()=>Math.random()-.5);
    let picked=null;
    for(const [brand,year] of candidates){
      const source=DATA_SOURCES[brand]?.[year];
      if(!source) continue;
      try{
        const res=await fetch(`${CARTELONIO_API_BASE}/catalog?brand=${encodeURIComponent(source.slug)}&year=${encodeURIComponent(source.year)}`);
        if(!res.ok) continue;
        const data=await res.json();
        const models=Object.entries(data?.models||{}).filter(([,obj])=>Array.isArray(obj?.editions) && obj.editions.some(ed=>Array.isArray(ed?.variants) && ed.variants.length));
        if(models.length){ picked={brand,year,data,models}; break; }
      }catch(_){ /* δοκίμασε άλλο dataset */ }
    }
    if(!picked) throw new Error("Δεν βρέθηκε διαθέσιμο dataset με τιμές.");

    const brandEl=document.getElementById("brandSelect");
    const yearEl=document.getElementById("yearSelect");
    brandEl.value=picked.brand;
    setBrandUI(picked.brand);
    populateYearSelect();
    yearEl.value=picked.year;
    currentDataset=picked.data;
    populateModels();

    const eligibleModels=picked.models.map(([name,obj])=>({name,obj}));
    const chosenModel=randomItem(eligibleModels);
    document.getElementById("modelSelect").value=chosenModel.name;
    populateVersions();

    const eligibleEditions=chosenModel.obj.editions
      .map((ed,index)=>({ed,index}))
      .filter(x=>Array.isArray(x.ed?.variants) && x.ed.variants.length);
    const chosenEdition=randomItem(eligibleEditions);
    document.getElementById("versionSelect").value=String(chosenEdition.index);
    populateColors();

    const validVariants=chosenEdition.ed.variants.map((v,index)=>({v,index}));
    const chosenVariant=randomItem(validVariants);
    document.getElementById("colorSelect").value=String(chosenVariant.index);
    autoFillCarData();

    // Πρώτη άδεια: ίδιο έτος με το dataset, τυχαίος έγκυρος μήνας/ημέρα.
    const month=1+Math.floor(Math.random()*12);
    const day=randomValidDay(picked.year,month);
    document.getElementById("firstRegYear").value=picked.year;
    document.getElementById("firstRegMonth").value=String(month);
    document.getElementById("firstRegDay").value=String(day);
    syncFirstRegistrationDate();

    // Εισαγωγή: πάντα σήμερα.
    const importEl=document.getElementById("importDate");
    importEl.value=localISODate();

    // Ρεαλιστικά τυχαία χιλιόμετρα με βάση την ηλικία (~8k–22k km/έτος).
    const firstReg=new Date(document.getElementById("firstReg").value+"T12:00:00");
    const today=new Date(importEl.value+"T12:00:00");
    let months=(today.getFullYear()-firstReg.getFullYear())*12+today.getMonth()-firstReg.getMonth();
    if(today.getDate()<firstReg.getDate())months--;
    months=Math.max(1,months);
    const annualKm=8000+Math.floor(Math.random()*14001);
    const mileage=Math.max(500,Math.round((annualKm*months/12)/500)*500);
    document.getElementById("mileage").value=String(mileage);

    // Αν κάποιο παλιότερο JSON δεν έχει tax metadata, συμπλήρωσε έγκυρες
    // τυχαίες τιμές ώστε η demo επιλογή να μπορεί πάντα να υπολογιστεί.
    const categoryEl=document.getElementById("category");
    if(!categoryEl.value || categories[categoryEl.value]==null){
      categoryEl.value=randomItem(Object.keys(categories).filter(k=>categories[k]!=null));
    }
    const co2El=document.getElementById("co2");
    if(co2El.value.trim()==="" || !Number.isFinite(Number(co2El.value))){
      co2El.value=String(85+Math.floor(Math.random()*176));
    }
    const euroEl=document.getElementById("euroClass");
    if(!euroEl.value || euroEl.value==="modern"){
      const preferred=Number(picked.year)>=2016 ? "euro6" : randomItem(["euro5b","euro6"]);
      if([...euroEl.options].some(o=>o.value===preferred)) euroEl.value=preferred;
    }
    const powerEl=document.getElementById("powertrain");
    if(!powerEl.value && powerEl.options.length>0) powerEl.selectedIndex=0;

    // Καμία τυχαία επιλογή extra: χρησιμοποιείται η βασική ΛΤΠΦ της έκδοσης.
    selectedExtras.clear();
    document.querySelectorAll('#extrasPanel input[type="checkbox"]').forEach(cb=>cb.checked=false);
    recalcPriceWithExtras();
    updateCarSummary();

    // Αυτόματος υπολογισμός — δεν χρειάζεται πάτημα στο «Υπολόγισε».
    await calculate();
  }catch(err){
    console.error("Σφάλμα τυχαίας επιλογής:",err);
    document.getElementById("results").innerHTML='<p><strong>Δεν ήταν δυνατή η τυχαία επιλογή.</strong> Δοκιμάστε ξανά.</p>';
  }finally{
    if(btn){ btn.disabled=false; btn.textContent="Τυχαία Επιλογή"; }
  }
}

/* ========== ΑΡΧΙΚΟΠΟΙΗΣΗ ========== */

document.addEventListener("DOMContentLoaded", async () => {
  // dropdown κατηγορίας
  const categorySelect = document.getElementById("category");
  categorySelect.innerHTML = "";
  Object.keys(categories).forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });

  // Μάρκα / Έτος
  try{await catalogReady}catch(e){console.error(e)}
  populateBrandSelect();
  populateYearSelect();

  const brandSelect = document.getElementById("brandSelect");

  // Όταν αλλάζει μάρκα (μέσω του κρυφού select)
  brandSelect.addEventListener("change", () => {
    populateYearSelect();
    currentDataset = null;
  window.CartelonioPriceSource?.preview(null);
    document.getElementById("modelSelect").innerHTML   = '<option value="">Επιλέξτε Μοντέλο</option>';
    document.getElementById("versionSelect").innerHTML = '<option value="">Επιλέξτε Έκδοση</option>';
    document.getElementById("colorSelect").innerHTML   = '<option value="">Επιλέξτε ΛΤΠΦ</option>';
    loadExtras([]);
    updateCarSummary();
  });

  document.getElementById("yearSelect").addEventListener("change", () => {
    const selectedYear = document.getElementById("yearSelect").value || "";
    const firstRegYear = document.getElementById("firstRegYear");
    if (firstRegYear) firstRegYear.value = selectedYear;
    syncFirstRegistrationDate();
    loadDatasetForSelection();
    updateCarSummary();
  });

  const firstRegDayEl = document.getElementById("firstRegDay");
  const firstRegMonthEl = document.getElementById("firstRegMonth");
  if (firstRegDayEl) firstRegDayEl.addEventListener("change", syncFirstRegistrationDate);
  if (firstRegMonthEl) firstRegMonthEl.addEventListener("change", syncFirstRegistrationDate);
  const firstRegYearEl = document.getElementById("firstRegYear");
  if (firstRegYearEl) firstRegYearEl.addEventListener("input", syncFirstRegistrationDate);

  document.getElementById("modelSelect").addEventListener("change", () => {
    populateVersions();
  });

  document.getElementById("versionSelect").addEventListener("change", () => {
    populateColors();
  });

  document.getElementById("colorSelect").addEventListener("change", () => {
    autoFillCarData();
  });

  // Extras dropdown toggle
  const extrasDropdown = document.querySelector(".extras-dropdown");
  const extrasToggle   = document.getElementById("extrasToggle");

  if (extrasDropdown && extrasToggle) {
    extrasToggle.addEventListener("click", () => {
      extrasDropdown.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (!extrasDropdown.contains(e.target) && e.target !== extrasToggle) {
        extrasDropdown.classList.remove("open");
      }
    });
  }

  // Brand dropdown toggle
  const brandButton = document.getElementById("brandButton");
  const brandMenu   = document.getElementById("brandMenu");

  if (brandButton && brandMenu) {
    brandButton.addEventListener("click", (e) => {
      e.stopPropagation();
      brandMenu.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (!brandMenu.contains(e.target) && e.target !== brandButton) {
        brandMenu.classList.remove("open");
      }
    });
  }

  const registrationTaxDetailsBtn = document.getElementById("registrationTaxDetailsBtn");
  if (registrationTaxDetailsBtn) {
    registrationTaxDetailsBtn.addEventListener("click", () => {
      document.getElementById("resultCard")?.scrollIntoView({ behavior:"smooth", block:"start" });
    });
  }

  // Κουμπιά υπολογισμού / reset
  document.getElementById("calcBtn").addEventListener("click", () => {
    calculate();
  });

  const randomSelectBtn = document.getElementById("randomSelectBtn");
  if (randomSelectBtn) randomSelectBtn.addEventListener("click", randomSelectAndCalculate);

  document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("calcForm").reset();
    if (brandSelect) {
      brandSelect.value = "";
      setBrandUI("Επιλέξτε μάρκα");
      brandSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
    currentBasePrice = 0;
    currentExtras = [];
    selectedExtras.clear();
    loadExtras([]);
    document.getElementById("results").innerHTML = 
      "<p>Συμπληρώστε τα πεδία και πατήστε <strong>Υπολόγισε</strong>.</p>";
    setRegistrationTaxMiniResult(null);
    updateCarSummary();
  });

  // SEO and curated listing entry points; never trigger a paid calculation.
  const entry = new URLSearchParams(location.search);
  const requestedBrand = entry.get('brand');
  const requestedModel = entry.get('model');
  const norm = v => String(v||'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  if(requestedBrand){
    const brand = Array.from(brandSelect.options).find(o=>o.value && (norm(o.value)===norm(requestedBrand) || (norm(requestedBrand)==='mercedesbenz' && norm(o.value)==='mercedes')));
    if(brand){brandSelect.value=brand.value;setBrandUI(brand.value);brandSelect.dispatchEvent(new Event('change'));const model=document.getElementById('modelSelect');const year=document.getElementById('yearSelect');year.addEventListener('change',()=>{if(!requestedModel)return;const observer=new MutationObserver(()=>{const match=Array.from(model.options).find(o=>o.value&&norm(o.value)===norm(requestedModel));if(match){model.value=match.value;populateVersions();observer.disconnect()}});observer.observe(model,{childList:true});setTimeout(()=>observer.disconnect(),10000)},{once:true});}
  }
  const listing=entry.get('listing');
  if(listing){try{const url=new URL(listing);if(url.protocol==='https:'&&/(^|\.)(mobile\.de|autoscout24\.(de|com|gr|ch|at|it|fr|nl|be|es))$/.test(url.hostname)){document.querySelector('[data-input-mode="listing"]')?.click();document.getElementById('listingUrl').value=url.href;}}catch(_){}}
  // Αρχική σύνοψη
  updateCarSummary();
});

(function () {
  const brandSelect = document.getElementById("brandSelect");
  const colorRow = document.getElementById("colorRow");
  const colorSelect = document.getElementById("colorSelect");

  if (!brandSelect || !colorRow || !colorSelect) return;

  function syncToyotaColorVisibility() {
    const isToyota = (brandSelect.value || "").trim().toLowerCase() === "toyota";

    // Κρύψε/εμφάνισε το row
    colorRow.style.display = isToyota ? "" : "none";

    // Μπλόκαρε επιλογή όταν δεν είναι Toyota
    colorSelect.disabled = !isToyota;

    // Αν αλλάξει από Toyota σε άλλη μάρκα, καθάρισε τυχόν επιλογή
    if (!isToyota) {
      colorSelect.value = "";
    }
  }

  // 1) Σε κάθε αλλαγή μάρκας
  brandSelect.addEventListener("change", syncToyotaColorVisibility);

  // 2) Αν η μάρκα αλλάζει μέσω custom UI (brandButton/menu),
  // πολλές φορές γίνεται set programmatically και μετά dispatch change.
  // Αν ΔΕΝ το κάνεις ήδη, βάλε αυτό όπου κάνεις brandSelect.value = ...
  // brandSelect.dispatchEvent(new Event("change", { bubbles: true }));

  // 3) Αρχικοποίηση στην πρώτη φόρτωση
  syncToyotaColorVisibility();
})();


// Welcome / information modal — shown on every fresh page load.
(() => {
  const modal = document.getElementById("cartelonioWelcome");
  if (!modal) return;
  const closeButtons = [
    document.getElementById("cartelonioWelcomeClose"),
    document.getElementById("cartelonioWelcomeEnter")
  ].filter(Boolean);
  const close = () => { modal.hidden = true; document.body.style.overflow = ""; };
  document.body.style.overflow = "hidden";
  closeButtons.forEach(btn => btn.addEventListener("click", close));
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) close(); });
})();


/* CARTELONIO — How to use modal */
(function(){
  const modal=document.getElementById("howToUseModal");
  const btn=document.getElementById("howToUseBtn");
  if(!modal||!btn)return;
  const close=()=>{modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("how-to-modal-open");};
  const open=()=>{modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.classList.add("how-to-modal-open");};
  btn.addEventListener("click",open);
  modal.querySelectorAll("[data-how-to-close]").forEach(el=>el.addEventListener("click",close));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("is-open"))close();});
})();



/* Pick an existing car image from the public Cartelonio images/cars tree.
   The GitHub tree is used because static hosting cannot list folder contents. */
let aboutCarImagePathsPromise;
function getAboutCarImagePaths(){
  if (!aboutCarImagePathsPromise) {
    aboutCarImagePathsPromise = fetch('https://api.github.com/repos/giorgosideriss/cartelonio/git/trees/main?recursive=1', {cache:'force-cache'})
      .then(r => { if (!r.ok) throw new Error('image_list_unavailable'); return r.json(); })
      .then(data => {
        if (data.truncated || !Array.isArray(data.tree)) throw new Error('image_list_incomplete');
        return data.tree.filter(item => item.type === 'blob' && /^images\/cars\/.+\.(png|webp|jpe?g)$/i.test(item.path))
          .map(item => item.path);
      }).catch(() => []);
  }
  return aboutCarImagePathsPromise;
}
async function showRandomAboutCar(){
  const image = document.getElementById('aboutRandomCar');
  if (!image) return;
  const paths = await getAboutCarImagePaths();
  if (!paths.length) return; // Do not show a broken or invented car image.
  const candidates = paths.slice();
  const tryNext = () => {
    if (!candidates.length) { image.hidden = true; return; }
    const index = Math.floor(Math.random() * candidates.length);
    const path = candidates.splice(index, 1)[0];
    image.onload = () => { image.hidden = false; };
    image.onerror = tryNext;
    image.src = cartelonioPublicAssetUrl(path);
  };
  tryNext();
}

/* =========================================================
   CARTELONIO — Three-view onboarding controller
   ========================================================= */
(function initCartelonioOnboarding(){
  const modal = document.getElementById("cartelonioOnboarding");
  if(!modal) return;

  // Password-recovery links must never compete with the introductory modal.
  // The recovery form is the only dialog that should be visible on this URL.
  const authUrl = new URL(window.location.href);
  const authHash = new URLSearchParams(authUrl.hash.replace(/^#/, ""));
  const isPasswordRecovery =
    authUrl.searchParams.get("account") === "recovery" ||
    authUrl.searchParams.get("type") === "recovery" ||
    authUrl.searchParams.has("token_hash") ||
    authHash.get("type") === "recovery";
  if (isPasswordRecovery || ["success", "cancelled"].includes(authUrl.searchParams.get("payment"))) {
    modal.setAttribute("aria-hidden", "true");
    modal.classList.remove("is-open");
    document.body.classList.remove("cartelonio-onboarding-open");
    return;
  }

  const views = [...modal.querySelectorAll("[data-onboarding-view]")];

  function showView(name){
    const current = modal.querySelector(".onboarding-view.is-active");
    const next = modal.querySelector(`[data-onboarding-view="${name}"]`);
    if(!next || current === next) return;
    if(name === "about") void showRandomAboutCar();

    if(current){
      current.style.opacity = "0";
      current.style.transform = "translateY(-5px)";
      setTimeout(() => {
        current.classList.remove("is-active");
        current.removeAttribute("style");
        next.classList.add("is-active");
      }, 160);
    } else {
      next.classList.add("is-active");
    }
  }

  function closeOnboarding(){
    modal.style.opacity = "0";
    modal.style.transition = "opacity .22s ease";
    setTimeout(() => {
      modal.setAttribute("aria-hidden","true");
      modal.classList.remove("is-open");
      modal.removeAttribute("style");
      document.body.classList.remove("cartelonio-onboarding-open");
      // Show the gift only after an explicit start, never while onboarding is open.
      window.dispatchEvent(new Event("cartelonio:onboarding-finished"));
    }, 220);
  }

  modal.querySelectorAll("[data-onboarding-go]").forEach(btn => {
    btn.addEventListener("click", () => showView(btn.dataset.onboardingGo));
  });
  modal.querySelectorAll("[data-onboarding-start]").forEach(btn => {
    btn.addEventListener("click", closeOnboarding);
  });

  if (document.body.classList.contains("v2-account")) {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden","true");
  } else {
    document.body.classList.add("cartelonio-onboarding-open");
  }
})();


/* =========================================================
   CARTELONIO — Header How to use reopen repair
   ========================================================= */
(function repairHeaderHowToUse(){
  const btn = document.getElementById("howToUseBtn");
  const modal = document.getElementById("cartelonioOnboarding");
  if(!btn || !modal) return;

  /* Clone removes stale listeners that were attached to the now-removed
     standalone How-to modal. */
  const cleanBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(cleanBtn, btn);

  cleanBtn.addEventListener("click", function(){
    const views = modal.querySelectorAll("[data-onboarding-view]");
    views.forEach(view => {
      view.classList.remove("is-active");
      view.removeAttribute("style");
    });

    const howTo = modal.querySelector('[data-onboarding-view="howto"]');
    if(howTo) howTo.classList.add("is-active");

    modal.setAttribute("aria-hidden","false");
    modal.classList.add("is-open");
    document.body.classList.add("cartelonio-onboarding-open");
  });
})();


/* 2026-09-18 — Greek thousands/decimal formatting for LTPF */
(function initGreekPriceFormatting(){
  const priceInput = document.getElementById("price");
  if (!priceInput) return;
  priceInput.addEventListener("blur", formatPriceField);
  priceInput.addEventListener("change", formatPriceField);
})();

/* ================= SUPABASE AUTH + CALCULATION TOKENS ================= */
const CARTELONIO_SUPABASE_URL = "https://szgsqorrcktrcfmfmqaa.supabase.co";
const CARTELONIO_SUPABASE_KEY = "sb_publishable_lUXWzIqEGRJmaxWhCeVvqg_xq9zWcby";
// Capture recovery markers before createClient processes and cleans the URL.
const cartelonioInitialAuthUrl = new URL(window.location.href);
const cartelonioInitialAuthHash = new URLSearchParams(cartelonioInitialAuthUrl.hash.replace(/^#/, ""));
const cartelonioInitialRecoveryTokenHash = cartelonioInitialAuthUrl.searchParams.get("token_hash");
const cartelonioInitialRecoveryReturn =
  cartelonioInitialAuthUrl.searchParams.get("account") === "recovery" ||
  cartelonioInitialAuthUrl.searchParams.get("type") === "recovery" ||
  cartelonioInitialAuthHash.get("type") === "recovery";
const cartelonioDb = window.supabase?.createClient(
  CARTELONIO_SUPABASE_URL,
  CARTELONIO_SUPABASE_KEY,
  { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
);

let cartelonioSession = null;
let cartelonioProfile = null;
let cartelonioSignupBusy = false;
let cartelonioRecoveryReturn = cartelonioInitialRecoveryReturn;
const CARTELONIO_SIGNUP_PENDING_KEY = "cartelonio_signup_pending_email";
function showSignupPending(email) {
  const panel = authElement("signupPendingPanel");
  const form = authElement("signupForm");
  if (form) { form.hidden = true; form.classList.remove("is-active"); }
  if (panel) {
    panel.hidden = false;
    authElement("signupPendingEmail").textContent = email;
  }
  if (authElement("authTabs")) authElement("authTabs").hidden = true;
  setAuthStatus("");
}
function clearSignupPending() {
  localStorage.removeItem(CARTELONIO_SIGNUP_PENDING_KEY);
  if (authElement("signupPendingPanel")) authElement("signupPendingPanel").hidden = true;
  if (authElement("signupForm")) authElement("signupForm").hidden = false;
}

let resolveAuthReady;
const cartelonioAuthReady = new Promise(resolve => { resolveAuthReady = resolve; });

function authElement(id) { return document.getElementById(id); }

function setAuthStatus(message = "", type = "") {
  const element = authElement("authStatus");
  if (!element) return;
  element.textContent = message;
  element.className = `auth-status${type ? ` is-${type}` : ""}`;
}

function showAuthView(view) {
  const tabs = authElement("authTabs");
  const userPanel = authElement("authUserPanel");
  const signedIn = Boolean(cartelonioSession?.user && !cartelonioSession.user.is_anonymous);
  if (signedIn && view !== "password") view = "user";
  const pendingEmail = localStorage.getItem(CARTELONIO_SIGNUP_PENDING_KEY);
  const pendingView = view === "signup" && Boolean(pendingEmail) && !signedIn;
  if (authElement("signupPendingPanel")) authElement("signupPendingPanel").hidden = !pendingView;
  if (pendingView && authElement("signupPendingEmail")) authElement("signupPendingEmail").textContent = pendingEmail;
  if (authElement("signupForm")) authElement("signupForm").hidden = pendingView;
  document.querySelectorAll("[data-auth-view]").forEach(button => {
    button.classList.toggle("is-active", button.dataset.authView === view);
  });
  // Never expose guest tabs/forms to an authenticated user.
  document.querySelectorAll("[data-auth-panel]").forEach(panel => {
    panel.classList.toggle("is-active", (panel.dataset.authPanel === view && !signedIn && !pendingView) || (panel.dataset.authPanel === "password" && view === "password"));
  });
  if (tabs) tabs.hidden = signedIn || pendingView || view === "password" || view === "user";
  if (userPanel) userPanel.hidden = view !== "user";
}

function positionAccountDropdown() {
  const button = authElement("accountButton");
  const modal = authElement("authModal");
  if (!button || !modal) return;
  const bottom = button.getBoundingClientRect().bottom;
  modal.style.setProperty("--account-menu-top", `${Math.ceil(bottom + 9)}px`);
}
window.addEventListener("resize", () => {
  if (!authElement("authModal")?.hidden) positionAccountDropdown();
});

function openAuthModal(view) {
  const modal = authElement("authModal");
  if (!modal) return;
  setAuthStatus();
  const permanentUser = Boolean(cartelonioSession?.user && !cartelonioSession.user.is_anonymous);
  showAuthView(view || (permanentUser ? "user" : "signup"));
  positionAccountDropdown();
  closeTokensMenu();
  modal.hidden = false;
  authElement("accountButton")?.setAttribute("aria-expanded", "true");
}

function closeAuthModal() {
  const modal = authElement("authModal");
  if (!modal) return;
  modal.hidden = true;
  authElement("accountButton")?.setAttribute("aria-expanded", "false");
}

function renderAccountState() {
  renderReferralAvailability();
  scheduleFeatureAnnouncement();
  const user = cartelonioSession?.user;
  const balance = Number(cartelonioProfile?.token_balance || 0);
  const isPermanent = Boolean(user && !user.is_anonymous);
  updateVoucherLoginNotice();
  updateEstimateAction();
  const badge = authElement("tokenBadge");
  const badgeText = authElement("tokenBadgeText");
  if (badgeText) badgeText.textContent = `Tokens (${balance.toLocaleString("el-GR")})`;
  if (authElement("tokensAvailable")) authElement("tokensAvailable").textContent = balance.toLocaleString("el-GR");
  badge?.classList.toggle("is-empty", balance < 1);
  if (authElement("accountButtonText")) {
    authElement("accountButtonText").textContent = isPermanent ? "Ο λογαριασμός μου" : "Εγγραφή / Σύνδεση";
  }
  if (authElement("authUserEmail")) authElement("authUserEmail").textContent = user?.email || "";
  if (authElement("accountProfileEmail")) authElement("accountProfileEmail").textContent = user?.email || "";
  if (authElement("authTokenBalance")) authElement("authTokenBalance").textContent = String(balance);
  // Reflect the real Supabase session immediately when it changes.
  const modal = authElement("authModal");
  if (modal && !modal.hidden && !cartelonioRecoveryReturn && !authElement("setPasswordForm")?.classList.contains("is-active")) {
    showAuthView(isPermanent ? "user" : "signup");
  }
}

async function loadCartelonioProfile() {
  if (!cartelonioDb || !cartelonioSession?.user) return null;
  const { data, error } = await cartelonioDb
    .from("profiles")
    .select("email,is_anonymous,token_balance,subscription_status,subscription_plan")
    .eq("user_id", cartelonioSession.user.id)
    .single();
  if (!error) cartelonioProfile = data;
  renderAccountState();
  return cartelonioProfile;
}

async function claimVisitorTrial() {
  if (!cartelonioDb || !cartelonioSession?.user?.is_anonymous) return;
  const { error } = await cartelonioDb.functions.invoke("claim-trial", { body: {} });
  if (error) console.warn("Visitor trial could not be checked:", error.message);
  await loadCartelonioProfile();
}

async function ensureCartelonioSession() {
  if (!cartelonioDb) throw new Error("Η υπηρεσία λογαριασμού δεν φορτώθηκε.");
  let { data: { session }, error } = await cartelonioDb.auth.getSession();
  if (error) throw error;
  // Supabase may still be exchanging the recovery URL when this function
  // starts. Never replace that pending recovery session with an anonymous one.
  if ((!session || session.user?.is_anonymous) && cartelonioRecoveryReturn) {
    for (let attempt = 0; attempt < 30 && (!session || session.user?.is_anonymous); attempt += 1) {
      await new Promise(resolve => window.setTimeout(resolve, 100));
      const recoverySession = await cartelonioDb.auth.getSession();
      if (recoverySession.error) throw recoverySession.error;
      session = recoverySession.data.session;
    }
    if (!session || session.user?.is_anonymous) throw new Error("recovery_session_missing");
  }
  if (!session) {
    const anonymousResult = await cartelonioDb.auth.signInAnonymously();
    if (anonymousResult.error) throw anonymousResult.error;
    session = anonymousResult.data.session;
  }
  cartelonioSession = session;
  await loadCartelonioProfile();
  await claimVisitorTrial();
  return session;
}

async function initializeCartelonioAuth() {
  try {
    const recoverySubmit = authElement("setPasswordForm")?.querySelector('button[type="submit"]');
    if (cartelonioRecoveryReturn) {
      openAuthModal("password");
      if (recoverySubmit) recoverySubmit.disabled = true;
      setAuthStatus("Επαληθεύουμε τον σύνδεσμο επαναφοράς…", "success");
    }
    if (cartelonioInitialRecoveryTokenHash &&
        cartelonioInitialAuthUrl.searchParams.get("type") === "recovery") {
      const recoveryVerification = await cartelonioDb.auth.verifyOtp({
        token_hash: cartelonioInitialRecoveryTokenHash,
        type: "recovery",
      });
      if (recoveryVerification.error || !recoveryVerification.data.session) {
        throw recoveryVerification.error || new Error("recovery_session_missing");
      }
      cartelonioSession = recoveryVerification.data.session;
      window.history.replaceState({}, document.title, "calculator.html?account=recovery");
    }
    cartelonioDb.auth.onAuthStateChange((event, session) => {
      cartelonioSession = session;
      if (session?.user && !session.user.is_anonymous && session.user.email_confirmed_at) clearSignupPending();
      window.setTimeout(async () => {
        if (session) await loadCartelonioProfile();
        if ((event === "PASSWORD_RECOVERY") || cartelonioRecoveryReturn ||
            (session?.user && !session.user.is_anonymous && localStorage.getItem("cartelonio_pending_password_setup") === "1")) {
          if (session?.user && !session.user.is_anonymous) {
            openAuthModal("password");
            if (recoverySubmit) recoverySubmit.disabled = false;
            setAuthStatus(
              event === "PASSWORD_RECOVERY" || cartelonioRecoveryReturn
                ? "Όρισε τώρα τον νέο κωδικό του λογαριασμού σου."
                : "Το email επιβεβαιώθηκε. Όρισε τώρα τον κωδικό του λογαριασμού σου.",
              "success"
            );
          }
        }
      }, 0);
    });

    await ensureCartelonioSession();
    if (cartelonioRecoveryReturn && cartelonioSession?.user && !cartelonioSession.user.is_anonymous) {
      openAuthModal("password");
      if (recoverySubmit) recoverySubmit.disabled = false;
      setAuthStatus("Όρισε τώρα τον νέο κωδικό του λογαριασμού σου.", "success");
    }
  } catch (error) {
    console.error("Cartelonio auth initialization failed:", error);
    setAuthStatus("Η υπηρεσία λογαριασμού δεν είναι προσωρινά διαθέσιμη.", "error");
    const recoverySubmit = authElement("setPasswordForm")?.querySelector('button[type="submit"]');
    if (recoverySubmit) recoverySubmit.disabled = true;
  } finally {
    resolveAuthReady();
  }
}

async function loadUsedTokens() {
  const used = authElement("tokensUsed");
  if (!used) return;
  used.textContent = "—";
  if (!cartelonioDb || !cartelonioSession?.user) return;
  const userId = cartelonioSession.user.id;
  const { data, error } = await cartelonioDb.rpc("get_used_tokens");
  if (cartelonioSession?.user?.id !== userId) return;
  if (error) {
    console.warn("Unable to load token usage:", error);

    return;
  }
  used.textContent = Number(data || 0).toLocaleString("el-GR");

}

function updateVoucherLoginNotice(reset = false) {
  const notice = authElement("tokensVoucherNotice");
  if (!notice) return;
  const signedIn = Boolean(cartelonioSession?.user && !cartelonioSession.user.is_anonymous);
  if (!signedIn) {
    notice.textContent = "Συνδέσου και εισήγαγε τον κωδικό σου για δωρεάν tokens.";
  } else if (reset || notice.textContent.startsWith("Συνδέσου")) {
    notice.textContent = "";
  }
  notice.hidden = !notice.textContent;
}

async function redeemCartelonioVoucher() {
  const button = authElement("tokensRedeem");
  const input = authElement("tokensVoucherCode");
  const notice = authElement("tokensVoucherNotice");
  if (!button || !input || !notice) return;
  notice.hidden = false;
  if (!cartelonioSession?.user || cartelonioSession.user.is_anonymous) {
    notice.textContent = "Συνδέσου σε λογαριασμό για να εξαργυρώσεις κωδικό.";
    return;
  }
  const code = input.value.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,64}$/.test(code)) {
    notice.textContent = "Πληκτρολόγησε έναν έγκυρο κωδικό.";
    return;
  }
  button.disabled = true;
  notice.textContent = "Γίνεται εξαργύρωση…";
  try {
    const { data, error } = await cartelonioDb.rpc("redeem_voucher", { p_code: code });
    if (error) throw error;
    const result = Array.isArray(data) ? data[0] : data;
    input.value = "";
    notice.textContent = `Προστέθηκαν ${Number(result.awarded_tokens).toLocaleString("el-GR")} tokens!`;
    await loadCartelonioProfile();
    await loadUsedTokens();
  } catch (error) {
    const msg = String(error?.message || "");
    const messages = {
      invalid_voucher: "Ο κωδικός δεν είναι έγκυρος ή έχει λήξει.",
      voucher_already_redeemed: "Έχεις ήδη εξαργυρώσει αυτόν τον κωδικό.",
      voucher_exhausted: "Ο κωδικός έχει εξαντληθεί.",
      discount_checkout_not_available: "Ο εκπτωτικός κωδικός θα είναι διαθέσιμος όταν ενεργοποιηθούν οι αγορές.",
      verified_account_required: "Απαιτείται επιβεβαιωμένος λογαριασμός."
    };
    notice.textContent = Object.entries(messages).find(([key]) => msg.includes(key))?.[1] || "Η εξαργύρωση απέτυχε. Δοκίμασε ξανά.";
    console.warn("Voucher redemption failed:", error);
  } finally { button.disabled = false; }
}
authElement("tokensVoucherToggle")?.addEventListener("click", () => {
  const toggle = authElement("tokensVoucherToggle");
  const form = authElement("tokensVoucherForm");
  if (!toggle || !form) return;
  form.hidden = !form.hidden;
  toggle.setAttribute("aria-expanded", String(!form.hidden));
  if (!form.hidden) {
    updateVoucherLoginNotice(true);
    authElement("tokensVoucherCode")?.focus();
  }
});
authElement("tokensRedeem")?.addEventListener("click", redeemCartelonioVoucher);
authElement("tokensVoucherCode")?.addEventListener("keydown", event => {
  if (event.key === "Enter") { event.preventDefault(); redeemCartelonioVoucher(); }
});


/* ================= STRIPE TOKEN PURCHASES ================= */
const CARTELONIO_TOKEN_PACKAGES = Object.freeze({
  starter: { label: "Starter", tokens: 1, price: "€0,99" },
  standard: { label: "Standard", tokens: 5, price: "€3,99" },
  plus: { label: "Plus", tokens: 20, price: "€9,99" },
  pro: { label: "Pro", tokens: 99, price: "€24,99" }
});

function setTokenPurchaseNotice(message, type = "") {
  const notice = authElement("tokensPurchaseNotice");
  if (!notice) return;
  notice.textContent = message;
  notice.className = `tokens-purchase-note${type ? ` is-${type}` : ""}`;
}

function setTokenPackageButtonsDisabled(disabled) {
  document.querySelectorAll("[data-token-package], #tokenCheckoutButton").forEach(button => {
    button.disabled = Boolean(disabled);
  });
}

function showTokenPurchaseToast(message, type = "success") {
  let toast = document.getElementById("tokenPurchaseToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "tokenPurchaseToast";
    toast.className = "token-purchase-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  toast.className = `token-purchase-toast is-${type}`;
  toast.innerHTML = type === "success"
    ? `<span class="token-purchase-toast-icon" aria-hidden="true">✓</span><span><strong>Η αγορά ολοκληρώθηκε!</strong><small>${message}</small></span>`
    : `<span class="token-purchase-toast-icon" aria-hidden="true">!</span><span><strong>Ενημέρωση πληρωμής</strong><small>${message}</small></span>`;

  window.clearTimeout(showTokenPurchaseToast.hideTimer);
  requestAnimationFrame(() => toast.classList.add("is-visible"));
  showTokenPurchaseToast.hideTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4800);
}

async function startTokenCheckout(packageId) {
  const selected = CARTELONIO_TOKEN_PACKAGES[packageId];
  if (!selected) return;

  if (!cartelonioDb || !cartelonioSession?.user || cartelonioSession.user.is_anonymous) {
    setTokenPurchaseNotice("Συνδέσου σε επιβεβαιωμένο λογαριασμό για να αγοράσεις tokens.", "error");
    window.setTimeout(() => {
      closeTokensMenu();
      openAuthModal("login");
    }, 650);
    return;
  }

  setTokenPackageButtonsDisabled(true);
  setTokenPurchaseNotice(`Δημιουργούμε ασφαλή πληρωμή για ${selected.tokens} tokens…`);

  try {
    const { data, error } = await cartelonioDb.functions.invoke("create-checkout", {
      body: { packageId }
    });
    if (error) throw error;
    const checkoutUrl = data?.checkoutUrl;
    if (!checkoutUrl || !/^https:\/\//i.test(checkoutUrl)) throw new Error("checkout_url_missing");
    setTokenPurchaseNotice("Μεταφορά στο ασφαλές Stripe Checkout…", "success");
    await Promise.race([portalTrack("checkout"),new Promise(r=>setTimeout(r,500))]);
    window.location.assign(checkoutUrl);
  } catch (error) {
    console.error("Token checkout failed:", error);
    const message = String(error?.message || "");
    setTokenPurchaseNotice(
      message.includes("verified_account_required")
        ? "Απαιτείται επιβεβαιωμένος λογαριασμός."
        : "Δεν ήταν δυνατή η έναρξη πληρωμής. Δοκίμασε ξανά.",
      "error"
    );
    setTokenPackageButtonsDisabled(false);
  }
}

async function handleTokenPaymentReturn() {
  const url = new URL(window.location.href);
  const payment = url.searchParams.get("payment");
  if (!["success", "cancelled"].includes(payment)) return;
  const sessionId = url.searchParams.get("session_id");
  url.searchParams.delete("payment");
  url.searchParams.delete("session_id");
  window.history.replaceState(window.history.state, document.title, `${url.pathname}${url.search}${url.hash}`);
  const dialog = authElement("purchaseReturnDialog");
  if (!dialog) return;
  const title = authElement("purchaseReturnTitle"), message = authElement("purchaseReturnMessage");
  const icon = authElement("purchaseReturnIcon"), thanks = authElement("purchaseReturnThanks");
  const retry = authElement("purchaseReturnRetry"), proceed = authElement("purchaseReturnContinue");
  let checking = false;
  function state(heading, text, symbol, success = false) {
    title.textContent = heading;
    message.textContent = text;
    icon.textContent = symbol;
    thanks.hidden = !success;
    dialog.classList.toggle("is-success", success);
  }
  proceed.onclick = async () => {
    dialog.close();
    if(await restorePendingEstimate().catch(()=>false))return;
    document.getElementById("calcForm")?.scrollIntoView({behavior:"smooth",block:"start"});
  };
  dialog.addEventListener("close", () => {
    window.dispatchEvent(new Event("cartelonio:onboarding-finished"));
  }, {once:true});
  dialog.showModal();
  if (payment === "cancelled") {
    state("Η αγορά δεν ολοκληρώθηκε", "Η διαδικασία πληρωμής ακυρώθηκε. Μπορείς να δοκιμάσεις ξανά από την αγορά tokens.", "↩");
    return;
  }
  async function checkPurchase() {
    if (checking) return;
    checking = true;
    retry.hidden = true;
    state("Επιβεβαιώνουμε την αγορά σου…", "Περιμένουμε την επιβεβαίωση της πίστωσης των tokens.", "…");
    try {
      await cartelonioAuthReady;
      if (!cartelonioSession?.user || !cartelonioDb || !sessionId) throw new Error("purchase_verification_unavailable");
      for (let attempt = 0; attempt < 12 && dialog.open; attempt++) {
        const {data,error} = await cartelonioDb.functions.invoke("purchase-status", {body:{sessionId}});
        if (error) throw error;
        if (data?.credited === true && Number.isInteger(data.tokens) && data.tokens > 0) {
          const amount = data.tokens.toLocaleString("el-GR");
          state("Η αγορά ολοκληρώθηκε!", data.tokens === 1 ? "Προστέθηκε 1 token στον λογαριασμό σου." : `Προστέθηκαν ${amount} tokens στον λογαριασμό σου.`, "✓", true);
          await loadCartelonioProfile();
          return;
        }
        if (["failed", "expired"].includes(data?.status)) {
          state("Η αγορά δεν έχει επιβεβαιωθεί", "Δεν έχει επιβεβαιωθεί πίστωση tokens για αυτή την αγορά. Έλεγξε την πληρωμή πριν δοκιμάσεις ξανά.", "!");
          return;
        }
        if (attempt < 11) await new Promise(resolve => window.setTimeout(resolve,1000));
      }
      if (dialog.open) {
        state("Η επιβεβαίωση καθυστερεί", "Δεν έχει επιβεβαιωθεί ακόμη η πίστωση των tokens. Έλεγξε ξανά σε λίγο — δεν χρειάζεται να επαναλάβεις την αγορά.", "…");
        retry.hidden = false;
      }
    } catch (error) {
      if (dialog.open) {
        state("Δεν μπορέσαμε να επιβεβαιώσουμε την αγορά", "Έλεγξε ότι είσαι συνδεδεμένος στον λογαριασμό της αγοράς και δοκίμασε ξανά. Δεν χρειάζεται να επαναλάβεις την πληρωμή.", "!");
        retry.hidden = false;
      }
      console.warn("Purchase confirmation unavailable",error);
    } finally { checking = false; }
  }
  retry.onclick = checkPurchase;
  await checkPurchase();
}

authElement("tokensPurchaseToggle")?.addEventListener("click", () => {
  const toggle = authElement("tokensPurchaseToggle");
  const panel = authElement("tokensPurchasePanel");
  if (!toggle || !panel) return;
  panel.hidden = !panel.hidden;
  toggle.setAttribute("aria-expanded", String(!panel.hidden));
});

function updateTokenCheckoutSelection() {
  const selectedInput = document.querySelector('input[name="tokenPackage"]:checked');
  const button = authElement("tokenCheckoutButton");
  const selected = CARTELONIO_TOKEN_PACKAGES[selectedInput?.value];
  if (!button) return;
  if (!selected) {
    button.disabled = true;
    button.textContent = "Επίλεξε πακέτο";
    return;
  }
  button.disabled = false;
  const price = selected.price.replace("€", "").trim();
  button.textContent = `Συνέχεια με ${selected.label} · ${price} €`;
}

document.querySelectorAll('input[name="tokenPackage"]').forEach(input => {
  input.addEventListener("change", updateTokenCheckoutSelection);
});
authElement("tokenCheckoutButton")?.addEventListener("click", () => {
  const selected = document.querySelector('input[name="tokenPackage"]:checked');
  if (selected) startTokenCheckout(selected.value);
});
updateTokenCheckoutSelection();

window.setTimeout(handleTokenPaymentReturn, 0);

function closeTokensMenu() {
  const menu = authElement("tokensMenu");
  if (menu) menu.hidden = true;
  authElement("tokenBadge")?.setAttribute("aria-expanded", "false");
}
function openTokensMenu() {
  closeAuthModal();
  const menu = authElement("tokensMenu");
  if (!menu) return;
  menu.hidden = false;
  authElement("tokenBadge")?.setAttribute("aria-expanded", "true");
  loadUsedTokens();
}
authElement("tokenBadge")?.addEventListener("click", () => {
  if (authElement("tokensMenu")?.hidden) openTokensMenu();
  else closeTokensMenu();
});
authElement("tokensClose")?.addEventListener("click", closeTokensMenu);
authElement("accountButton")?.addEventListener("click", () => {
  if (!authElement("authModal")?.hidden) closeAuthModal();
  else openAuthModal();
});
document.addEventListener("pointerdown", event => {
  const controls = authElement("accountControls");
  if (controls && !controls.contains(event.target)) { closeAuthModal(); closeTokensMenu(); }
});
authElement("authClose")?.addEventListener("click", closeAuthModal);
authElement("authModal")?.addEventListener("click", event => {
  if (event.target === authElement("authModal")) closeAuthModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { if (!authElement("authModal")?.hidden) closeAuthModal(); closeTokensMenu(); }
});

document.querySelectorAll("[data-auth-view]").forEach(button => {
  button.addEventListener("click", () => {
    setAuthStatus();
    showAuthView(button.dataset.authView);
  });
});

authElement("signupForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  if (cartelonioSignupBusy || localStorage.getItem(CARTELONIO_SIGNUP_PENDING_KEY)) return;
  const email = authElement("signupEmail").value.trim();
  const password = authElement("signupPassword").value;
  const confirmation = authElement("signupPasswordConfirm").value;
  const submit = authElement("signupForm").querySelector('button[type="submit"]');
  if (password.length < 8) {
    setAuthStatus("Ο κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες.", "error");
    return;
  }
  if (password !== confirmation) {
    setAuthStatus("Οι δύο κωδικοί δεν ταιριάζουν.", "error");
    return;
  }
  cartelonioSignupBusy = true;
  const originalLabel = submit?.textContent;
  try {
    if (submit) { submit.disabled = true; submit.textContent = "Γίνεται εγγραφή…"; }
    setAuthStatus("Γίνεται εγγραφή και αποστολή email…");
    await cartelonioAuthReady;
    if (!cartelonioSession?.user?.is_anonymous) {
      throw new Error("Έχεις ήδη λογαριασμό. Συνδέσου ή χρησιμοποίησε την επαναφορά κωδικού.");
    }
    await attachPendingReferral();
    await saveSignupMarketingPreference();
    // Preserve the anonymous user's ID and tokens. Never retry the password
    // update after a successful response: Supabase may treat it as a password change.
    const { error } = await cartelonioDb.auth.updateUser(
      { email, password },
      { emailRedirectTo: new URL("calculator.html?account=verified",location.href).href }
    );
    if (error) throw error;
    clearPendingReferral();
    localStorage.setItem(CARTELONIO_SIGNUP_PENDING_KEY, email);
    localStorage.removeItem("cartelonio_pending_password_setup");
    authElement("signupPassword").value = "";
    authElement("signupPasswordConfirm").value = "";
    showSignupPending(email);
  } catch (error) {
    console.error("Cartelonio signup failed:", error);
    setAuthStatus(error.message || "Η εγγραφή δεν ολοκληρώθηκε. Δοκίμασε ξανά.", "error");
  } finally {
    cartelonioSignupBusy = false;
    if (submit) { submit.disabled = false; submit.textContent = originalLabel; }
  }
});

authElement("signupPendingLogin")?.addEventListener("click", () => {
  clearSignupPending();
  showAuthView("login");
  setAuthStatus("Αφού επιβεβαιώσεις το email σου, συνδέσου με τον κωδικό σου.");
});

authElement("loginForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  const email = authElement("loginEmail").value.trim();
  const password = authElement("loginPassword").value;
  const submit = event.submitter;
  try {
    submit.disabled = true;
    setAuthStatus("Σύνδεση…");
    if (cartelonioSession?.user?.is_anonymous) await cartelonioDb.auth.signOut();
    const { data, error } = await cartelonioDb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    cartelonioSession = data.session;
    await loadCartelonioProfile();
    showAuthView("user");
    setAuthStatus("Συνδέθηκες επιτυχώς.", "success");
  } catch (error) {
    setAuthStatus("Λανθασμένο email ή κωδικός.", "error");
    if (!cartelonioSession) await ensureCartelonioSession().catch(() => {});
  } finally {
    submit.disabled = false;
  }
});

authElement("setPasswordForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  const password = authElement("newPassword").value;
  const confirmation = authElement("confirmPassword").value;
  const submit = event.submitter;
  if (password !== confirmation) {
    setAuthStatus("Οι δύο κωδικοί δεν ταιριάζουν.", "error");
    return;
  }
  try {
    submit.disabled = true;
    const { data: { session: activeSession } } = await cartelonioDb.auth.getSession();
    if (!activeSession?.user || activeSession.user.is_anonymous) {
      throw new Error("Ο σύνδεσμος επαναφοράς δεν είναι πλέον έγκυρος. Ζήτησε νέο email επαναφοράς.");
    }
    const { error } = await cartelonioDb.auth.updateUser({ password });
    if (error) throw error;
    cartelonioRecoveryReturn = false;
    localStorage.removeItem("cartelonio_pending_password_setup");
    await loadCartelonioProfile();
    showAuthView("user");
    setAuthStatus("Ο λογαριασμός σου είναι έτοιμος.", "success");
    history.replaceState({}, document.title, location.pathname);
  } catch (error) {
    setAuthStatus(error.message || "Ο κωδικός δεν αποθηκεύτηκε.", "error");
  } finally {
    submit.disabled = false;
  }
});

authElement("forgotPasswordBtn")?.addEventListener("click", async () => {
  const email = authElement("loginEmail").value.trim();
  if (!email) {
    setAuthStatus("Γράψε πρώτα το email σου.", "error");
    return;
  }
  const { error } = await cartelonioDb.auth.resetPasswordForEmail(email, {
    redirectTo: new URL("calculator.html?account=recovery",location.href).href,
  });
  setAuthStatus(
    error ? (error.message || "Δεν στάλθηκε το email.") : "Σου στείλαμε email επαναφοράς κωδικού.",
    error ? "error" : "success"
  );
});

authElement("logoutBtn")?.addEventListener("click", async event => {
  event.currentTarget.disabled = true;
  await cartelonioDb.auth.signOut();
  cartelonioSession = null;
  cartelonioProfile = null;
  await ensureCartelonioSession().catch(() => {});
  closeAuthModal();
  event.currentTarget.disabled = false;
});

initializeCartelonioAuth();


/* ================= PERSONAL CALCULATION HISTORY ================= */
const HISTORY_PAGE_SIZE = 20;
let historyPage = 0;
let historyBusy = false;
let historyImageCache = new Map();
let historyRecords = [];
let historyVisible = HISTORY_PAGE_SIZE;
let historyFilter = 'all';
let historySearchTerm = '';
let historySortMode = 'newest';
const historyNormalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('el-GR');
function historyFilteredRecords(){
 const items = historyRecords.filter(r => (historyFilter !== 'favorites' || r.is_favorite) && (!historySearchTerm || historyNormalize([r.brand,r.model,r.edition,r.year,r.variant_name,r.body_type,r.powertrain].join(' ')).includes(historySearchTerm)));
 const modes={newest:(a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at),oldest:(a,b)=>Date.parse(a.created_at)-Date.parse(b.created_at),year_desc:(a,b)=>Number(b.year||0)-Number(a.year||0),year_asc:(a,b)=>Number(a.year||0)-Number(b.year||0),tax_desc:(a,b)=>Number(b.total_tax||0)-Number(a.total_tax||0),tax_asc:(a,b)=>Number(a.total_tax||0)-Number(b.total_tax||0)};
 return items.sort(modes[historySortMode]||modes.newest);
}
function historyRenderList(){
 const list=historyEl('historyList');if(!list)return;
 const items=historyFilteredRecords();list.replaceChildren();
 items.slice(0,historyVisible).forEach(record=>{const card=renderHistoryRecord(record);list.append(card);const img=card.querySelector('.history-car-image');if(img)void historyImage(record,img);});
 historyEl('historyMore').hidden=items.length<=historyVisible;
 historyEl('historyAllCount').textContent=`(${historyRecords.length})`;
 historyEl('historyFavoriteCount').textContent=`(${historyRecords.filter(r=>r.is_favorite).length})`;
 historyStatus(items.length?'':historyRecords.length?'Δεν βρέθηκαν υπολογισμοί για τα επιλεγμένα φίλτρα.':'Δεν υπάρχουν ακόμη αποθηκευμένοι υπολογισμοί.');
}

const historyEl = id => document.getElementById(id);
const historyEuro = value => Number(value).toLocaleString('el-GR',{minimumFractionDigits:2,maximumFractionDigits:2});
const historyNumber = value => Number(value).toLocaleString('el-GR');
function historyStatus(message) { const el=historyEl('historyMessage'); if(el) el.textContent=message || ''; }
function historyNode(tag, cls, value) { const el=document.createElement(tag); if(cls) el.className=cls; if(value != null) el.textContent=String(value); return el; }
function historyField(parent,label,value){const el=historyNode('div','history-field');el.append(historyNode('span','',label),historyNode('strong','',value == null || value === '' ? '—' : value));parent.append(el);}
function historySignedIn(){return Boolean(cartelonioSession?.user && !cartelonioSession.user.is_anonymous);}
function historySelection(){
 const get=id=>historyEl(id)?.value || '';
 const brand=get('brandSelect'),year=get('yearSelect'),model=get('modelSelect');
 const editionIndex=get('versionSelect'),variantIndex=get('colorSelect');
 const ed=currentDataset?.models?.[model]?.editions?.[Number(editionIndex)];
 return {brand,year,model,edition:editionIndex !== '' ? ed?.name || '' : '',edition_index:editionIndex,variant_index:variantIndex,
  variant_name:variantIndex !== '' ? ed?.variants?.[Number(variantIndex)]?.color || '' : '',
  extras_indices:[...document.querySelectorAll('.extras-option input:checked')].map(input=>Number(input.value))};
}
// Store the exact selected image URL/path, not a reconstructed brand/model guess.
// Only store images which have actually loaded in the configurator.
function historyCurrentImagePath(){
 // Resolve the image from the exact currently selected edition/model. This
 // does not depend on whether the browser has finished downloading the PNG.
 const selection=historySelection();
 const model=currentDataset?.models?.[selection.model];
 const edition=selection.edition_index !== '' ? model?.editions?.[Number(selection.edition_index)] : null;
 const raw=edition?.image || model?.image;
 if(raw && selection.brand){
  const value=String(raw).trim();
  if(value && !/^(?:data:|blob:|javascript:)/i.test(value)){
   return /^(https?:)?\/\//i.test(value)||value.startsWith('/')||value.startsWith('./')||value.startsWith('../')||value.includes('/')
    ? value : `images/cars/${slugifyBrand(selection.brand)}/${value}`;
  }
 }
 // Fallback for images supplied by the external search, but never capture
 // an old car's image while a new selection is still loading.
 const img=historyEl('carImage');
 if(!img || !img.complete || !img.naturalWidth || img.classList.contains('image-unavailable') || img.classList.contains('is-changing')) return null;
 const src=img.getAttribute('src')?.trim();
 return src && !/^(?:data:|blob:|javascript:)/i.test(src) ? src : null;
}
// Calculation history is written atomically by the secure backend.
// Always resolve saved image paths against the site root, not the current
// page URL (which may change with routes, refreshes or browser navigation).
function historyImageUrl(path){
 if(typeof path !== 'string' || !path.trim()) return null;
 const value=cartelonioPublicAssetUrl(path.trim().replace(/\\/g,'/'));
 if(/^(?:data:|blob:|javascript:)/i.test(value)) return null;
 try {
  const url=/^https?:\/\//i.test(value) ? new URL(value) :
   new URL(value.replace(/^(?:\.\/)+/, '').replace(/^\/+/, ''), window.location.origin + '/');
  return ['http:','https:'].includes(url.protocol) ? url.href : null;
 }catch{return null;}
}
function historySetImage(img,path,onFailure){
 const url=historyImageUrl(path);
 if(!url){if(onFailure)onFailure();return;}
 const fallback=img.nextElementSibling;
 img.loading='eager';
 img.decoding='async';
 img.onload=()=>{
  if(img.naturalWidth>0){img.classList.add('is-loaded');if(fallback)fallback.hidden=true;}
 };
 img.onerror=()=>{
  img.classList.remove('is-loaded');img.removeAttribute('src');
  if(fallback)fallback.hidden=false;
  console.warn('History image failed:',url);
  if(onFailure)onFailure();
 };
 img.src=url;
 if(img.complete && img.naturalWidth>0)img.onload();
}
async function historyCatalogImage(record,img){
 // Recover legacy/broken image paths from the exact catalogue edition.
 const source=DATA_SOURCES[record.brand]?.[String(record.year)];
 if(!source || !record.model)return;
 const catalogUrl=`${CARTELONIO_API_BASE}/catalog?brand=${encodeURIComponent(source.slug)}&year=${encodeURIComponent(source.year)}`;
 try{
  if(!historyImageCache.has(catalogUrl)){
   const response=await fetch(catalogUrl,{cache:'no-store'});
   if(!response.ok)throw new Error('catalogue unavailable');
   historyImageCache.set(catalogUrl,await response.json());
  }
  const models=historyImageCache.get(catalogUrl)?.models;
  const model=models?.[record.model] || Object.entries(models||{}).find(([name])=>historyNormalize(name)===historyNormalize(record.model))?.[1];
  if(!model)return;
  const editions=model.editions||[];
  const index=record.edition_index === null || record.edition_index === undefined || record.edition_index === '' ? NaN : Number(record.edition_index);
  const edition=editions.find(ed=>ed.name===record.edition) || (Number.isInteger(index)?editions[index]:null);
  const raw=edition?.image || model.image;
  if(!raw)return;
  const value=String(raw).trim();
  const path=/^(https?:)?\/\//i.test(value)||value.startsWith('/')||value.startsWith('./')||value.startsWith('../')||value.includes('/')?value:`images/cars/${slugifyBrand(record.brand)}/${value}`;
  historySetImage(img,path);
 }catch(err){console.warn('History image unavailable:',err);}
}
async function historyImage(record,img){
 if(record.image_path){
  // A saved path may be stale or point to a missing file; do not stop there.
  historySetImage(img,record.image_path,()=>{void historyCatalogImage(record,img);});
  return;
 }
 await historyCatalogImage(record,img);
}
function renderHistoryDashboard(record) {
 const unpack=value=>{if(!value)return {};if(typeof value==="string"){try{return JSON.parse(value);}catch(_){return {};}}return typeof value==="object"?value:{};};
 const stored=unpack(record.calculation_result||record.result_json||record.result);
 const saved=stored.result||stored;
 const number=value=>value==null||value===""||!Number.isFinite(Number(value))?null:Number(value);
 const r={totalTax:number(record.total_tax??saved.totalTax),registrationTax:number(record.registration_tax??saved.registrationTax),environmentalFee:number(record.environmental_fee??saved.environmentalFee),finalPrice:number(record.taxable_value??saved.finalPrice),exactMonths:number(record.exact_months??record.age_months??saved.exactMonths),exactYears:number(record.exact_years??saved.exactYears),yearDep:number(record.year_dep??saved.yearDep),totalDep:number(record.total_dep??record.depreciation_rate??saved.totalDep)};
 const v={ltpf:number(record.ltpf),co2:number(record.co2),input_provenance:unpack(record.input_provenance || unpack(record.calculation_breakdown).provenance || stored.vehicle?.input_provenance)};
 if(r.totalDep==null&&v.ltpf>0&&r.finalPrice!=null)r.totalDep=1-r.finalPrice/v.ltpf;
 const isManual=record.input_mode==="manual"||stored.inputMode==="manual"||record.brand==="Χειροκίνητη εισαγωγή"||(!record.brand&&!record.model);
 const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const eur=value=>value==null?"—":historyEuro(value);
 const pct=value=>value==null?"—":`${(Number(value)*100).toLocaleString("el-GR",{maximumFractionDigits:1})}%`;
 const dateEl=value=>{if(!value)return "—";const date=String(value).slice(0,10).split("-");return date.length===3?date.reverse().join("/"):esc(value);};
 const firstRegistration=record.first_registration||"",importDate=record.import_date||"",mileageRaw=record.mileage;
 const technicalCategory=typeof record.body_type === "string" ? record.body_type : "—";
 const savedEuroProfile=v.input_provenance?.euroResolution||stored.euroProfile;
 const technicalEuro=savedEuroProfile?.label?savedEuroProfile.label+(savedEuroProfile.isEstimate?" (εκτίμηση)":""):window.CartelonioEuro.label(record.euro_class,true),technicalPowertrain=({electric:"Αμιγώς ηλεκτρικό",hybrid:"Υβριδικό",conventional:"Συμβατικό",ice:"Συμβατικό",hydrogen:"Υδρογόνο"})[record.powertrain]||record.powertrain||"—";
 const co2Display=v.co2==null?"—":historyNumber(v.co2),mileageDisplay=record.mileage==null?"—":historyNumber(record.mileage),envFee=r.environmentalFee;
 const logo=getBrandLogo(record.brand)?cartelonioPublicAssetUrl(getBrandLogo(record.brand)):"";
 const edition=cleanEditionDisplayName(record.edition,record.brand,record.model);
 const vehicleResultCard=isManual?"":`<article class="result-vehicle-card"><div class="result-vehicle-badge">${record.is_example?"Παράδειγμα υπολογισμού":"Αποθηκευμένος υπολογισμός"}</div><div class="result-vehicle-head">${logo?`<img class="result-vehicle-logo" data-brand-logo="${esc(record.brand)}" src="${esc(logo)}" alt="">`:""}<div><strong>${esc([record.brand,record.model].filter(Boolean).join(" "))}</strong><span>${esc(edition)}${record.year?` · ${esc(record.year)}`:""}</span></div></div><div class="result-vehicle-image-wrap"><img class="history-result-car-image" alt="${esc([record.brand,record.model].filter(Boolean).join(" "))}" hidden></div>${resultVehicleFacts(technicalCategory,technicalPowertrain,mileageDisplay,dateEl(firstRegistration))}</article>`;
 const breakdown=record.calculation_breakdown||record.calculationBreakdown||stored.calculationBreakdown||stored.calculation_breakdown;
 return renderCalculationDashboard({r,v,isManual,vehicleResultCard,ltpfLabel:window.CartelonioPriceSource.label(v,"Αποθηκευμένη ΛΤΠΦ"),provenanceNote:window.CartelonioPriceSource.isReference(v)?window.CartelonioPriceSource.note(v):record.is_example?"Τυχαίο παράδειγμα με στοιχεία καταλόγου και ενδεικτική πρώτη άδεια/χιλιόμετρα. Δεν χρεώθηκαν tokens.":"Στοιχεία και ποσά από τον αποθηκευμένο υπολογισμό.",firstRegistration,importDate,mileageRaw,technicalCategory,technicalEuro,technicalPowertrain,co2Display,mileageDisplay,envFee,eur,pct,esc,dateEl,calculationBreakdown:breakdown?unpack(breakdown):null});
}
function renderHistoryRecord(record){
 const displayHistoryEdition=cleanEditionDisplayName(record.edition,record.brand,record.model);
 const article=historyNode('article','history-entry');
 const head=historyNode('div','history-entry-head');
 const visual=historyNode('div','history-visual');
 const img=historyNode('img','history-car-image');img.alt='';img.loading='eager';
 visual.append(img,historyNode('span','history-car-fallback',(record.brand||'')+' '+(record.model||'')));
 const main=historyNode('div','history-entry-main');
 const titleRow=historyNode('div','history-title-row');
 const logoPath=getBrandLogo(record.brand);
 if(logoPath){const logo=historyNode('img','history-brand-logo');setBrandLogoElement(logo, record.brand);logo.alt='';logo.loading='lazy';logo.onerror=()=>logo.remove();titleRow.append(logo);}
 titleRow.append(historyNode('strong','history-car-name',[record.brand,record.model].filter(Boolean).join(' ') || 'Χειροκίνητη εισαγωγή'));
 main.append(titleRow,
  historyNode('span','history-car-version',[record.year,displayHistoryEdition].filter(Boolean).join(' · ')),
  historyNode('span','history-entry-date',new Date(record.created_at).toLocaleString('el-GR',{dateStyle:'medium',timeStyle:'short'})));
 const money=historyNode('div','history-entry-money');
 money.append(historyNode('small','', 'Τέλος ταξινόμησης'),historyNode('strong','', '€'+historyEuro(record.total_tax)),
  historyNode('small','history-ltpf',(window.CartelonioPriceSource.label(record,'ΛΤΠΦ')+' €')+historyEuro(record.ltpf)));
 head.append(visual,main,money);article.append(head);
 const favorite=historyNode('button','history-favorite',record.is_favorite?'★':'☆');favorite.type='button';favorite.title=record.is_favorite?'Αφαίρεση από αγαπημένα':'Προσθήκη στα αγαπημένα';favorite.setAttribute('aria-label',favorite.title);favorite.setAttribute('aria-pressed',String(Boolean(record.is_favorite)));
 favorite.addEventListener('click',async()=>{if(favorite.disabled)return;favorite.disabled=true;const next=!Boolean(record.is_favorite);try{const {data,error}=await cartelonioDb.from('calculation_history').update({is_favorite:next}).eq('id',record.id).eq('user_id',cartelonioSession.user.id).select('id,is_favorite').maybeSingle();if(error)throw error;if(!data)throw new Error('Η ενημέρωση δεν αποθηκεύτηκε. Έλεγξε τα δικαιώματα RLS.');record.is_favorite=data.is_favorite;historyRenderList();}catch(error){console.warn('Favorite update failed',error);historyStatus('Δεν αποθηκεύτηκε το αγαπημένο. Έλεγξε ότι εκτέλεσες το νέο SQL.');favorite.disabled=false;}});
 if (!record.is_example) main.append(favorite);
 const restore=historyNode('button','history-action history-restore','↻ Επαναφορά στοιχείων');restore.type='button';
 const remove=historyNode('button','history-action history-delete','Διαγραφή');remove.type='button';
 const expanded=historyNode('div','history-expanded');expanded.hidden=true;
 const dashboard=historyNode('div','history-result-view');
 dashboard.innerHTML=renderHistoryDashboard(record);
 initResultBreakdownTabs(dashboard);
 const actions=historyNode('div','history-entry-actions');actions.append(restore,remove);
 expanded.append(dashboard);if (!record.is_example) expanded.append(actions);article.append(expanded);
 const chevron=historyNode('span','history-entry-chevron','›');chevron.setAttribute('aria-hidden','true');head.append(chevron);
 head.classList.add('history-entry-trigger');head.setAttribute('role','button');head.tabIndex=0;
 head.setAttribute('aria-expanded','false');head.setAttribute('aria-label','Λεπτομέρειες υπολογισμού: '+[record.brand,record.model].filter(Boolean).join(' '));
 const toggleDetails=()=>{expanded.hidden=!expanded.hidden;head.setAttribute('aria-expanded',String(!expanded.hidden));article.classList.toggle('is-expanded',!expanded.hidden);if(!expanded.hidden&&!dashboard.dataset.imageLoaded){dashboard.dataset.imageLoaded='true';const image=dashboard.querySelector('.history-result-car-image');if(image){image.hidden=false;void historyImage(record,image);}}};
 head.addEventListener('click',event=>{if(event.target.closest('button'))return;toggleDetails();});
 head.addEventListener('keydown',event=>{if(event.target!==head)return;if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleDetails();}});
 restore.addEventListener('click',async()=>{restore.disabled=true;try{await restoreHistoryRecord(record);closeHistory();}catch(err){historyStatus('Δεν ήταν δυνατή η επαναφορά των στοιχείων.');console.warn(err);}finally{restore.disabled=false;}});
 remove.addEventListener('click',async()=>{if(!confirm('Να διαγραφεί οριστικά αυτός ο υπολογισμός;'))return;remove.disabled=true;
  const {error}=await cartelonioDb.from('calculation_history').delete().eq('id',record.id).eq('user_id',cartelonioSession.user.id);
  if(error){historyStatus('Η διαγραφή απέτυχε.');remove.disabled=false;}else{historyRecords=historyRecords.filter(item=>item.id!==record.id);historyRenderList();}});
 return article;
}
async function loadHistory(reset=false){
 if(historyBusy || !historySignedIn())return;
 historyBusy=true;const more=historyEl('historyMore');more.disabled=true;
 if(reset){historyVisible=HISTORY_PAGE_SIZE;historyRecords=[];historyEl('historyList').replaceChildren();}
 historyStatus('Φόρτωση ιστορικού…');
 try{
  // Fetch every page so searching, sorting and favorites apply to the entire history.
  const batchSize=500;let offset=0;const rows=[];
  while(true){
   const {data,error}=await cartelonioDb.from('calculation_history').select('*').eq('user_id',cartelonioSession.user.id).order('created_at',{ascending:false}).range(offset,offset+batchSize-1);
   if(error)throw error;
   rows.push(...data);offset+=data.length;
   if(data.length<batchSize)break;
  }
  historyRecords=rows;historyRenderList();
  document.dispatchEvent(new Event('cartelonio:history-loaded'));
 }catch(error){console.warn('History loading failed:',error);historyStatus('Δεν ήταν δυνατή η φόρτωση του ιστορικού.');}
 finally{historyBusy=false;more.disabled=false;}
}
function closeHistory(){historyEl('historyOverlay').hidden=true;document.body.classList.remove('history-open');}
function openHistory(){if(!historySignedIn())return;closeAuthModal();historyEl('historyOverlay').hidden=false;document.body.classList.add('history-open');void loadHistory(true);}
function setHistoryInput(id,value){const el=historyEl(id);if(el && value != null){el.value=String(value);el.dispatchEvent(new Event('change',{bubbles:true}));}}
function historyCatalogueMatch(dataset,record){
 const normalize=value=>String(value||'').replace(/\s*·\s*[0-9a-f]{8}$/i,'').trim();
 let provenance=record.input_provenance||{};if(typeof provenance==='string'){try{provenance=JSON.parse(provenance);}catch{provenance={};}}
 const candidates=[];
 for(const [model,obj] of Object.entries(dataset?.models||{}))obj.editions.forEach((edition,index)=>{
  if([edition.name,...(edition.nameAliases||[])].some(name=>normalize(name)===normalize(record.edition)))candidates.push({model,index,edition});
 });
 const code=provenance.catalogueIdentity?.factoryCode;
 let pool=code?candidates.filter(x=>x.edition.code===code):candidates;
 if(!pool.length&&code)return null;
 const modelAlias=record.brand==='Polestar'?String(record.model).replace(/^Polestar\s+/,''):record.brand==='Morgan'&&record.model==='Plus Six Touring'?'Plus Six':record.model;
 const sameModel=pool.filter(x=>x.model===modelAlias);if(sameModel.length)pool=sameModel;
 const date=provenance.priceSource?.date;if(date){const period=pool.filter(x=>x.edition.priceSource?.date===date);if(period.length)pool=period;}
 return pool.length===1?pool[0]:null;
}
async function restoreHistoryRecord(record){
 const brand=historyEl('brandSelect');
 if(record.brand && DATA_SOURCES[record.brand]?.[String(record.year)]){
  brand.value=record.brand;brand.dispatchEvent(new Event('change',{bubbles:true}));
  setBrandUI(record.brand);
  setHistoryInput('yearSelect',record.year);
  await loadDatasetForSelection();
  const restoredEdition=historyCatalogueMatch(currentDataset,record);
  if(restoredEdition){
   setHistoryInput('modelSelect',restoredEdition.model);populateVersions();
   const editionOptions=[...historyEl('versionSelect').options];
   const editionValue=String(restoredEdition.index);
   if(editionOptions.some(opt=>opt.value===String(editionValue))){
    setHistoryInput('versionSelect',editionValue);populateColors();
    const variantOptions=[...historyEl('colorSelect').options];
    const matchVariant=variantOptions.find(opt=>opt.textContent.trim()===record.variant_name);
    const variantValue=matchVariant?.value ?? '';
    if(variantOptions.some(opt=>opt.value===String(variantValue))){setHistoryInput('colorSelect',variantValue);autoFillCarData();}
    (record.extras_indices||[]).forEach(index=>{const checkbox=document.querySelector(`.extras-option input[value="${index}"]`);if(checkbox && !checkbox.checked){checkbox.checked=true;checkbox.dispatchEvent(new Event('change',{bubbles:true}));}});
   }
  }
 }
 // Preserve the historical price, even if current catalogues or extras have changed.
 setHistoryInput('price',historyEuro(record.ltpf));formatPriceField();
 setHistoryInput('category',record.body_type);setHistoryInput('co2',record.co2);setHistoryInput('mileage',record.mileage);
 setHistoryInput('euroClass',record.euro_class);setHistoryInput('powertrain',record.powertrain);
 if(record.first_registration){const [year,month,day]=record.first_registration.split('-');setHistoryInput('firstRegYear',year);setHistoryInput('firstRegMonth',String(Number(month)));setHistoryInput('firstRegDay',String(Number(day)));syncFirstRegistrationDate();}
 setHistoryInput('importDate',record.import_date);
 setRegistrationTaxMiniResult(null);historyEl('results').innerHTML='<p>Τα στοιχεία επαναφέρθηκαν. Πάτησε «Υπολόγισε» για νέο υπολογισμό (χρησιμοποιεί token).</p>';
 updateCarSummary();window.CartelonioPriceSource.preview(record);historyEl('calcForm')?.scrollIntoView({behavior:'smooth',block:'start'});
}
historyEl('openHistoryBtn')?.addEventListener('click',openHistory);
historyEl('historyClose')?.addEventListener('click',closeHistory);
historyEl('historyOverlay')?.addEventListener('click',event=>{if(event.target===historyEl('historyOverlay'))closeHistory();});
historyEl('historyMore')?.addEventListener('click',()=>{historyVisible+=HISTORY_PAGE_SIZE;historyRenderList();});
document.querySelectorAll('[data-history-filter]').forEach(button=>button.addEventListener('click',()=>{historyFilter=button.dataset.historyFilter;historyVisible=HISTORY_PAGE_SIZE;document.querySelectorAll('[data-history-filter]').forEach(b=>{b.classList.toggle('is-active',b===button);b.setAttribute('aria-pressed',String(b===button));});historyRenderList();}));
historyEl('historySort')?.addEventListener('change',event=>{historySortMode=event.target.value;historyVisible=HISTORY_PAGE_SIZE;historyRenderList();});
// Finder-inspired compact controls: preserve existing search/sort logic.
function historyToggleTool(name){const panel=historyEl(name+'Panel'),button=historyEl(name+'Toggle');if(!panel||!button)return;const opening=panel.hidden;['historySort','historySearch'].forEach(id=>{const p=historyEl(id+'Panel'),b=historyEl(id+'Toggle');if(p)p.hidden=true;if(b)b.setAttribute('aria-expanded','false');});panel.hidden=!opening;button.setAttribute('aria-expanded',String(opening));if(opening&&name==='historySearch')historyEl('historySearch')?.focus();}
['historySort','historySearch'].forEach(name=>historyEl(name+'Toggle')?.addEventListener('click',()=>historyToggleTool(name)));
document.addEventListener('click',event=>{if(!event.target.closest('.history-tools'))['historySort','historySearch'].forEach(name=>{const p=historyEl(name+'Panel'),b=historyEl(name+'Toggle');if(p)p.hidden=true;if(b)b.setAttribute('aria-expanded','false');});});

historyEl('historySearch')?.addEventListener('input',event=>{historySearchTerm=historyNormalize(event.target.value.trim());historyVisible=HISTORY_PAGE_SIZE;historyRenderList();});
document.addEventListener('keydown',event=>{if(event.key==='Escape' && !historyEl('historyOverlay')?.hidden)closeHistory();});

/* WELCOME5 — one display per browser profile, after onboarding. */
(function initWelcome5(){
  const modal = document.getElementById('welcome5Overlay');
  if (!modal) return;
  const key = 'cartelonio:welcome5:shown:v1';
  let shown = false;
  let pending = null;
  function previouslyShown(){ try { return localStorage.getItem(key) === '1'; } catch (_) { return shown; } }
  function markShown(){ shown = true; try { localStorage.setItem(key, '1'); } catch (_) {} }
  function close(){
    if (pending !== null) { clearTimeout(pending); pending = null; }
    modal.hidden = true;
    modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('welcome5-open');
  }
  window.addEventListener('cartelonio:onboarding-finished', () => {
    if (shown || previouslyShown() || pending !== null || document.body.classList.contains("v2-account")) return;
    pending = setTimeout(() => {
      pending = null;
      if (shown || previouslyShown() || document.querySelector('#authModal:not([hidden]), #tokensMenu:not([hidden]), dialog[open]')) return;
      if (document.getElementById('cartelonioOnboarding')?.classList.contains('is-open')) return;
      markShown();
      modal.hidden = false;
      modal.setAttribute('aria-hidden','false');
      document.body.classList.add('welcome5-open');
      document.getElementById('welcome5Close')?.focus();
    }, 1000);
  });
  document.getElementById('welcome5Close')?.addEventListener('click',close);
  document.getElementById('welcome5Later')?.addEventListener('click',close);
  modal.addEventListener('click',e => { if(e.target === modal) close(); });
  document.addEventListener('keydown',e => { if(e.key === 'Escape' && !modal.hidden) close(); });
  document.getElementById('welcome5Copy')?.addEventListener('click',async e => {
    const button = e.currentTarget;
    const code = modal.querySelector('.welcome5-voucher strong').textContent.trim();
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = 'Αντιγράφηκε ✓';
    } catch (_) {
      button.textContent = 'Αντίγραψέ το χειροκίνητα';
    }
  });
  document.getElementById('welcome5Signup')?.addEventListener('click',() => {
    close();
    if(typeof openAuthModal === 'function') openAuthModal('signup');
    else document.getElementById('accountButton')?.click();
  });
})();

/* Finder account: profile is local, help reserved for a future release. */
document.getElementById('accountProfileBtn')?.addEventListener('click', () => {
  const panel = document.getElementById('accountProfilePanel');
  if (!panel) return;
  panel.hidden = !panel.hidden;
  document.getElementById('accountProfileBtn')?.setAttribute('aria-expanded', String(!panel.hidden));
});
document.getElementById('accountHelpBtn')?.addEventListener('click', () => {
  const status = document.getElementById('authStatus');
  if (status) status.textContent = 'Η βοήθεια θα είναι διαθέσιμη σύντομα.';
});


/* =========================================================
   Vehicle input modes — manual entry UI
   ========================================================= */
(function initVehicleInputModes(){
  function setup(){
    const stage = document.querySelector('.vehicle-configurator-v2');
    const modeButtons = Array.from(document.querySelectorAll('.vehicle-input-mode'));
    if (!stage || !modeButtons.length) return;

    function setMode(mode){
      if (!['catalog','manual','listing'].includes(mode)) return;
      document.getElementById('listingPanel').hidden = mode !== 'listing';
      stage.classList.toggle('manual-input-mode', mode === 'manual');
      stage.dataset.inputMode = mode;

      const firstRegYear = document.getElementById('firstRegYear');
      const firstRegCatalogFields = document.getElementById('firstRegCatalogFields');
      const firstRegManualDate = document.getElementById('firstRegManualDate');
      const manualLtpfRow = document.getElementById('manualLtpfRow');
      const manualLtpf = document.getElementById('manualLtpf');

      if (firstRegCatalogFields) firstRegCatalogFields.hidden = mode === 'manual';
      if (firstRegManualDate) firstRegManualDate.hidden = mode !== 'manual';

      if (firstRegYear) {
        firstRegYear.readOnly = true;
        firstRegYear.setAttribute('aria-label', 'Έτος πρώτης άδειας (αυτόματα)');
        if (mode !== 'manual') firstRegYear.value = document.getElementById('yearSelect')?.value || '';
      }
      if (mode === 'manual' && firstRegManualDate) {
        firstRegManualDate.value = '';
      }
      syncFirstRegistrationDate();
      if (manualLtpfRow) manualLtpfRow.hidden = mode !== 'manual';
      if (manualLtpf && mode !== 'manual') manualLtpf.value = '';
      modeButtons.forEach(button => {
        const active = button.dataset.inputMode === mode;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (mode === 'manual') {
        document.querySelector('.brand-menu')?.classList.remove('open');
        document.querySelector('.extras-dropdown')?.classList.remove('open');
      }
    }

    modeButtons.forEach(button => {
      button.addEventListener('click', () => {
        const mode = button.dataset.inputMode;
        if (['catalog','manual','listing'].includes(mode)) setMode(mode);
      });
    });

    setMode('catalog');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();


// Keep the compact catalog summary in sync with the CO2 field.
document.addEventListener("input", (event) => { if (event.target?.id === "co2") updateVehicleSummaryCo2(); });
document.addEventListener("change", (event) => { if (event.target?.id === "co2") updateVehicleSummaryCo2(); });
window.addEventListener("DOMContentLoaded", updateVehicleSummaryCo2);


/* Manual-entry helpers: one date field for first registration + manual LTPF display. */
document.addEventListener("change", (event) => {
  if (event.target?.id === "firstRegManualDate") syncFirstRegistrationDate();
});
document.addEventListener("input", (event) => {
  if (event.target?.id === "firstRegManualDate") syncFirstRegistrationDate();
});
document.addEventListener("blur", (event) => {
  if (event.target?.id !== "manualLtpf") return;
  const n = parseLocalizedNumber(event.target.value);
  if (Number.isFinite(n) && n > 0) event.target.value = n.toLocaleString("el-GR", {style:"currency", currency:"EUR", minimumFractionDigits:2, maximumFractionDigits:2});
}, true);


/* Keep BEV technical inputs consistent with the calculation backend. */
function syncElectricVehicleFields(changedField) {
  const power = document.getElementById("powertrain");
  const euro = document.getElementById("euroClass");
  const co2 = document.getElementById("co2");
  if (!power || !euro || !co2) return;

  // Hydrogen has a separate zero-emission selection rather than being labelled BEV.
  if (power.value === "hydrogen" && changedField !== "euroClass") {
    euro.value = "zero_emission"; co2.value = "0"; updateVehicleSummaryCo2(); return;
  }
  if (euro.value === "zero_emission" && changedField === "euroClass") {
    power.value = "hydrogen"; co2.value = "0"; updateVehicleSummaryCo2(); return;
  }
  if (changedField === "powertrain" && euro.value === "zero_emission" && power.value !== "hydrogen") euro.value = "";
  // A deliberate change away from BEV clears its previous technical values.
  if (changedField === "powertrain" && power.value !== "electric") {
    if (euro.value === "Electric") {
      euro.value = "";
      if (co2.value === "0") co2.value = "";
    }
  } else if (changedField === "euroClass" && euro.value !== "Electric") {
    if (power.value === "electric") {
      power.value = "";
      if (co2.value === "0") co2.value = "";
    }
  } else if (power.value === "electric" || euro.value === "Electric") {
    power.value = "electric";
    euro.value = "Electric";
    co2.value = "0";
  }
  updateVehicleSummaryCo2();
}
document.addEventListener("change", (event) => {
  const field = event.target?.id;
  if (field === "euroClass") cartelonioEuroOverride = true;
  if (["powertrain", "euroClass", "co2"].includes(field)) {
    syncElectricVehicleFields(field);
  }
});
document.addEventListener("input", (event) => {
  if (event.target?.id === "co2") syncElectricVehicleFields("co2");
});

// Examples share the history renderer but never save records or consume tokens.
(function initCalculationExamples() {
  const dialog=document.getElementById("examplesDialog"),button=document.getElementById("openExamplesBtn");
  const list=document.getElementById("examplesList"),message=document.getElementById("examplesMessage"),retry=document.getElementById("examplesRetry");
  if(!dialog||!button)return;
  let sequence=0;
  async function generateExamples(){
    const current=++sequence;
    list.replaceChildren();retry.hidden=true;
    list.setAttribute("aria-busy","true");
    message.textContent="Δημιουργούμε 5 νέα παραδείγματα υπολογισμών…";
    try {
      await cartelonioAuthReady;
      if(current!==sequence||!dialog.open)return;
      if(!cartelonioDb||!cartelonioSession?.access_token)throw new Error("examples_session_unavailable");
      const {data,error}=await cartelonioDb.functions.invoke("calculation-examples",{body:{}});
      if(current!==sequence||!dialog.open)return;
      if(error||!Array.isArray(data?.examples)||data.examples.length!==5)throw error||new Error("examples_unavailable");
      data.examples.forEach(record=>{
        record.is_example=true;
        const card=renderHistoryRecord(record);list.append(card);
        const image=card.querySelector(".history-car-image");if(image)void historyImage(record,image);
      });
      message.textContent="Πάτησε ένα παράδειγμα για να δεις την εικόνα, τα στοιχεία και την πλήρη ανάλυση.";
    }catch(error){
      if(current!==sequence||!dialog.open)return;
      message.textContent="Δεν ήταν δυνατή η δημιουργία των παραδειγμάτων. Δοκίμασε ξανά.";
      retry.hidden=false;console.warn("Examples unavailable",error);
    }finally{if(current===sequence)list.setAttribute("aria-busy","false");}
  }
  button.addEventListener("click",()=>{
    closeAuthModal();closeTokensMenu();closeHistory();
    dialog.showModal();void generateExamples();
  });
  document.getElementById("examplesClose")?.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>{sequence++;button.focus();});
  dialog.addEventListener("click",event=>{
    if(event.target!==dialog)return;
    const rect=dialog.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
  });
  retry.addEventListener("click",()=>void generateExamples());
})();

// The same header controls are used on desktop and inside the mobile drawer.
(() => {
  const nav = document.getElementById('headerNavigation');
  const toggle = document.getElementById('mobileMenuToggle');
  const close = document.getElementById('mobileMenuClose');
  const backdrop = document.getElementById('mobileMenuBackdrop');
  if (!nav || !toggle || !close || !backdrop) return;
  const mobile = window.matchMedia('(max-width:700px)');
  let opened = false;
  function setOpen(value, restoreFocus = true) {
    opened = value && mobile.matches;
    nav.classList.toggle('is-open', opened);
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.setAttribute('aria-label', opened ? 'Κλείσιμο μενού' : 'Άνοιγμα μενού');
    backdrop.hidden = !opened;
    document.body.classList.toggle('header-menu-open', opened);
    nav.inert = mobile.matches && !opened;
    if (opened) close.focus();
    else if (restoreFocus && mobile.matches) toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(!opened));
  close.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  nav.querySelectorAll(':scope > button, :scope > a, .menu-social a').forEach(button => {
    button.addEventListener('click', () => { if (opened) setOpen(false, false); });
  });
  document.addEventListener('keydown', event => {
    if (!opened) return;
    if (event.key === 'Escape') { event.preventDefault(); setOpen(false); }
    if (event.key === 'Tab') {
      const buttons = [close, ...Array.from(nav.querySelectorAll(':scope > button, :scope > a, .menu-social a')).filter(el => el.getClientRects().length)];
      const first = buttons[0], last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  mobile.addEventListener('change', () => setOpen(false, false));
  setOpen(false, false);
})();

// Mirror the live token balance without changing the existing auth renderer.
(() => {
  const source = document.getElementById('tokenBadgeText');
  const target = document.getElementById('mobileTokenBalance');
  if (!source || !target) return;
  function syncBalance() {
    const match = source.textContent.match(/\(([^)]+)\)/);
    target.textContent = match ? match[1] : '—';
  }
  new MutationObserver(syncBalance).observe(source, { childList: true, characterData: true, subtree: true });
  syncBalance();
})();

function clearPendingReferral() {
  try { localStorage.removeItem(CARTELONIO_REFERRAL_STORAGE); } catch (_) {}
}
async function attachPendingReferral() {
  let pending;
  try { pending=JSON.parse(localStorage.getItem(CARTELONIO_REFERRAL_STORAGE)||'null'); } catch (_) { return; }
  if (!pending || !/^[a-f0-9]{32}$/.test(pending.code) || !(pending.expiresAt>Date.now())) {clearPendingReferral();return;}
  const {data,error}=await cartelonioDb.rpc('attach_referral',{p_code:pending.code});
  if (error) throw new Error('Δεν αποθηκεύτηκε η πρόσκληση. Δοκίμασε ξανά την εγγραφή σε λίγο.');
  if (!data?.attached) clearPendingReferral();
}
function renderReferralAvailability() {
  const user=cartelonioSession?.user;
  const registered=Boolean(user && !user.is_anonymous);
  const offer=document.getElementById('tokensReferralOffer');
  if(offer) offer.hidden=!registered || Number(cartelonioProfile?.token_balance||0)>0;
  const inviteOption=document.getElementById('tokensInviteFriendsBtn');
  if(inviteOption) inviteOption.hidden=!registered;
  if(registered && user.email_confirmed_at) clearPendingReferral();
  if(!registered) {
    const dialog=document.getElementById('referralDialog');
    if(dialog?.open) dialog.close();
    const link=document.getElementById('referralLink');
    if(link) link.value='';
  }
}
let cartelonioReferralRequest=0;
async function loadReferralDialog() {
  const request=++cartelonioReferralRequest;
  const userId=cartelonioSession?.user?.id;
  const status=document.getElementById('referralStatus');
  const copy=document.getElementById('referralCopy');
  const retry=document.getElementById('referralRetry');
  const link=document.getElementById('referralLink');
  copy.disabled=true;retry.hidden=true;link.value='';
  document.getElementById('referralCount').textContent='—';
  document.getElementById('referralEarned').textContent='—';
  status.textContent='Φόρτωση πρόσκλησης…';
  try {
    const {data,error}=await cartelonioDb.rpc('get_my_referral_status');
    if(request!==cartelonioReferralRequest || cartelonioSession?.user?.id!==userId) return;
    if(error) throw error;
    const reward=Number(data.rewardTokens),max=Number(data.maxRewards);
    if(!/^[a-f0-9]{32}$/.test(data.code) || !Number.isInteger(reward) || !Number.isInteger(max)) throw new Error('invalid_referral_response');
    link.value=`https://cartelonio.gr/?ref=${data.code}`;
    document.getElementById('referralCount').textContent=String(data.successfulInvites);
    document.getElementById('referralEarned').textContent=String(data.earnedTokens);
    document.getElementById('referralDescription').textContent=`Κέρδισε ${reward} υπολογισμούς για κάθε φίλο που εγγράφεται από τον σύνδεσμό σου και επιβεβαιώνει το email του.`;
    document.getElementById('referralLimit').textContent=`Έως ${max} επιτυχημένες προσκλήσεις · +${reward} υπολογισμοί ανά φίλο`;
    copy.disabled=!data.enabled || data.remainingInvites<1;
    status.textContent=!data.enabled?'Οι προσκλήσεις δεν είναι διαθέσιμες αυτή τη στιγμή.':data.remainingInvites<1?'Έφτασες το όριο ανταμοιβών από προσκλήσεις.':`Διαθέσιμες ανταμοιβές για ${data.remainingInvites} ακόμη προσκλήσεις.`;
  } catch (_) {
    if(request!==cartelonioReferralRequest || cartelonioSession?.user?.id!==userId) return;
    status.textContent='Δεν φορτώθηκαν οι προσκλήσεις. Έλεγξε ότι το email σου έχει επιβεβαιωθεί και δοκίμασε ξανά.';
    retry.hidden=false;
  }
}
function openReferralDialog() {
  if(!cartelonioSession?.user || cartelonioSession.user.is_anonymous) {openAuthModal('signup');return;}
  closeAuthModal();closeTokensMenu();
  const dialog=document.getElementById('referralDialog');
  if(!dialog.open) dialog.showModal();
  loadReferralDialog();
}
(function initReferralControls(){
  const dialog=document.getElementById('referralDialog');
  if(!dialog) return;
  document.getElementById('accountReferralBtn')?.addEventListener('click',openReferralDialog);
  document.getElementById('tokensReferralBtn')?.addEventListener('click',openReferralDialog);
  document.getElementById('tokensInviteFriendsBtn')?.addEventListener('click',openReferralDialog);
  document.getElementById('referralClose').addEventListener('click',()=>dialog.close());
  document.getElementById('referralRetry').addEventListener('click',loadReferralDialog);
  dialog.addEventListener('close',()=>{cartelonioReferralRequest++;});
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  });
  document.getElementById('referralCopy').addEventListener('click',async()=>{
    const link=document.getElementById('referralLink'),status=document.getElementById('referralStatus');
    try {await navigator.clipboard.writeText(link.value);status.textContent='Ο σύνδεσμος αντιγράφηκε. Στείλε τον στον φίλο σου.';}
    catch (_) {link.focus();link.select();status.textContent='Επίλεξε αντιγραφή για τον επιλεγμένο σύνδεσμο.';}
  });
  window.addEventListener('focus',()=>{
    if(cartelonioSession?.user && !cartelonioSession.user.is_anonymous)loadCartelonioProfile().catch(()=>{});
    if(dialog.open)loadReferralDialog();
  });
})();

// Explicit email choices and an account-scoped, once-only feature announcement.
var cartelonioCommunicationState = { userId:null, preferences:null, timer:null, busy:false, shown:new Set() };
var cartelonioEmailPreferencesRequest = 0;
async function saveSignupMarketingPreference() {
  const choice=Boolean(document.getElementById('signupMarketingConsent')?.checked);
  const {error}=await cartelonioDb.rpc('set_my_marketing_consent',{p_opt_in:choice});
  if(error) throw new Error('Δεν αποθηκεύτηκε η προτίμηση email. Δοκίμασε ξανά την εγγραφή.');
}
function scheduleFeatureAnnouncement() {
  const state=cartelonioCommunicationState;
  if(!state) return;
  const user=cartelonioSession?.user;
  if(!user || user.is_anonymous || !user.email_confirmed_at) {
    if(state.timer)clearTimeout(state.timer);
    state.timer=null;state.preferences=null;state.userId=null;
    for(const id of ['referralAnnouncementDialog','emailPreferencesDialog']){
      const d=document.getElementById(id);if(d?.open)d.close();
    }
    return;
  }
  if(state.userId!==user.id){state.userId=user.id;state.preferences=null;}
  if(state.timer || state.busy || state.shown.has(user.id))return;
  if(state.preferences?.referralNoticeSeen || state.preferences?.referralsEnabled===false)return;
  state.timer=setTimeout(async()=>{
    state.timer=null;
    if(cartelonioSession?.user?.id!==user.id || cartelonioSession.user.is_anonymous)return;
    // Avoid covering onboarding, recovery, payments or another open surface.
    const blockers=['authModal','tokensMenu','historyOverlay','welcome5Overlay','howToUseModal'];
    const blocked=Boolean(document.querySelector('dialog[open]')) ||
      document.getElementById('cartelonioOnboarding')?.getAttribute('aria-hidden')==='false' ||
      blockers.some(id=>{const el=document.getElementById(id);return el && !el.hidden && getComputedStyle(el).display!=='none';}) ||
      (typeof cartelonioRecoveryReturn!=='undefined' && cartelonioRecoveryReturn);
    if(blocked){scheduleFeatureAnnouncement();return;}
    state.busy=true;
    try {
      if(!state.preferences){
        const {data,error}=await cartelonioDb.rpc('get_my_communication_preferences');
        if(error)throw error;
        if(cartelonioSession?.user?.id!==user.id)return;
        state.preferences=data;
      }
      const prefs=state.preferences;
      if(prefs.referralNoticeSeen || !prefs.referralsEnabled || state.shown.has(user.id))return;
      // An RPC may have completed while the user opened another dialog.
      if(document.querySelector('dialog[open]') || !document.getElementById('authModal')?.hidden)return;
      const reward=Number(prefs.rewardTokens),max=Number(prefs.maxRewards);
      document.querySelector('#referralAnnouncementDialog .feature-announcement-icon').textContent=`+${reward}`;
      document.getElementById('referralAnnouncementDescription').textContent=`Για κάθε φίλο που εγγράφεται από τον σύνδεσμό σου και επιβεβαιώνει το email του, παίρνεις ${reward} δωρεάν υπολογισμούς.`;
      document.getElementById('referralAnnouncementLimit').textContent=`Έως ${max} επιτυχημένες προσκλήσεις.`;
      document.getElementById('referralAnnouncementDialog').showModal();
      state.shown.add(user.id);
      const {error}=await cartelonioDb.rpc('mark_referral_notice_seen');
      if(!error && state.userId===user.id)state.preferences.referralNoticeSeen=true;
    } catch (_) {
      // A missing migration/network error must never block login or calculations.
      state.shown.add(user.id);
    } finally {
      state.busy=false;
      if(cartelonioSession?.user?.id===user.id && !state.shown.has(user.id))scheduleFeatureAnnouncement();
    }
  },1200);
}
async function loadEmailPreferences() {
  const request=++cartelonioEmailPreferencesRequest;
  const userId=cartelonioSession?.user?.id;
  const checkbox=document.getElementById('accountMarketingConsent');
  const save=document.getElementById('emailPreferencesSave');
  const status=document.getElementById('emailPreferencesStatus');
  checkbox.checked=false;checkbox.disabled=true;save.disabled=true;
  document.getElementById('emailPreferencesRetry').hidden=true;
  status.textContent='Φόρτωση προτίμησης…';
  try {
    const {data,error}=await cartelonioDb.rpc('get_my_communication_preferences');
    if(request!==cartelonioEmailPreferencesRequest || cartelonioSession?.user?.id!==userId)return;
    if(error)throw error;
    checkbox.checked=data.optedIn===true;checkbox.disabled=false;save.disabled=false;
    status.textContent=data.optedIn?'Οι ενημερώσεις email είναι ενεργές.':'Δεν λαμβάνεις προωθητικές ενημερώσεις email.';
  } catch (_) {
    if(request!==cartelonioEmailPreferencesRequest)return;
    status.textContent='Δεν φορτώθηκε η προτίμησή σου. Δοκίμασε ξανά.';
    document.getElementById('emailPreferencesRetry').hidden=false;
  }
}
function openEmailPreferences() {
  if(!cartelonioSession?.user || cartelonioSession.user.is_anonymous){openAuthModal('signup');return;}
  closeAuthModal();closeTokensMenu();
  const notice=document.getElementById('referralAnnouncementDialog');if(notice.open)notice.close();
  const dialog=document.getElementById('emailPreferencesDialog');if(!dialog.open)dialog.showModal();
  loadEmailPreferences();
}
(function initCommunicationControls(){
  const notice=document.getElementById('referralAnnouncementDialog');
  const prefs=document.getElementById('emailPreferencesDialog');
  document.getElementById('accountEmailPreferencesBtn')?.addEventListener('click',openEmailPreferences);
  for(const id of ['referralAnnouncementClose','referralAnnouncementLater'])document.getElementById(id)?.addEventListener('click',()=>notice.close());
  document.getElementById('referralAnnouncementInvite')?.addEventListener('click',()=>{notice.close();openReferralDialog();});
  document.getElementById('referralAnnouncementEmails')?.addEventListener('click',openEmailPreferences);
  document.getElementById('emailPreferencesClose')?.addEventListener('click',()=>prefs.close());
  document.getElementById('emailPreferencesRetry')?.addEventListener('click',loadEmailPreferences);
  prefs?.addEventListener('close',()=>{cartelonioEmailPreferencesRequest++;});
  document.getElementById('emailPreferencesSave')?.addEventListener('click',async()=>{
    const userId=cartelonioSession?.user?.id;
    const checkbox=document.getElementById('accountMarketingConsent');
    const button=document.getElementById('emailPreferencesSave');
    const status=document.getElementById('emailPreferencesStatus');
    const choice=checkbox.checked;
    button.disabled=true;checkbox.disabled=true;status.textContent='Αποθήκευση…';
    try {
      const {error}=await cartelonioDb.rpc('set_my_marketing_consent',{p_opt_in:choice});
      if(cartelonioSession?.user?.id!==userId)return;
      if(error)throw error;
      if(cartelonioCommunicationState.preferences)cartelonioCommunicationState.preferences.optedIn=choice;
      status.textContent=choice?'Αποθηκεύτηκε. Οι ενημερώσεις email ενεργοποιήθηκαν.':'Αποθηκεύτηκε. Δεν θα λαμβάνεις πλέον προωθητικές ενημερώσεις email.';
    } catch (_) {status.textContent='Η αλλαγή δεν αποθηκεύτηκε. Δοκίμασε ξανά.';}
    finally {if(cartelonioSession?.user?.id===userId){button.disabled=false;checkbox.disabled=false;}}
  });
})();


(function initCartelonioAppearance(){
  const key='cartelonio:appearance:v1';
  const button=document.getElementById('appearanceToggle');
  const root=document.documentElement;
  const system=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
  const reduced=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
  let choice=null,timer;
  try{const saved=localStorage.getItem(key);if(saved==='light'||saved==='dark')choice=saved;}catch(_){}
  const systemTheme=()=>system?.matches?'dark':'light';
  function apply(value,animate){
    const theme=value==='dark'?'dark':'light';
    if(animate&&!reduced?.matches&&root.dataset.appearance!==theme){
      root.classList.add('appearance-changing');
      clearTimeout(timer);timer=setTimeout(()=>root.classList.remove('appearance-changing'),220);
    }
    root.dataset.appearance=theme;
    refreshBrandLogos();
    if(button){button.setAttribute('aria-checked',String(theme==='light'));button.title=theme==='light'?'Αλλαγή σε Dark':'Αλλαγή σε Light';}
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=theme==='dark'?'#2b2d31':'#f7f5ef';
  }
  apply(choice||systemTheme(),false);
  if(button)button.addEventListener('click',function(){
    choice=root.dataset.appearance==='light'?'dark':'light';
    apply(choice,true);try{localStorage.setItem(key,choice);}catch(_){}
  });
  function onSystemChange(){if(!choice)apply(systemTheme(),true);}
  if(system?.addEventListener)system.addEventListener('change',onSystemChange);
  else if(system?.addListener)system.addListener(onSystemChange);
  window.addEventListener('storage',function(e){
    if(e.key!==key&&e.key!==null)return;
    choice=e.newValue==='light'||e.newValue==='dark'?e.newValue:null;
    apply(choice||systemTheme(),true);
  });
})();

// A changed input invalidates the compact result immediately.
(function () {
  const form = document.getElementById('calcForm');
  if (!form) return;
  function invalidate(event) {
    if (!event.target.matches('input,select,textarea')) return;
    vehiclePreviewRevision++;
    setRegistrationTaxMiniResult(null);
  }
  form.addEventListener('input', invalidate, true);
  form.addEventListener('change', invalidate, true);
})();

// Selection metadata is public; the calculation response supplies authoritative price provenance.
function updatePriceSourcePreview() {
 const model=currentDataset?.models?.[document.getElementById("modelSelect")?.value];
 const edition=model?.editions?.[document.getElementById("versionSelect")?.value];
 const variant=edition?.variants?.[document.getElementById("colorSelect")?.value];
 const mode=document.querySelector('.vehicle-configurator-v2')?.dataset.inputMode;
 window.CartelonioPriceSource?.preview(mode==='manual'||mode==='listing'?null:(variant?.priceSource||edition?.priceSource));
}


// CO2 source details are separate from the commercial edition name.
function updateCatalogueCo2Note(){
 const publish=text=>{window.CartelonioCo2Help=text;document.dispatchEvent(new CustomEvent('cartelonio:co2-help-updated'));};
 const manual=document.querySelector('.vehicle-configurator-v2')?.dataset.inputMode==='manual';
 const e=cartelonioCo2Edition;if(manual||!e){publish('');return;}
 const firstReg=document.getElementById("firstReg")?.value;
 const expected=firstReg?(firstReg>='2021-01-01'?'WLTP':'NEDC'):null;
 const selectedValue=expected?e.co2ByCycle?.[expected]??e.co2:e.co2;
 const selectedCycle=expected&&e.co2ByCycle?.[expected]!=null?expected:e.co2Standard;
 const range=e.co2Range||e.sourceCo2Range;let parts=[];
 if(selectedValue!=null)parts.push(`Τιμή καταλόγου: ${selectedValue} g/km${selectedCycle?' ('+selectedCycle+')':' — κύκλος μέτρησης μη τεκμηριωμένος'}.`);
 else if(range){const lo=range.min??range.gPerKm?.[0],hi=range.max??range.gPerKm?.[1];parts.push(`Δημοσιευμένο εύρος: ${lo}–${hi} g/km (${range.cycle||e.co2Standard||'κύκλος άγνωστος'}). Συμπλήρωσε την τιμή του συγκεκριμένου οχήματος.`);}
 else parts.push('Δεν έχει ταυτοποιηθεί τιμή CO₂ για αυτή την έκδοση. Συμπλήρωσε την τιμή από τα στοιχεία του οχήματος.');
 if(expected&&e.co2Standard&&e.co2Standard!==expected&&e.powertrain!=='electric'&&!e.co2ByCycle?.[expected])parts.push(`Για αυτή την πρώτη άδεια απαιτείται ${expected}. Η τιμή ${e.co2Standard} δεν μετατρέπεται αυτόματα.`);
 if(e.co2Verification==='same_tax_band_range_midpoint_reference'&&range){const lo=range.min??range.gPerKm?.[0],hi=range.max??range.gPerKm?.[1];parts.push(`Μέση τιμή του εύρους ${lo}–${hi} g/km· όλο το εύρος βρίσκεται στην ίδια κατηγορία CO₂ του τέλους ταξινόμησης. Δεν αποτελεί ξεχωριστή μέτρηση.`);}
 if(e.co2Source&&/reference|inferred|unspecified/.test(e.co2Verification||''))parts.push('Τιμή αναφοράς· μπορείς να τη διορθώσεις σύμφωνα με την άδεια του αυτοκινήτου.');
 if(e.co2Configuration==='standard_without_HELE')parts.push('488 GTB: 277 g/km χωρίς HELE, 260 g/km με HELE. Επίλεξε την πραγματική διαμόρφωση διορθώνοντας το πεδίο.');
 if(cartelonioCo2Override)parts.push('Στον υπολογισμό θα χρησιμοποιηθεί η τιμή που συμπλήρωσες.');
 publish(parts.join('\n\n')); 
}
document.addEventListener('input',event=>{if(event.target?.id==='co2'){cartelonioCo2Override=true;updateCatalogueCo2Note();}});
document.addEventListener('change',event=>{if(event.target?.id==='co2'){cartelonioCo2Override=true;updateCatalogueCo2Note();}if(['firstRegDay','firstRegMonth','firstRegYear','firstRegManualDate'].includes(event.target?.id))updateCatalogueCo2Note();});

/* Calculator progressive disclosure */

(()=>{
 function init(){
  const form=document.getElementById('calcForm'), stage=form?.closest('.vehicle-configurator-v2');
  const result=document.getElementById('resultCard'), output=document.getElementById('results');
  const preview=document.getElementById('vehiclePreviewCard')?.closest('.hero-wrap');
  const registration=form?.querySelector('.registration-strip'), upper=form?.querySelector('.config-upper');
  const image=document.getElementById('carImage');
  if(!stage||!result||!output||!preview||!registration||!upper||!image)return;
  const value=id=>document.getElementById(id)?.value||'';
  const workspace=result.closest('.workspace-results-only')||result;
  const footer=workspace.querySelector('footer.legal');
  const main=stage.closest('main');
  if(footer&&main)main.append(footer);
  let previousKey, resultBaseline=output.innerHTML, resultVisible=false;
  function show(node,visible){
   const wasHidden=node.classList.contains('cart-progress-hidden');
   node.classList.toggle('cart-progress-hidden',!visible);
   if(visible){if(node.style.getPropertyValue('display')==='none')node.style.removeProperty('display');}
   else if(node.style.getPropertyValue('display')!=='none'||node.style.getPropertyPriority('display')!=='important')node.style.setProperty('display','none','important');
   if(visible&&wasHidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate?.([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:250,easing:'ease-out'});
  }
  function sync(){
   const mode=stage.dataset.inputMode||'catalog';
   const ids=['brandSelect','yearSelect','modelSelect','versionSelect','colorSelect'];
   const values=ids.map(value), key=JSON.stringify([mode,...values]);
   const modelSelected=values.slice(0,3).every(Boolean);
   const selected=modelSelected&&Boolean(values[3])&&(document.getElementById('colorSelect')?.disabled||Boolean(values[4]));
   const ready=mode==='manual'||(mode==='catalog'&&selected);
   const photo=mode==='catalog'&&modelSelected&&image.hasAttribute('src')&&image.complete&&image.naturalWidth>0&&!image.classList.contains('image-unavailable');
   if(previousKey!==undefined&&key!==previousKey){resultVisible=false;}
   previousKey=key;
   if(output.innerHTML!==resultBaseline){resultBaseline=output.innerHTML;resultVisible=Boolean(output.querySelector('.result-dashboard,.tax-estimate-card,.calculation-error-message')); }
   show(preview,photo);upper.classList.toggle('cart-progress-no-preview',!photo);
   show(registration,ready);show(workspace,ready&&resultVisible);
  }
  const observer=new MutationObserver(sync);
  observer.observe(stage,{attributes:true,attributeFilter:['data-input-mode']});
  observer.observe(image,{attributes:true,attributeFilter:['src','class']});
  observer.observe(output,{childList:true,subtree:true,characterData:true});
  for(const id of ['brandSelect','yearSelect','modelSelect','versionSelect','colorSelect']){const select=document.getElementById(id);if(select)observer.observe(select,{childList:true,subtree:true});}
  form.addEventListener('change',()=>queueMicrotask(sync));
  form.addEventListener('click',()=>queueMicrotask(sync));
  image.addEventListener('load',sync);image.addEventListener('error',sync);
  form.addEventListener('reset',()=>{resultVisible=false;setTimeout(()=>{resultBaseline=output.innerHTML;sync()},0)});
  // Programmatic catalogue selections (listing import, random selection, history) may not dispatch change.
  setInterval(sync,200);
  sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

async function portalTrack(event){try{if(location.hostname!=='cartelonio.gr'||localStorage.getItem('cartelonioAnalyticsConsent')!=='granted')return;let visitor=localStorage.getItem('cartelonio:analytics:visitor');if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('cartelonio:analytics:visitor',visitor)}const ref=(new URLSearchParams(location.search).get('utm_source')||document.referrer).toLowerCase();const source=['google','instagram','tiktok','facebook'].find(x=>ref.includes(x))||(ref?'other':'direct');await cartelonioDb.rpc('portal_track',{eid:crypto.randomUUID(),visitor_id:visitor,event_name:event,device_name:matchMedia('(max-width: 820px)').matches?'mobile':'desktop',source_name:source});}catch(_){} }
(function(){let last='';function visit(){try{if(location.hostname!=='cartelonio.gr'||localStorage.getItem('cartelonioAnalyticsConsent')!=='granted')return;const key=(cartelonioSession?.user?.id||'guest')+':'+new Date().toISOString().slice(0,10);if(key===last)return;last=key;portalTrack('visit')}catch(_){}}setInterval(visit,5000);document.getElementById('cookieAccept')?.addEventListener('click',()=>setTimeout(visit,0));document.getElementById('cookieReject')?.addEventListener('click',()=>{last='';localStorage.removeItem('cartelonio:analytics:visitor')});})();
