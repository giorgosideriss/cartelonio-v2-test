(() => {
  "use strict";
  const root = new URL(".", document.currentScript.src);
  const url = (p) => new URL(p, root).href;
  const page = location.pathname;
  const active = page.endsWith("calculator.html")
    ? "calc"
    : page.endsWith("account.html")
      ? "account"
      : page.includes("/efkairies/")
        ? "deals"
        : page === root.pathname || page === root.pathname + "index.html"
          ? "home"
          : "";
  const items = [
    ["home", "Αρχική", "index.html", "M3 10 12 3l9 7v10h-6v-6H9v6H3z"],
    [
      "calc",
      "Υπολογιστής",
      "calculator.html",
      "M6 3h12v18H6z M9 7h6 M9 11h1m4 0h1m-6 4h1m4 0h1",
    ],
    [
      "deals",
      "Ευκαιρίες",
      "efkairies/",
      "M3 12l2-6h14l2 6v6H3z M3 12h18 M6 18v2m12-2v2 M6 15h2m8 0h2",
    ],
    [
      "account",
      "Λογαριασμός",
      "account.html",
      "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21v-2a8 8 0 0 1 16 0v2",
    ],
  ];
  const svg = (d) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const links = () =>
    items
      .map(
        ([id, label, path, d]) =>
          `<a href="${url(path)}" ${id === active ? 'aria-current="page"' : ""}>${svg(d)}<span>${label}</span></a>`,
      )
      .join("");
  const nav = document.createElement("header");
  nav.className = "v2-nav";
  nav.innerHTML = `<div class="v2-nav-inner"><a class="v2-logo" href="${url("index.html")}"><img src="https://cartelonio.gr/images/cartelonio-logo-web.webp" alt="Cartelonio"><b>V2</b></a><nav class="v2-desktop-links" aria-label="Κεντρική πλοήγηση">${links()}</nav><div class="v2-nav-tools"><button class="v2-theme" aria-label="Αλλαγή εμφάνισης">${svg("M20 15a8 8 0 0 1-11-11 9 9 0 1 0 11 11z")}</button><button class="v2-menu-toggle" aria-expanded="false" aria-label="Μενού">${svg("M4 6h16M4 12h16M4 18h16")}</button></div></div><nav class="v2-more" hidden aria-label="Περισσότερα"><a href="${"https://cartelonio.gr/ektelonismos/"}">Μάρκες & μοντέλα</a><a href="${url("paradeigmata.html")}">Αναλυτικά παραδείγματα</a><a href="${url("ypologismos-telous-taxinomisis-metaxeirismenou.html")}">Οδηγός εισαγωγής</a><a href="mailto:cartelonio@yahoo.com">Επικοινωνία</a></nav>`;
  document.body.prepend(nav);
  const bottom = document.createElement("nav");
  bottom.className = "v2-bottom";
  bottom.setAttribute("aria-label", "Πλοήγηση κινητού");
  bottom.innerHTML = links();
  document.body.append(bottom);
  const theme = nav.querySelector(".v2-theme");
  theme.onclick = () => {
    const next =
      document.documentElement.dataset.appearance === "dark" ? "light" : "dark";
    const old =
      document.getElementById("appearanceToggle") ||
      document.getElementById("growth-theme");
    if (old) old.click();
    else {
      document.documentElement.dataset.appearance = next;
      localStorage.setItem("cartelonio:appearance:v1", next);
    }
  };
  const menu = nav.querySelector(".v2-more");
  for (const [id, label] of [
    ["openExamplesBtn", "Τυχαία παραδείγματα"],
    ["howToUseBtn", "Οδηγίες χρήσης"],
  ]) {
    if (document.getElementById(id)) {
      const b = document.createElement("button");
      b.textContent = label;
      b.onclick = () => {
        menu.hidden = true;
        document.getElementById(id).click();
      };
      menu.append(b);
    }
  }
  const toggle = nav.querySelector(".v2-menu-toggle");
  toggle.onclick = () => {
    menu.hidden = !menu.hidden;
    toggle.setAttribute("aria-expanded", String(!menu.hidden));
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  document.querySelectorAll("[data-v2-action]").forEach(
    (b) =>
      (b.onclick = () => {
        const id = b.dataset.v2Action;
        const target = document.getElementById(id);
        if (!target) return;
        if (
          [
            "openHistoryBtn",
            "accountReferralBtn",
            "accountEmailPreferencesBtn",
          ].includes(id) &&
          !document.getElementById("authUserEmail")?.textContent
        ) {
          document.getElementById("accountButton")?.click();
          return;
        }
        target.click();
      }),
  );
  const $ = (id) => document.getElementById(id);
  const setThemeIcon = () => {
    const dark = document.documentElement.dataset.appearance === "dark";
    theme.innerHTML = svg(
      dark
        ? "M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0"
        : "M20 15a8 8 0 0 1-11-11 9 9 0 1 0 11 11z",
    );
    theme.setAttribute(
      "aria-label",
      dark ? "Φωτεινή εμφάνιση" : "Σκούρα εμφάνιση",
    );
  };
  new MutationObserver(setThemeIcon).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-appearance"],
  });
  setThemeIcon();
  const paths = {
    car: items[2][3],
    user: items[3][3],
    calc: items[1][3],
    layers: "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5",
    tag: "M3 12l9-9h9v9l-9 9z M16 8h.2",
    flash: "M14 2 4 14h7l-1 8 10-12h-7z",
    check: "M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6",
    moon: "M20 15a8 8 0 0 1-11-11 9 9 0 1 0 11 11z",
    mail: "M2 5h20v14H2z M2 5l10 8 10-8",
    settings: "M3 7h8m4 0h6M3 17h4m4 0h10M11 4h4v6h-4zM7 14h4v6H7z",
    clock: "M4 6a10 10 0 1 1-1 10 M3 2v6h6 M12 6v7l4 2",
    exit: "M10 3H4v18h6 M9 12h12l-5-5m5 5-5 5",
    pen: "M4 16 17 3l4 4L8 20l-5 1z M14 6l4 4",
    link: "M10 14l4-4M8 10l-3 3a4 4 0 0 0 6 6l3-3M16 14l3-3a4 4 0 0 0-6-6l-3 3",
  };
  const icon = (node, key) =>
    node?.insertAdjacentHTML("afterbegin", svg(paths[key]));
  document
    .querySelectorAll("[data-icon]")
    .forEach((n) => icon(n, n.dataset.icon));
  document
    .querySelectorAll(".v2-stats div:nth-child(-n+3)")
    .forEach((n, i) => icon(n, ["car", "layers", "tag"][i]));
  icon(document.querySelector(".v2-hero-actions .v2-primary"), "calc");
  icon(document.querySelector(".v2-secondary"), "car");
  document
    .querySelectorAll(".vehicle-input-mode")
    .forEach((n, i) => icon(n, ["car", "pen", "link"][i]));
  document.addEventListener("pointerdown", (e) => {
    if (!nav.contains(e.target)) {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  if (active === "account") {
    const email = $("authUserEmail"),
      list = $("recent-list");
    let lastUser;
    async function sync() {
      $("v2-balance").textContent = $("authTokenBalance").textContent;
      const user = cartelonioSession?.user;
      const signed = Boolean(user && !user.is_anonymous);
      const id = signed ? user.id : null;
      $("member-email").textContent = signed ? email.textContent : "";
      $("member-name").textContent = signed
        ? user.user_metadata?.full_name ||
          email.textContent.split("@")[0] ||
          "Το προφίλ μου"
        : "Σύνδεση / Εγγραφή";
      $("initials").textContent = signed
        ? $("member-name").textContent.slice(0, 2).toUpperCase()
        : "◎";
      $("member-out").hidden = !signed;
      if (id === lastUser) return;
      lastUser = id;
      list.textContent = signed
        ? "Φόρτωση…"
        : "Συνδέσου για να δεις τους υπολογισμούς σου.";
      $("invite-total").textContent = "—";
      $("used-total").textContent = "—";
      if (!signed) return;
      loadUsedTokens().then(() => {
        if (lastUser === id)
          $("used-total").textContent = $("tokensUsed").textContent;
      });
      cartelonioDb.rpc("get_my_referral_status").then(({ data }) => {
        if (lastUser === id)
          $("invite-total").textContent = data?.successfulInvites ?? "—";
      });
      const { data, error } = await cartelonioDb
        .from("calculation_history")
        .select("*")
        .eq("user_id", id)
        .order("created_at", { ascending: false })
        .limit(3);
      if (lastUser !== id) return;
      list.textContent = error
        ? "Δεν φορτώθηκε το ιστορικό."
        : data.length
          ? ""
          : "Δεν υπάρχουν ακόμη υπολογισμοί.";
      for (const row of data || []) {
        const btn = document.createElement("button");
        const img = new Image();
        img.alt = "";
        const label = document.createElement("span"),
          date = document.createElement("small"),
          price = document.createElement("strong");
        label.textContent =
          [row.brand, row.model, row.edition].filter(Boolean).join(" ") ||
          "Χειροκίνητος υπολογισμός";
        date.textContent = new Date(row.created_at).toLocaleDateString("el-GR");
        label.append(date);
        price.textContent =
          row.total_tax == null
            ? "—"
            : Number(row.total_tax).toLocaleString("el-GR", {
                style: "currency",
                currency: "EUR",
              });
        const frame = document.createElement("div");
        frame.append(img);
        btn.append(frame, label, price);
        btn.onclick = () => $("openHistoryBtn").click();
        list.append(btn);
        void historyImage(row, img);
      }
    }
    document.addEventListener("cartelonio:history-loaded", () => {
      lastUser = undefined;
      sync();
    });
    const watch = new MutationObserver(sync);
    for (const el of [email, $("authTokenBalance")])
      watch.observe(el, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    sync();
  }
  if (active === "calc") {
    const brand = $("brandMenu");
    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "Αναζήτηση μάρκας";
    search.setAttribute("aria-label", search.placeholder);
    const filter = () =>
      brand
        .querySelectorAll(".brand-option")
        .forEach(
          (n) =>
            (n.hidden = !n.dataset.value
              .toLowerCase()
              .includes(search.value.trim().toLowerCase())),
        );
    search.oninput = filter;
    search.onkeydown = (e) => {
      if (e.key === "Escape") {
        $("brandButton").click();
        $("brandButton").focus();
      }
    };
    new MutationObserver(() => {
      const open = brand.classList.contains("open");
      $("brandButton").setAttribute("aria-expanded", String(open));
      if (open && !brand.contains(search)) {
        brand.prepend(search);
        search.value = "";
        filter();
        search.focus();
      }
    }).observe(brand, {
      attributes: true,
      attributeFilter: ["class"],
      childList: true,
    });
    $("brandButton").addEventListener("click", () => {
      search.value = "";
      filter();
      if (brand.classList.contains("open")) search.focus();
    });
    $("continue-catalog").onclick = () => {
      const next = [
        "brandSelect",
        "yearSelect",
        "modelSelect",
        "versionSelect",
        "colorSelect",
      ]
        .map($)
        .find((s) => !s.disabled && !s.value);
      if (!next || next.id === "brandSelect") $("brandButton").click();
      else next.focus();
    };
  }
  // Keep native select values and their existing change handlers as the source of truth.
  const pickers = document.querySelectorAll(
    "#yearSelect,#modelSelect,#versionSelect,#colorSelect,#deal-brand",
  );
  if (pickers.length) {
    const popup = document.createElement("dialog");
    popup.className = "option-picker";
    popup.innerHTML =
      '<header><strong></strong><button type="button" aria-label="Κλείσιμο">×</button></header><input type="search" aria-label="Αναζήτηση" placeholder="Αναζήτηση…"><div></div>';
    popup.setAttribute("aria-label", "Επιλογή");
    const input = popup.querySelector("input"),
      list = popup.querySelector("div");
    popup.querySelector("button").onclick = () => popup.close();
    popup.onclick = (e) => {
      if (e.target === popup) popup.close();
    };
    popup.onkeydown = (e) => {
      if (e.key === "Enter" && e.target === input) {
        e.preventDefault();
        list.firstElementChild?.click();
      }
    };
    for (const select of pickers) {
      const open = () => {
        if (select.disabled) return;
        const required = [
          "brandSelect",
          "yearSelect",
          "modelSelect",
          "versionSelect",
        ];
        const prior = required.slice(
          0,
          Math.max(0, required.indexOf(select.id)),
        );
        const missing = prior.find((id) => $(id) && !$(id).value);
        if (missing) {
          if (missing === "brandSelect") $("brandButton").click();
          else $(missing).focus();
          return;
        }
        if (!select.options.length) return;
        const host = document.body;
        host.append(popup);
        popup.querySelector("strong").textContent =
          select
            .closest(".field-block")
            ?.querySelector("label")
            ?.textContent.trim() || "Μάρκα";
        input.value = "";
        input.oninput = () => {
          list.replaceChildren();
          for (const option of select.options) {
            if (
              option.disabled ||
              option.hidden ||
              (!option.value && select.id !== "deal-brand") ||
              !option.text.toLowerCase().includes(input.value.toLowerCase())
            )
              continue;
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = option.text;
            b.setAttribute("aria-pressed", String(option.selected));
            b.onclick = () => {
              popup.close();
              select.focus();
              if (select.value === option.value) return;
              select.value = option.value;
              for (const type of ["input", "change"])
                select.dispatchEvent(new Event(type, { bubbles: true }));
            };
            list.append(b);
          }
        };
        input.oninput();
        popup.showModal();
        input.focus();
      };
      select.addEventListener("mousedown", (e) => {
        if (e.button === 0) e.preventDefault();
      });
      select.addEventListener("click", (e) => {
        e.preventDefault();
        if (!popup.open) open();
      });
      select.addEventListener("keydown", (e) => {
        if (["Enter", " "].includes(e.key)) {
          e.preventDefault();
          open();
        }
      });
    }
  }
  // Preserve incoming old calculator URLs and authentication callbacks.
  if (active === "home" && (location.search || location.hash)) {
    const q = new URLSearchParams(location.search);
    if (
      [
        "listing",
        "brand",
        "model",
        "account",
        "code",
        "token_hash",
        "ref",
        "session_id",
        "payment",
        "type",
      ].some((k) => q.has(k)) ||
      /calcForm|access_token|refresh_token|type=recovery/.test(location.hash)
    ) {
      location.replace(
        url("calculator.html") + location.search + location.hash,
      );
    }
  }
})();
