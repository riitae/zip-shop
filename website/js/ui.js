/* Shared helpers: text, dates, form checks, product cards, header */
const UI = (() => {
  const LANG = "en-GB";

  /* Strings */
  const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => new Intl.NumberFormat(LANG, { style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const titleCase = (text) => text.trim().toLowerCase().split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

  /* Dates */
  const addDays = (date, days) => { const d = new Date(date); d.setDate(d.getDate() + days); return d; };
  const addWorkingDays = (date, days) => {
    let d = new Date(date);
    while (days > 0) { d = addDays(d, 1); if (d.getDay() % 6 !== 0) days -= 1; }
    return d;
  };
  const longDate = (date) => date.toLocaleDateString(LANG, { weekday: "long", day: "numeric", month: "long" });
  const isoDate = (date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");

  /* Form checks. A field lists its rules in data-rules="required email". */
  const RULES = {
    required: (v, el) => (el.type === "checkbox" ? el.checked : v !== "") || (el.dataset.empty || "Fill in this field."),
    email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter an email like name@example.com.",
    phone: (v) => !v || /^\+?\d{8,15}$/.test(v.replace(/[\s()/-]/g, "")) || "Enter a phone number with 8 to 15 digits, like +383 44 123 456.",
    name: (v) => !v || /^[\p{L}][\p{L}\s'.-]+$/u.test(v) || "Use letters only, at least two.",
    long: (v) => !v || v.length >= 15 || "Write a little more, at least 15 characters.",
    past: (v) => !v || new Date(v + "T00:00") < new Date() || "Choose a date in the past.",
    initials: (v) => !v || /^\p{L}{1,3}$/u.test(v) || "Use one to three letters, without spaces."
  };
  const checkField = (el) => {
    const value = $(el).val().trim();
    const results = (el.dataset.rules || "").split(" ").filter(Boolean).map((rule) => RULES[rule](value, el));
    const message = results.find((r) => r !== true) || "";
    let $error = $("#" + el.id + "-error");
    if (!$error.length) $error = $('<p class="error" role="alert">').attr("id", el.id + "-error").insertAfter($(el).closest(".check").length ? $(el).closest(".check") : el);
    $error.text(message);
    const hint = document.getElementById(el.id + "-hint") ? el.id + "-hint " : "";
    $(el).attr("aria-invalid", message ? "true" : null).attr("aria-describedby", (hint + (message ? el.id + "-error" : "")).trim() || null);
    return !message;
  };
  /* onValid runs with an object of the form's values */
  const handleForm = (selector, onValid) => {
    const $form = $(selector).attr("novalidate", "");
    const fields = () => $form.find("[data-rules]").toArray();
    $form.on("blur", "[data-rules]", function () { if (this.value) checkField(this); });
    $form.on("input change", "[aria-invalid]", function () { checkField(this); });
    $form.on("submit", (event) => {
      event.preventDefault();
      const wrong = fields().filter((el) => !checkField(el));
      if (wrong.length) return wrong[0].focus();
      onValid(Object.fromEntries(new FormData($form[0])), $form);
    });
  };

  /* Messages */
  let toastTimer;
  const toast = (text, link) => {
    clearTimeout(toastTimer);
    const $toast = $("#toast").stop(true, true).empty();
    $('<img src="images/emblem.svg" alt="">').appendTo($toast);
    $("<span>").text(text).appendTo($toast);
    if (link) $("<a>").attr("href", link.href).text(link.text).appendTo($toast);
    $toast.css("display", "flex").hide().fadeIn(180);
    toastTimer = setTimeout(() => $toast.fadeOut(300), 4500);
  };

  /* Product cards */
  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C5 15.500 2.500 12 3.500 8c1-3.500 6-4.500 8.500-.500C14.500 3.500 19.500 4.500 20.500 8c1 4-1.500 7.500-8.500 12.500z"/></svg>';
  const saveButton = (p) => {
    const on = Store.saved().includes(p.id);
    return `<button type="button" class="save" data-save="${p.id}" aria-pressed="${on}" aria-label="Save ${p.name}">${heart}</button>`;
  };
  const isNew = (p) => (new Date() - new Date(p.added)) / 864e5 < 30;
  const photo = (p, n = 1, extra = "") => `<figure class="photo tone-${p.tone}" data-photo="${p.id}-${n}" ${extra}><img src="images/placeholder-${p.tone}.svg" alt="${p.name}, ${p.kind.toLowerCase()} in ${COLOURS[p.colours[0]].name.toLowerCase()}${n > 1 ? `, photo ${n}` : ""}" width="400" height="440"></figure>`;
  const card = (p) => `
    <li class="card">
      ${photo(p)}
      ${p.stock < 5 ? `<span class="flag">Only ${p.stock} left</span>` : isNew(p) ? '<span class="flag">New</span>' : ""}
      ${saveButton(p)}
      <h3><a href="product.html#${p.id}">${p.name}</a></h3>
      <p class="kind">${p.kind}</p>
      <div class="dots" role="img" aria-label="Colours: ${p.colours.map((c) => COLOURS[c].name).join(", ")}">${p.colours.map((c) => `<span class="dot" style="--c:${COLOURS[c].hex}"></span>`).join("")}</div>
      <div class="row"><span class="price">${money(p.price)}</span><button type="button" class="btn" data-quick-add="${p.id}" aria-label="Add to bag: ${p.name}">Add to bag</button></div>
    </li>`;
  const renderCards = (selector, list) => { const $el = $(selector).html(list.map(card).join("")); Photos.apply($el[0]); };

  const addToBag = (line) => {
    const p = Store.product(line.id);
    const added = Store.add(line);
    if (!added) return toast(`You already have every ${p.name} we have in stock.`, { href: "bag.html", text: "View bag" });
    const $link = $(".bag-link").addClass("pop");
    setTimeout(() => $link.removeClass("pop"), 500);
    toast(added < line.qty ? `Only ${added} more ${p.name} in stock, added to your bag.` : `${p.name} in ${COLOURS[line.colour].name.toLowerCase()} is in your bag.`, { href: "bag.html", text: "View bag" });
  };

  /* Accordions */
  const accordion = () => $(document).on("click", ".accordion button", function () {
    const open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!open));
    $("#" + $(this).attr("aria-controls")).stop(true, true).slideToggle(220);
  });

  /* Runs on every page */
  $(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) $.fx.off = true;
    const refresh = () => {
      const n = Store.count();
      $("[data-bag-count]").text(n);
      $(".bag-link").attr("aria-label", `Bag, ${plural(n, "item")}`);
    };
    refresh();
    $(document).on("store:change", refresh);
    $(window).on("storage", () => $(document).trigger("store:change"));

    $(".menu-btn").on("click", function () {
      const open = $("#site-nav").toggleClass("open").hasClass("open");
      $(this).attr("aria-expanded", String(open)).text(open ? "Close" : "Menu");
    });
    $(document).on("keydown", (e) => {
      if (e.key === "Escape" && $("#site-nav").hasClass("open")) $(".menu-btn").trigger("click").trigger("focus");
    });
    $(document).on("click", "[data-quick-add]", function () {
      const p = Store.product($(this).data("quick-add"));
      addToBag({ id: p.id, colour: p.colours[0], qty: 1 });
    });
    $(document).on("click", "[data-save]", function () {
      const p = Store.product($(this).data("save"));
      const on = Store.toggleSaved(p.id);
      $(`[data-save="${p.id}"]`).attr("aria-pressed", String(on));
      toast(on ? `${p.name} saved.` : `${p.name} removed from saved bags.`, on ? { href: "shop.html#saved", text: "View saved" } : null);
    });
    accordion();
    $("[data-year]").text(new Date().getFullYear());
  });

  return { esc, money, plural, titleCase, addDays, addWorkingDays, longDate, isoDate, handleForm, checkField, toast, card, renderCards, photo, saveButton, addToBag };
})();
