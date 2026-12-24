/* Shop page: search, filter and sort */
$(() => {
  const start = { search: "", categories: [], colours: [], max: 160, saved: false, sort: "favourites" };
  let state = { ...start };

  $("#categories").append(Object.entries(CATEGORIES).map(([key, name]) => {
    const n = PRODUCTS.filter((p) => p.category === key).length;
    return `<label class="check"><input type="checkbox" name="category" value="${key}">${name} (${n})</label>`;
  }).join(""));
  $("#colours").html(Object.entries(COLOURS).map(([key, c]) => `<label class="swatch" title="${c.name}"><input type="checkbox" name="colour" value="${key}" aria-label="${c.name}"><span style="--c:${c.hex}"></span></label>`).join(""));

  const SORTS = {
    favourites: (a, b) => Number(b.favourite || 0) - Number(a.favourite || 0),
    newest: (a, b) => new Date(b.added) - new Date(a.added),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name)
  };
  const matches = (p) => {
    const words = state.search.toLowerCase().split(/\s+/).filter(Boolean);
    const text = [p.name, p.kind, p.material, CATEGORIES[p.category], ...p.colours.map((c) => COLOURS[c].name)].join(" ").toLowerCase();
    return words.every((w) => text.includes(w))
      && (!state.categories.length || state.categories.includes(p.category))
      && (!state.colours.length || p.colours.some((c) => state.colours.includes(c)))
      && p.price <= state.max
      && (!state.saved || Store.saved().includes(p.id));
  };

  const render = () => {
    const list = PRODUCTS.filter(matches).sort(SORTS[state.sort]);
    UI.renderCards("#results", list);
    $("#results").toggle(list.length > 0);
    $("#empty").prop("hidden", list.length > 0);
    $("#empty h2").text(state.saved && !Store.saved().length ? "No saved bags yet" : "No bags match those filters");
    $("#empty p").text(state.saved && !Store.saved().length ? "Tap the heart on a bag to keep it here." : "Try another colour or a higher price.");
    $("#result-count").text(UI.plural(list.length, "bag"));
    $("#max-price").text(UI.money(state.max));
  };

  const checked = (name) => $(`input[name=${name}]:checked`).map((i, el) => el.value).get();
  const readControls = () => {
    state = { search: $("#search").val().trim(), categories: checked("category"), colours: checked("colour"), max: Number($("#price").val()), saved: $("#saved-only").prop("checked"), sort: $("#sort").val() };
    render();
  };
  const reset = () => { $("#filters")[0].reset(); $("#sort").val(start.sort); state = { ...start }; };

  /* Links such as shop.html#tote or shop.html#saved open with that filter on */
  const readHash = () => {
    const hash = location.hash.slice(1);
    if (hash !== "saved" && !CATEGORIES[hash]) return render();
    reset();
    if (hash === "saved") $("#saved-only").prop("checked", true);
    else $(`input[name=category][value=${hash}]`).prop("checked", true);
    readControls();
  };

  let wait;
  $("#search").on("input", () => { clearTimeout(wait); wait = setTimeout(readControls, 180); });
  $("#filters").on("change", readControls).on("submit", (e) => {
    e.preventDefault();
    readControls();
    if ($("#filters").hasClass("open")) $(".filter-toggle").trigger("click");
    $("#result-count")[0].scrollIntoView({ block: "center" });
  });
  $("#price").on("input", readControls);
  $("#sort").on("change", readControls);
  $("#clear, #empty button").on("click", () => { reset(); render(); });
  $(".filter-toggle").on("click", function () {
    const open = $("#filters").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", String(open)).text(open ? "Hide filters" : "Show filters");
  });
  $(document).on("click", "[data-save]", () => { if (state.saved) render(); });
  $(window).on("hashchange", readHash);
  readHash();
});
