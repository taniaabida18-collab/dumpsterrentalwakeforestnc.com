const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
const parents = document.querySelectorAll(".nav-parent");

function setMenu(button, open) {
  button.setAttribute("aria-expanded", String(open));
  button.parentElement.classList.toggle("is-open", open);
}

function closeMenus(except) {
  parents.forEach((button) => {
    if (button !== except) setMenu(button, false);
  });
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  parents.forEach((button) => {
    button.addEventListener("click", () => {
      closeMenus(button);
      setMenu(button, button.getAttribute("aria-expanded") !== "true");
    });
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenus();
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) closeMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = document.querySelector('.nav-parent[aria-expanded="true"]');
    closeMenus();
    if (open) open.focus();
  });
}

/* Floating call button and lead popup */
(function () {
  const TEL = "tel:+19842376242";
  const phone = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';

  const fab = document.createElement("a");
  fab.className = "float-call";
  fab.href = TEL;
  fab.setAttribute("aria-label", "Call about dumpster rental: (984) 237-6242");
  fab.innerHTML = phone + "<span>Call About Dumpster Rental</span>";
  document.body.appendChild(fab);

  const path = location.pathname;
  if (/privacy-policy|terms-and-conditions|disclaimer/.test(path)) return;

  let seen = false;
  try { seen = sessionStorage.getItem("dpPopupSeen") === "1"; } catch (e) {}
  if (seen) return;

  const icon = (d) => '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  const wrap = document.createElement("div");
  wrap.className = "dp-popup";
  wrap.innerHTML =
    '<div class="dp-dialog" role="dialog" aria-modal="true" aria-labelledby="dp-title">' +
    '<div class="dp-head"><p class="dp-kicker">Wake Forest Roll-Off Dumpsters</p>' +
    '<h2 class="dp-title" id="dp-title">Still staring at that pile of junk?</h2></div>' +
    '<button class="dp-close" type="button" aria-label="Close">&times;</button>' +
    '<div class="dp-body"><ul class="dp-list">' +
    "<li>" + icon('<rect x="1" y="7" width="15" height="10" rx="1"/><path d="M16 10h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="19" cy="18" r="2"/>') + "<span><strong>That pile won’t haul itself.</strong> A 20-yard dumpster holds about 6 to 8 pickup-truck loads, so one driveway delivery replaces a weekend of dump runs.</span></li>" +
    "<li>" + icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5"/><path d="M12 16h.01"/>') + "<span><strong>The wrong size costs you twice.</strong> Too small means a second rental. Tell us your project and we’ll size it on the call.</span></li>" +
    "<li>" + icon('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>') + "<span><strong>Delivery is included.</strong> Choose 1, 3 or 7 days, with your price confirmed when you book.</span></li>" +
    "</ul>" +
    '<a class="dp-cta" href="' + TEL + '">' + phone + "<span>Call (984) 237-6242 — Same Day</span></a>" +
    '<p class="dp-sub">Prices from $270. 7 to 40-yard dumpsters. <a href="/what-size-dumpster-do-i-need-wake-forest-nc/">Compare sizes &rarr;</a></p>' +
    '<p class="dp-fine">Same-day delivery is subject to provider participation, location, container availability and demand. Availability is not guaranteed. <a href="/disclaimer/">Disclaimer</a></p>' +
    "</div></div>";
  document.body.appendChild(wrap);

  const closeBtn = wrap.querySelector(".dp-close");
  let lastFocus = null;
  let shown = false;

  function open() {
    if (shown) return;
    if (document.querySelector("#primary-nav.is-open")) return;
    shown = true;
    try { sessionStorage.setItem("dpPopupSeen", "1"); } catch (e) {}
    lastFocus = document.activeElement;
    wrap.classList.add("is-open");
    document.documentElement.classList.add("popup-open");
    closeBtn.focus();
    cleanup();
  }
  function close() {
    wrap.classList.remove("is-open");
    document.documentElement.classList.remove("popup-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  closeBtn.addEventListener("click", close);
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  document.addEventListener("keydown", (e) => {
    if (!wrap.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const f = wrap.querySelectorAll("a, button");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  const timer = setTimeout(open, 20000);
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (h > 0 && scrollY / h > 0.45) open();
  }
  function onLeave(e) { if (e.clientY <= 0 && !e.relatedTarget) open(); }
  function cleanup() {
    clearTimeout(timer);
    removeEventListener("scroll", onScroll);
    document.removeEventListener("mouseout", onLeave);
  }
  addEventListener("scroll", onScroll, { passive: true });
  if (matchMedia("(hover: hover)").matches) document.addEventListener("mouseout", onLeave);
})();

/* Quote forms: send through Web3Forms when a key is set, otherwise open a pre-filled email. */
(function () {
  const forms = document.querySelectorAll(".quote-form");
  forms.forEach((form) => {
    const status = form.querySelector(".qf-status");
    const say = (msg, ok) => { status.textContent = msg; status.className = "qf-status " + (ok ? "ok" : "err"); };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.botcheck && form.botcheck.checked) return;
      let bad = null;
      form.querySelectorAll("[required]").forEach((el) => {
        const empty = el.type === "checkbox" ? !el.checked : !el.value.trim();
        el.classList.toggle("is-invalid", empty);
        if (empty && !bad) bad = el;
      });
      if (bad) { say("Please fill in the required fields and tick the consent box.", false); bad.focus(); return; }
      const data = new FormData(form);
      const key = data.get("access_key");
      const lines = [["Name", "name"], ["Phone", "phone"], ["Email", "email"], ["Delivery address / ZIP", "address"], ["Dumpster size", "size"], ["Rental period", "rental_period"], ["Project type", "project"], ["Preferred delivery date", "delivery_date"], ["Details", "details"]]
        .map(([label, k]) => label + ": " + (data.get(k) || "-")).join("\n");
      const mailto = () => {
        location.href = "mailto:" + form.dataset.email + "?subject=" + encodeURIComponent("Dumpster rental quote request") + "&body=" + encodeURIComponent(lines + "\n\nSent from the quote form on dumpsterrentalwakeforestnc.com");
        say("Your email app should open with your request filled in. Press send, or call (984) 237-6242.", true);
      };
      if (!key || key.indexOf("YOUR_") === 0) { mailto(); return; }
      const btn = form.querySelector(".qf-submit"); btn.disabled = true; say("Sending your request...", true);
      try {
        const res = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: data });
        const json = await res.json();
        if (json.success) { form.reset(); say("Thanks! Your request was sent. We'll be in touch soon, or call (984) 237-6242 if it's urgent.", true); }
        else { mailto(); }
      } catch (err) { mailto(); }
      btn.disabled = false;
    });
  });
})();
