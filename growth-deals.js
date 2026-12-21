function listingRegistrationMonth(value) {
  const iso = /^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(value);
  return iso ? iso[2] + "/" + iso[1] : value;
}

(() => {
  const grid = document.getElementById("deal-grid");
  if (!grid || document.body.classList.contains("deals-v4")) return;
  const home = !!grid.closest(".growth-home");
  const money = (n) =>
    new Intl.NumberFormat("el-GR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(n);
  const el = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
  const link = (text, url, cls) => {
    const a = el("a", text, cls);
    a.href = url;
    return a;
  };
  const safe = (url) => {
    try {
      const u = new URL(url);
      return u.protocol === "https:" ? u.href : null;
    } catch {
      return null;
    }
  };
  let rows = [];
  const total = (r) =>
    Number(r.purchase_price) +
    Number(r.registration_tax) +
    Number(r.transport) +
    Number(r.other_costs);
  function render() {
    grid.replaceChildren();
    const budget = Number(document.getElementById("deal-budget")?.value || 0),
      cat = document.getElementById("deal-category")?.value;
    let filtered = rows.filter(
      (r) => (!budget || total(r) <= budget) && (!cat || r.category === cat),
    );
    if (home) filtered = filtered.slice(0, 4);
    if (!filtered.length) {
      const empty = el("div", undefined, "deal-empty");
      empty.append(
        el(
          "strong",
          rows.length ? "Δεν βρέθηκαν αποτελέσματα" : "Νέες ευκαιρίες σύντομα",
        ),
        el(
          "p",
          rows.length
            ? "Δοκίμασε διαφορετικό budget ή κατηγορία."
            : "Ετοιμάζουμε τις επόμενες συγκρίσεις πραγματικών αγγελιών.",
        ),
        link(
          "Υπολόγισε το δικό σου αυτοκίνητο",
          "calculator.html",
          "growth-btn",
        ),
      );
      grid.append(empty);
      return;
    }
    if (home) {
      grid.classList.add("home-picks");
      for (const r of filtered) {
        const card = el("article", undefined, "home-pick");
        const media = el("div", undefined, "home-pick-media");
        const photos = [
          ...new Set(
            [r.image_url, ...(Array.isArray(r.image_urls) ? r.image_urls : [])]
              .map(safe)
              .filter(Boolean),
          ),
        ];
        media.append(
          el("span", "Δεν υπάρχει φωτογραφία", "home-pick-placeholder"),
        );
        if (photos.length) {
          const img = el("img");
          img.src = photos[0];
          img.alt = r.title;
          img.loading = "lazy";
          let i = 0;
          img.onerror = () => {
            if (++i < photos.length) img.src = photos[i];
            else img.remove();
          };
          media.append(img);
        }
        const gain = Number(r.greek_price) - total(r);
        if (gain > 0)
          media.append(el("span", "◇  Ευκαιρία", "home-pick-badge"));
        card.append(media);
        const body = el("div", undefined, "home-pick-body");
        body.append(el("h3", r.title));
        const specs = el("div", undefined, "home-pick-spec");
        const icons = [
          '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
          '<path d="M4 19a10 10 0 1 1 16 0M12 13l4-5M5 13h2m5-8v2m5 6h2"/>',
          '<path d="m5 11 2-6h10l2 6M3 11h18v7H3zM5 18v3m14-3v3M6 14h2m8 0h2"/>',
        ];
        [
          listingRegistrationMonth(r.first_registration),
          `${Number(r.mileage).toLocaleString("el-GR")} km`,
          r.category,
        ].forEach((v, i) => {
          const item = el("span");
          const icon = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg",
          );
          icon.setAttribute("viewBox", "0 0 24 24");
          icon.setAttribute("aria-hidden", "true");
          icon.innerHTML = icons[i];
          item.append(icon, el("span", v));
          specs.append(item);
        });
        body.append(specs);
        const bottom = el("div", undefined, "home-pick-bottom"),
          saving = el(
            "div",
            undefined,
            "home-pick-saving" + (gain < 0 ? " negative" : ""),
          );
        saving.append(
          el("small", gain >= 0 ? "Πιθανό όφελος" : "Επιπλέον κόστος"),
          el("strong", money(Math.abs(gain))),
        );
        const prices = el("div", undefined, "home-pick-prices");
        const country = DealCountry.resolve(r);
        const flag = (code, label) => {
          const f = el(
            "span",
            undefined,
            "home-pick-flag flag-" + code.toLowerCase(),
          );
          f.setAttribute("role", "img");
          f.setAttribute("aria-label", label);
          return code === "GR" ? f : DealCountry.paint(f, code);
        };
        for (const [code, label, value, cls] of [
          [
            country,
            "Εισαγωγή από " + DealCountry.name(country),
            total(r),
            "import",
          ],
          ["GR", "Ελλάδα", Number(r.greek_price), "greek"],
        ]) {
          const line = el("div", undefined, "home-pick-price " + cls);
          line.title = label;
          line.append(flag(code || "XX", label), el("strong", money(value)));
          prices.append(line);
        }
        bottom.append(saving, prices);
        if (gain > 0 && Number(r.greek_price) > 0)
          bottom.append(
            el(
              "span",
              "−" + Math.round((100 * gain) / Number(r.greek_price)) + "%",
              "home-pick-percent",
            ),
          );
        body.append(
          bottom,
          link(
            "Ανάλυση ευκαιρίας →",
            "efkairies/#deal-" + encodeURIComponent(r.id),
            "home-pick-action",
          ),
        );
        card.append(body);
        grid.append(card);
      }
      const host = grid.parentElement;
      host.querySelector(".home-pick-dots")?.remove();
      const dots = el("div", undefined, "home-pick-dots");
      const cards = [...grid.children];
      const update = () => {
        let index = 0;
        cards.forEach((c, i) => {
          if (
            Math.abs(c.offsetLeft - grid.offsetLeft - grid.scrollLeft) <
            Math.abs(
              cards[index].offsetLeft - grid.offsetLeft - grid.scrollLeft,
            )
          )
            index = i;
        });
        [...dots.children].forEach((b, i) =>
          b.setAttribute("aria-current", String(i === index)),
        );
      };
      cards.forEach((c, i) => {
        const b = el("button");
        b.type = "button";
        b.setAttribute("aria-label", "Ευκαιρία " + (i + 1));
        b.onclick = () =>
          grid.scrollTo({
            left: c.offsetLeft - grid.offsetLeft,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          });
        dots.append(b);
      });
      grid.after(dots);
      grid.onscroll = update;
      update();
      return;
    }
    for (const r of filtered) {
      const card = el("article", undefined, "growth-card");
      const photo = safe(r.image_url);
      if (photo) {
        const img = el("img", undefined, "deal-photo");
        img.src = photo;
        img.alt = r.title;
        img.loading = "lazy";
        img.onerror = () => img.remove();
        card.append(img);
      }
      card.append(
        el("h3", r.title),
        el(
          "p",
          `${r.first_registration} · ${Number(r.mileage).toLocaleString("el-GR")} km · ${r.category}`,
        ),
      );
      const costs = el("div", undefined, "deal-cost");
      for (const [label, value] of [
        ["Τιμή αγοράς", r.purchase_price],
        ["Τέλος ταξινόμησης", r.registration_tax],
        ["Μεταφορά", r.transport],
        ["Λοιπά έξοδα", r.other_costs],
      ]) {
        const line = el("div");
        line.append(el("span", label), el("strong", money(value)));
        costs.append(line);
      }
      const comparison = el("div", undefined, "deal-comparison");
      for (const [label, value] of [
        ["Εισαγωγή", total(r)],
        ["Ελλάδα", Number(r.greek_price)],
      ]) {
        const line = el("div", undefined, "deal-bar-row");
        const track = el("div", undefined, "deal-bar-track");
        const bar = el("div", undefined, "deal-bar");
        bar.style.width =
          (100 * value) / Math.max(1, total(r), Number(r.greek_price)) + "%";
        track.append(bar);
        line.append(el("span", label), el("strong", money(value)), track);
        comparison.append(line);
      }
      card.append(
        comparison,
        costs,
        el("small", "Εκτιμώμενο συνολικό κόστος"),
        el("div", money(total(r)), "deal-total"),
        el("p", "Συγκρίσιμη τιμή Ελλάδας: " + money(r.greek_price)),
        el(
          "p",
          (r.greek_price >= total(r)
            ? "Πιθανό όφελος: "
            : "Επιπλέον κόστος: ") + money(Math.abs(r.greek_price - total(r))),
          "deal-gain",
        ),
      );
      const details = el("details");
      details.append(
        el("summary", "Ανάλυση ευκαιρίας"),
        el("p", r.notes),
        el("p", "Έλεγχος τιμών: " + r.checked_on),
      );
      for (const [label, url] of [
        ["Αρχική αγγελία", r.listing_url],
        ["Ελληνική σύγκριση", r.greek_url],
      ]) {
        const valid = safe(url);
        if (valid) {
          const a = link(label, valid);
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          const line = el("p");
          line.append(a);
          details.append(line);
        }
      }
      card.append(details);
      const listing = safe(r.listing_url);
      if (listing)
        card.append(
          link(
            "Υπολόγισε την αγγελία",
            "../calculator.html?listing=" +
              encodeURIComponent(listing) +
              "#calcForm",
            "growth-btn",
          ),
        );
      grid.append(card);
    }
  }
  document.getElementById("deal-budget")?.addEventListener("change", render);
  document.getElementById("deal-category")?.addEventListener("change", render);
  (async () => {
    try {
      const db = window.supabase.createClient(
        "https://szgsqorrcktrcfmfmqaa.supabase.co",
        "sb_publishable_lUXWzIqEGRJmaxWhCeVvqg_xq9zWcby",
        {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
          },
        },
      );
      const { data, error } = await db
        .from("import_deals")
        .select("*")
        .eq("published", true)
        .gte("expires_on", new Date().toISOString().slice(0, 10))
        .order("sort_order", { ascending: true })
        .order("id", { ascending: false })
        .limit(100);
      if (error) throw error;
      rows = data || [];
      render();
    } catch (e) {
      grid.replaceChildren(
        el("p", "Οι ευκαιρίες δεν είναι διαθέσιμες αυτή τη στιγμή."),
      );
      console.warn("Deals unavailable", e);
    }
  })();
})();

(() => {
  "use strict";
  const $ = (id) => document.getElementById(id),
    grid = $("deal-grid");
  if (!grid || !document.body.classList.contains("deals-v4")) return;
  const el = (tag, text, cls) => {
      const e = document.createElement(tag);
      if (text != null) e.textContent = text;
      if (cls) e.className = cls;
      return e;
    },
    money = (n) => Math.round(n).toLocaleString("el-GR") + " €",
    total = (r) =>
      ["purchase_price", "registration_tax", "transport", "other_costs"].reduce(
        (s, k) => s + Number(r[k]),
        0,
      ),
    gain = (r) => Number(r.greek_price) - total(r),
    year = (r) => Number(String(r.first_registration).match(/\d{4}/)?.[0] || 0),
    brand = (r) => String(r.title).split(" ")[0],
    safe = (v) => {
      try {
        const u = new URL(v);
        return u.protocol === "https:" ? u.href : null;
      } catch {
        return null;
      }
    },
    link = (t, u, c) => {
      const a = el("a", t, c);
      a.href = u;
      return a;
    };
  let rows = [],
    category = "";
  const sheet = $("filter-sheet");
  const desktop = matchMedia("(min-width:1100px)");
  const toggle = $("open-filters");
  toggle.setAttribute("aria-controls", sheet.id);
  toggle.setAttribute("aria-expanded", "false");
  toggle.onclick = () => {
    if (sheet.open) {
      sheet.close();
      return;
    }
    if (desktop.matches) sheet.show();
    else sheet.showModal();
    toggle.setAttribute("aria-expanded", "true");
  };
  desktop.addEventListener("change", () => {
    if (sheet.open) sheet.close();
  });
  sheet.addEventListener("close", () =>
    toggle.setAttribute("aria-expanded", "false"),
  );
  sheet.addEventListener("input", () => {
    if (desktop.matches) render();
  });
  sheet.addEventListener("close", () => {
    if (view.hidden) render();
  });
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) sheet.close();
  });
  // Keep exact numeric entry available alongside the listing-derived ranges.
  const ranges = [];
  function addRange(id, values) {
    const input = $(id);
    const step = Number(input.step);
    const limit = Math.ceil(Math.max(0, ...values) / step) * step;
    if (!Number.isFinite(limit) || limit <= step) return;
    const slider = el("input");
    slider.type = "range";
    slider.min = id === "deal-budget" ? step : 0;
    slider.max = limit;
    slider.step = step;
    slider.setAttribute("aria-label", input.labels[0].textContent.trim());
    const sync = () => {
      slider.value = input.value || (id === "deal-budget" ? limit : 0);
      slider.setAttribute(
        "aria-valuetext",
        input.value ? money(input.value) : "Χωρίς όριο",
      );
    };
    input.addEventListener("input", sync);
    slider.oninput = () => {
      input.value = slider.value;
      slider.setAttribute("aria-valuetext", money(slider.value));
    };
    input.labels[0].after(slider);
    ranges.push(sync);
    sync();
  }
  $("reset-filters").onclick = () => {
    for (const id of ["deal-brand", "deal-budget", "deal-year", "deal-min"])
      $(id).value = "";
    $("deal-sort").value = "new";
    ranges.forEach((sync) => sync());
    category = "";
    chips();
    render();
  };
  function chips() {
    const host = $("deal-chips");
    host.replaceChildren();
    for (const c of [
      "",
      ...new Set(rows.map((r) => r.category).filter(Boolean)),
    ]) {
      const b = el("button", c || "Όλες");
      b.type = "button";
      b.setAttribute("aria-pressed", String(c === category));
      b.onclick = () => {
        category = c;
        chips();
        render();
      };
      host.append(b);
    }
  }
  function spec(text, path) {
    const s = el("span");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS(svg.namespaceURI, "path");
    p.setAttribute("d", path);
    p.setAttribute("stroke-linecap", "round");
    p.setAttribute("stroke-linejoin", "round");
    svg.append(p);
    s.append(svg, document.createTextNode(text));
    return s;
  }
  function flag(country) {
    const f = el("span", null, "deal-flag " + country);
    f.setAttribute("aria-hidden", "true");
    return f;
  }
  function card(r) {
    const origin = DealCountry.resolve(r),
      foreignFlag = () => DealCountry.paint(flag(origin.toLowerCase()), origin);
    const a = el("article", null, "deal-v4-card"),
      media = el("div", null, "deal-media");
    media.append(
      el("span", "Δεν υπάρχει φωτογραφία αγγελίας", "deal-placeholder"),
    );
    const photos = [
      ...new Set(
        [r.image_url, ...(Array.isArray(r.image_urls) ? r.image_urls : [])]
          .map(safe)
          .filter(Boolean),
      ),
    ];
    if (photos.length) {
      const gallery = el("div", null, "deal-gallery");
      gallery.setAttribute("aria-label", "Φωτογραφίες αγγελίας");
      for (const [i, url] of photos.entries()) {
        const img = el("img");
        img.src = url;
        img.alt = r.title + " – φωτογραφία " + (i + 1);
        img.loading = "lazy";
        img.onerror = () => {
          img.remove();
          if (!gallery.children.length) gallery.remove();
        };
        gallery.append(img);
      }
      media.append(gallery);
      if (photos.length > 1) {
        const counter = el("span", "1 / " + photos.length, "deal-counter");
        media.append(counter);
        gallery.addEventListener("scroll", () => {
          counter.textContent =
            Math.round(gallery.scrollLeft / gallery.clientWidth) +
            1 +
            " / " +
            photos.length;
        });
        for (const [label, dir] of [
          ["‹", -1],
          ["›", 1],
        ]) {
          const b = el(
            "button",
            label,
            "deal-gallery-arrow " + (dir < 0 ? "prev" : "next"),
          );
          b.type = "button";
          b.setAttribute(
            "aria-label",
            dir < 0 ? "Προηγούμενη φωτογραφία" : "Επόμενη φωτογραφία",
          );
          b.onclick = () =>
            gallery.scrollBy({
              left: dir * gallery.clientWidth,
              behavior: "smooth",
            });
          media.append(b);
        }
      }
    }
    media.append(el("span", r.category, "deal-tag"));
    a.id = "deal-" + r.id;
    const share = el("button", null, "deal-share");
    share.type = "button";
    share.setAttribute("aria-label", "Κοινοποίηση ευκαιρίας");
    share.append(spec("", "M12 16V3 M7 8l5-5 5 5 M5 12v8h14v-8"));
    share.onclick = async () => {
      const url = new URL("./#" + a.id, location.href).href;
      try {
        if (navigator.share) {
          await navigator.share({
            title: r.title,
            text: "Ευκαιρία εισαγωγής στο Cartelonio",
            url,
          });
          return;
        }
        await navigator.clipboard.writeText(url);
        share.setAttribute("aria-label", "Ο σύνδεσμος αντιγράφηκε");
        const msg = el("span", "Αντιγράφηκε", "deal-share-msg");
        media.append(msg);
        setTimeout(() => msg.remove(), 2200);
      } catch (e) {
        if (e.name !== "AbortError")
          window.prompt("Αντέγραψε τον σύνδεσμο", url);
      }
    };
    media.append(share);
    a.append(media);
    const body = el("div", null, "deal-body");
    let title = r.title,
      sub = "";
    if (title.startsWith("Toyota GR Yaris 1.6 Turbo")) {
      title = "Toyota GR Yaris 1.6 Turbo";
      sub = r.title.slice(title.length).trim();
    }
    body.append(el("h2", title));
    if (sub) body.append(el("p", sub, "deal-sub"));
    const specs = el("div", null, "deal-specs");
    specs.append(
      spec(
        listingRegistrationMonth(r.first_registration),
        "M4 6h16v15H4z M4 10h16 M8 3v6 M16 3v6",
      ),
      spec(
        Number(r.mileage).toLocaleString("el-GR") + " km",
        "M4 18a9 9 0 1 1 16 0 M12 14l5-5 M8 18h8",
      ),
    );
    const hp = String(r.notes).match(/\b\d+\s*hp\b/i);
    if (hp) specs.append(spec(hp[0], "M13 2L5 14h7l-1 8 8-12h-7z"));
    if (/χειροκίνητο/i.test(r.notes))
      specs.append(spec("Χειροκίνητο", "M6 4v16 M12 4v16 M18 4v8 M6 12h12"));
    if (r.category)
      specs.append(spec(r.category, "M3 12l3-6h12l3 6v6H3z M3 12h18"));
    body.append(specs);
    const prices = el("div", null, "deal-prices");
    for (const [label, v, foreign] of [
      ["Κόστος εισαγωγής", total(r), true],
      ["Τιμή Ελλάδας", r.greek_price, false],
    ]) {
      const d = el("div");
      const small = el("small");
      small.title = label;
      small.append(foreign ? foreignFlag() : flag("gr"), el("span", label));
      d.append(small, el("strong", money(v)));
      prices.append(d);
    }
    body.append(prices);
    const saving = el("div", null, "deal-saving"),
      left = el("div");
    left.append(
      el("small", gain(r) >= 0 ? "Πιθανό όφελος" : "Επιπλέον κόστος"),
      el("strong", money(Math.abs(gain(r)))),
    );
    saving.append(left);
    if (Number(r.greek_price) > 0)
      saving.append(
        el(
          "span",
          (gain(r) >= 0 ? "−" : "+") +
            Math.abs((gain(r) / Number(r.greek_price)) * 100).toLocaleString(
              "el-GR",
              { maximumFractionDigits: 1 },
            ) +
            "%",
          "pct",
        ),
      );
    body.append(saving);
    if (gain(r) < 0) saving.classList.add("negative");
    const button = el("button", "Δες αναλυτικά  ›", "deal-action");
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    const details = el("div", null, "deal-details");
    details.id = "deal-detail-" + r.id;
    button.setAttribute("aria-controls", details.id);
    details.hidden = true;
    const wallet = el("section", null, "deal-wallet");
    wallet.append(el("h3", "Ανάλυση κόστους"));
    for (const [t, v] of [
      ["Τιμή αγοράς", r.purchase_price],
      ["Τέλος ταξινόμησης", r.registration_tax],
      ["Μεταφορικά", r.transport],
      ["Λοιπά έξοδα", r.other_costs],
      ["Συνολικό κόστος", total(r)],
    ]) {
      const d = el("div", null, "deal-detail-row");
      d.append(el("span", t), el("strong", money(v)));
      wallet.append(d);
    }
    details.append(wallet);
    const info = el("details", null, "deal-info");
    info.append(
      el("summary", "Πληροφορίες και εκτιμήσεις"),
      el("p", r.notes),
      el("p", "Οι τιμές είναι εκτιμήσεις και ζητούμενες τιμές αγγελιών."),
    );
    details.append(
      el(
        "p",
        "Τελευταίος έλεγχος: " +
          String(r.checked_on).split("-").reverse().join("/"),
        "deal-date",
      ),
      info,
    );
    const links = el("div", null, "deal-links");
    for (const [t, u, foreign] of [
      ["Αγγελία · " + DealCountry.name(origin) + " ↗", r.listing_url, true],
      ["Αγγελία Ελλάδας ↗", r.greek_url, false],
    ]) {
      const v = safe(u);
      if (v) {
        const l = link("", v);
        l.append(
          foreign ? foreignFlag() : flag("gr"),
          document.createTextNode(t),
        );
        l.target = "_blank";
        l.rel = "noopener noreferrer";
        links.append(l);
      }
    }
    details.append(links);
    if (safe(r.listing_url))
      details.append(
        link(
          "Υπολόγισε την αγγελία",
          "../calculator.html?listing=" +
            encodeURIComponent(r.listing_url) +
            "#calcForm",
          "deal-action",
        ),
      );
    button.setAttribute("aria-label", "Ανάλυση ευκαιρίας " + r.title);
    button.textContent = "Δες αναλυτικά";
    button.append(spec("", "M6 9l6 6 6-6"));
    button.onclick = () => {
      history.pushState({ opportunity: true }, "", "#" + a.id);
      showDeal(a);
    };
    a.addEventListener("click", (e) => {
      if (!a.closest("#deal-view") && !e.target.closest("button,a"))
        button.click();
    });
    const comparison = el("section", null, "comparison");
    comparison.append(el("h3", "Σύγκριση με την ελληνική αγορά"));
    for (const [label, amount] of [
      ["Τιμή στην Ελλάδα", Number(r.greek_price)],
      ["Συνολικό κόστος εισαγωγής", total(r)],
    ]) {
      const bar = el("meter");
      bar.max = Math.max(1, Number(r.greek_price), total(r));
      bar.value = amount;
      bar.setAttribute("aria-label", label);
      const row = el("div", null, "deal-detail-row");
      row.append(el("span", label), el("strong", money(amount)));
      comparison.append(row, bar);
    }
    comparison.append(saving.cloneNode(true));
    const infoBox = el("section", null, "specification");
    infoBox.append(
      el("h3", "Χαρακτηριστικά οχήματος"),
      specs.cloneNode(true),
      info,
      details.querySelector(".deal-date"),
      links,
    );
    info.open = true;
    details.prepend(infoBox);
    details.append(comparison);
    const action = details.querySelector(".deal-action");
    if (action) body.append(action);
    const visual = el("div", null, "deal-visual");
    visual.append(media);
    if (photos.length > 1) {
      const thumbnails = el("div", null, "thumbnails");
      const gallery = media.querySelector(".deal-gallery");
      for (const [i, img] of [...gallery.children].entries()) {
        const thumb = el("button"),
          photo = img.cloneNode();
        thumb.type = "button";
        thumb.setAttribute("aria-label", "Φωτογραφία " + (i + 1));
        thumb.setAttribute("aria-pressed", String(i === 0));
        thumb.onclick = () =>
          gallery.scrollTo({
            left: gallery.clientWidth * [...gallery.children].indexOf(img),
            behavior: "smooth",
          });
        photo.onerror = () => thumb.remove();
        thumb.append(photo);
        thumbnails.append(thumb);
      }
      gallery.addEventListener("scroll", () => {
        const index = Math.round(gallery.scrollLeft / gallery.clientWidth);
        [...thumbnails.children].forEach((button, i) =>
          button.setAttribute("aria-pressed", String(i === index)),
        );
      });
      visual.append(thumbnails);
    }
    body.append(button);
    a.append(visual, body, details);
    return a;
  }
  const view = $("deal-view"),
    back = $("back-deals");
  let previous, scroll;
  function showDeal(article) {
    if (sheet.open) sheet.close();
    if (previous) previous.replaceWith(view.querySelector("article"));
    previous = null;
    view.hidden = !article;
    grid.parentElement.classList.toggle("show-opportunity", Boolean(article));
    if (!article) {
      grid.querySelectorAll(".deal-details").forEach((n) => (n.hidden = true));
      window.scrollTo(0, scroll || 0);
      return;
    }
    scroll = window.scrollY;
    previous = document.createComment("selected listing");
    article.replaceWith(previous);
    view.append(article);
    article.querySelector(".deal-details").hidden = false;
    back.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function routeDeal() {
    const target = document.getElementById(location.hash.slice(1));
    showDeal(target?.matches(".deal-v4-card") ? target : null);
  }
  window.addEventListener("popstate", routeDeal);
  back.onclick = () => {
    if (history.state?.opportunity) history.back();
    else {
      history.replaceState(null, "", location.pathname + location.search);
      showDeal(null);
    }
  };
  function render() {
    const val = (id) => $(id).value,
      b = Number(val("deal-budget")),
      y = Number(val("deal-year")),
      g = val("deal-min");
    let f = rows.filter(
      (r) =>
        (!category || r.category === category) &&
        (!val("deal-brand") || brand(r) === val("deal-brand")) &&
        (!b || total(r) <= b) &&
        (!y || year(r) >= y) &&
        (g === "" || gain(r) >= Number(g)),
    );
    if (val("deal-sort") === "date")
      f.sort(
        (a, b) =>
          String(b.checked_on).localeCompare(String(a.checked_on)) ||
          Number(b.id) - Number(a.id),
      );
    if (val("deal-sort") === "gain") f.sort((a, b) => gain(b) - gain(a));
    if (val("deal-sort") === "price") f.sort((a, b) => total(a) - total(b));
    const filters = [
      "deal-brand",
      "deal-budget",
      "deal-year",
      "deal-min",
    ].filter((id) => val(id) !== "").length;
    toggle.textContent = "☷ Φίλτρα" + (filters ? " (" + filters + ")" : "");
    sheet.querySelector("[value=apply]").textContent =
      "Εμφάνιση αποτελεσμάτων (" + f.length + ")";
    $("deal-count").textContent =
      f.length + " " + (f.length === 1 ? "ευκαιρία" : "ευκαιρίες");
    grid.replaceChildren(...f.map(card));
    if (!f.length)
      grid.append(
        el(
          "div",
          rows.length
            ? "Δεν βρέθηκαν ευκαιρίες με αυτά τα φίλτρα."
            : "Νέες ευκαιρίες σύντομα.",
          "deal-empty",
        ),
      );
  }
  $("deal-sort").querySelector('option[value="new"]').textContent =
    "Προτεινόμενη σειρά";
  const newest = el("option", "Νεότερες");
  newest.value = "date";
  $("deal-sort").append(newest);
  chips();
  (async () => {
    try {
      const db = window.supabase.createClient(
        "https://szgsqorrcktrcfmfmqaa.supabase.co",
        "sb_publishable_lUXWzIqEGRJmaxWhCeVvqg_xq9zWcby",
        {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
          },
        },
      );
      const { data, error } = await db
        .from("import_deals")
        .select("*")
        .eq("published", true)
        .gte("expires_on", new Date().toISOString().slice(0, 10))
        .order("sort_order", { ascending: true })
        .order("id", { ascending: false })
        .limit(100);
      if (error) throw error;
      rows = data || [];
      addRange("deal-budget", rows.map(total));
      addRange("deal-min", rows.map(gain));
      for (const b of [...new Set(rows.map(brand))].sort()) {
        const o = el("option", b);
        o.value = b;
        $("deal-brand").append(o);
      }
      render();
      const target = document.getElementById(location.hash.slice(1));
      chips();
      if (target) routeDeal();
    } catch (e) {
      grid.replaceChildren(
        el("p", "Οι ευκαιρίες δεν είναι διαθέσιμες αυτή τη στιγμή."),
      );
      console.warn(e);
    }
  })();
})();
