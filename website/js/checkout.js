/* Checkout page */
$(() => {
  $("#country").html(Object.entries(SHOP.delivery).map(([key, c]) => `<option value="${key}">${c.name}</option>`).join(""));
  const country = () => $("#country").val();
  let done = false;

  const render = () => {
    if (done) return;
    const lines = Store.bag();
    $("#checkout").prop("hidden", !lines.length);
    $("#nothing").prop("hidden", lines.length > 0);
    if (!lines.length) return;
    const t = Store.totals(country());
    const place = SHOP.delivery[country()];
    $("#mini").html(lines.map((l) => `<li><span>${l.qty} × ${Store.product(l.id).name}, ${COLOURS[l.colour].name.toLowerCase()}${l.initials ? ", " + UI.esc(l.initials) : ""}</span><span>${UI.money(Store.linePrice(l))}</span></li>`).join(""));
    $("#sums").html([
      ...(t.discount ? [["Discount", "&minus;" + UI.money(t.discount)]] : []),
      ...(t.wrap ? [["Gift wrap", UI.money(t.wrap)]] : []),
      [`Delivery to ${place.name}`, t.delivery ? UI.money(t.delivery) : "Free"]
    ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("") + `<dt class="total">Total</dt><dd class="total">${UI.money(t.total)}</dd>`);
    $("#arrival").text(`Arrives by ${UI.longDate(UI.addWorkingDays(new Date(), place.days))}.`);
    const local = country() === "XK";
    $("#cash").prop("disabled", !local);
    $("#cash-note").text(local ? "Pay the courier when your bag arrives." : "Only in Kosovo.");
    if (!local && $("#cash").prop("checked")) $("#bank").prop("checked", true);
  };

  $("#country").on("change", render);
  $(document).on("store:change", render);

  UI.handleForm("#checkout-form", (data, $form) => {
    const $button = $form.find("[type=submit]").prop("disabled", true).text("Placing order");
    setTimeout(() => {
      const place = SHOP.delivery[data.country];
      const total = Store.totals(data.country).total;
      const now = new Date();
      const number = "ZP-" + UI.isoDate(now).slice(2).replaceAll("-", "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
      done = true;
      $("#done-title").text(`Thank you, ${UI.titleCase(data.name).split(" ")[0]}`);
      $("#done-number").text(number);
      $("#done-text").text(`${UI.money(total)}, ${data.payment === "cash" ? "to pay in cash when it arrives" : "to pay by bank transfer"}. Your order goes to ${data.address.trim()}, ${UI.titleCase(data.city)}, ${place.name} and arrives by ${UI.longDate(UI.addWorkingDays(now, place.days))}.`);
      $("#checkout, #checkout-head").prop("hidden", true);
      $("#done").prop("hidden", false)[0].focus({ preventScroll: true });
      $button.prop("disabled", false);
      Store.clear();
      window.scrollTo(0, 0);
    }, 700);
  });
  render();
});
