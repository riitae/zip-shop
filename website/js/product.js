/* Product page: the bag is chosen by the hash, for example product.html#morello */
$(() => {
  const TITLE = document.title;
  let p;
  let qty = 1;

  const room = () => p.stock - Store.countOf(p.id);
  const showQty = () => {
    qty = Math.max(1, Math.min(qty, Math.max(1, room())));
    $("#qty").text(qty);
    $("#less").prop("disabled", qty <= 1);
    $("#more").prop("disabled", qty >= room());
    $("#stock").text(room() < 1 ? "Every one we have is already in your bag." : p.stock < 5 ? `Only ${p.stock} left.` : "In stock.");
  };
  const showPrice = () => $("#price").text(UI.money(p.price + ($("#initials").val().trim() ? SHOP.monogramPrice : 0)));
  const showPhoto = (n) => {
    $("#main-photo").html(UI.photo(p, n));
    Photos.apply($("#main-photo")[0]);
    $("#thumbs button").each((i, el) => $(el).attr("aria-current", String(i + 1 === n)));
  };

  /* Shows only the photos that exist */
  const renderThumbs = () => {
    const filled = [1, 2, 3, 4].filter((n) => Photos.has(`${p.id}-${n}`));
    $("#thumbs").html(filled.map((n) => `<button type="button" aria-label="Show photo ${n}">${UI.photo(p, n, "data-static")}</button>`).join("")).toggle(filled.length > 1);
    Photos.apply($("#thumbs")[0]);
  };

  const render = () => {
    p = Store.product(location.hash.slice(1)) || PRODUCTS[0];
    qty = 1;
    document.title = `${p.name}, ${p.kind.toLowerCase()} | Zip`;
    $("meta[name=description]").attr("content", `${p.name}: ${p.text}`.slice(0, 155));
    $("[data-name]").text(p.name);
    $("#kind").text(p.kind);
    $("#text").text(p.text);
    $("#crumb-category").attr("href", "shop.html#" + p.category).text(CATEGORIES[p.category]);
    $("#save-slot").html(UI.saveButton(p));

    $("#colour-options").html(p.colours.map((c, i) => `<label class="swatch" title="${COLOURS[c].name}"><input type="radio" name="colour" value="${c}" aria-label="${COLOURS[c].name}" ${i ? "" : "checked"}><span style="--c:${COLOURS[c].hex}"></span></label>`).join(""));
    $("#colour-name").text(COLOURS[p.colours[0]].name);
    $("#initials").val("").removeAttr("aria-invalid");
    $("#initials-error").text("");
    $("#patch").text("abc");

    renderThumbs();
    showPhoto(1);

    const facts = { Material: p.material, "Width, height, depth": p.size.join(" × ") + " cm", Weight: `${p.weight} g`, "Fits": p.fits };
    $("#facts").html(Object.entries(facts).map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join(""));
    $("#arrives").text(`Order today and it arrives in Kosovo by ${UI.longDate(UI.addWorkingDays(new Date(), SHOP.delivery.XK.days))}.`);
    showPrice();
    showQty();

    const related = PRODUCTS.filter((x) => x.id !== p.id)
      .sort((a, b) => (b.category === p.category) - (a.category === p.category) || Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
      .slice(0, 4);
    UI.renderCards("#related", related);
  };

  $("#thumbs").on("click", "button", function () { showPhoto($(this).index() + 1); });
  $("#colour-options").on("change", "input", function () { $("#colour-name").text(COLOURS[this.value].name); });
  $("#less").on("click", () => { qty -= 1; showQty(); });
  $("#more").on("click", () => { qty += 1; showQty(); });
  $("#initials").on("input", function () { $("#patch").text(this.value.trim().toUpperCase() || "abc"); showPrice(); });
  UI.handleForm("#buy-form", (data) => {
    UI.addToBag({ id: p.id, colour: data.colour, initials: data.initials.trim().toUpperCase(), qty });
    qty = 1;
    showQty();
  });
  $(document).on("store:change", showQty);
  $(document).on("photos:ready photos:change", () => {
    const current = $("#thumbs [aria-current=true]").index() + 1;
    renderThumbs();
    $("#thumbs button").eq(Math.max(0, current - 1)).attr("aria-current", "true");
  });
  $(window).on("hashchange", () => { render(); window.scrollTo(0, 0); });
  if (!Store.product(location.hash.slice(1))) document.title = TITLE;
  render();
});
