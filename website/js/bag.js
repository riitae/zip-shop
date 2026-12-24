/* Bag page */
$(() => {
  const row = (l) => {
    const p = Store.product(l.id);
    const key = UI.esc(Store.lineKey(l));
    const full = Store.countOf(l.id) >= p.stock;
    return `<tr data-key="${key}">
      <td><div class="item">${UI.photo(p, 1, "data-static")}<div><h2><a href="product.html#${p.id}">${p.name}</a></h2><p>${COLOURS[l.colour].name}</p>${l.initials ? `<p>Initials ${UI.esc(l.initials)}, ${UI.money(SHOP.monogramPrice)}</p>` : ""}<button type="button" class="link-btn small" data-remove aria-label="Remove ${p.name}">Remove</button></div></div></td>
      <td><div class="qty" role="group" aria-label="Quantity of ${p.name}"><button type="button" data-step="-1" aria-label="One less">&minus;</button><output>${l.qty}</output><button type="button" data-step="1" aria-label="One more" ${full ? "disabled" : ""}>+</button></div></td>
      <td>${UI.money(Store.linePrice(l))}</td></tr>`;
  };

  const render = () => {
    const lines = Store.bag();
    $("#bag-full").prop("hidden", !lines.length);
    $("#bag-empty").prop("hidden", lines.length > 0);
    if (!lines.length) return;
    $("#lines").html(lines.map(row).join(""));
    Photos.apply($("#lines")[0]);
    const t = Store.totals();
    const { code, giftWrap } = Store.options();
    $("#to-free").text(t.left ? `Spend ${UI.money(t.left)} more for free delivery.` : "Your delivery is free.");
    $(".meter span").css("width", Math.min(100, 100 - (t.left / SHOP.freeDeliveryFrom) * 100) + "%");
    $("#gift").prop("checked", Boolean(giftWrap));
    $("#code").val(code || $("#code").val());
    $("#code-done").prop("hidden", !code);
    $("#sums").html([
      ["Bags", UI.money(t.subtotal)],
      ...(t.discount ? [[`Code ${UI.esc(code)}`, "&minus;" + UI.money(t.discount)]] : []),
      ...(t.wrap ? [["Gift wrap", UI.money(t.wrap)]] : []),
      ["Delivery in Kosovo", t.delivery ? UI.money(t.delivery) : "Free"]
    ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("") + `<dt class="total">Total</dt><dd class="total">${UI.money(t.total)}</dd>`);
  };

  const line = (el) => {
    const key = $(el).closest("tr").attr("data-key");
    return { key, item: Store.bag().find((l) => Store.lineKey(l) === key) };
  };
  $("#lines").on("click", "[data-step]", function () {
    const { key, item } = line(this);
    const step = Number($(this).data("step"));
    Store.setQty(key, item.qty + step);
    $("#lines tr").filter((i, el) => $(el).attr("data-key") === key).find(`[data-step="${step}"]`).trigger("focus");
  });
  $("#lines").on("click", "[data-remove]", function () {
    const { key, item } = line(this);
    Store.setQty(key, 0);
    UI.toast(`${Store.product(item.id).name} removed from your bag.`);
    $("h1").trigger("focus");
  });
  $("#gift").on("change", function () { Store.setOption("giftWrap", this.checked); });
  $("#promo").on("submit", (e) => {
    e.preventDefault();
    const code = $("#code").val().trim().toUpperCase();
    const ok = Object.hasOwn(SHOP.codes, code);
    $("#code").attr("aria-invalid", ok ? null : "true");
    $("#code-error").text(ok ? "" : code ? `${code} is not a valid code. Check the spelling.` : "Type a code first.");
    Store.setOption("code", ok ? code : "");
    if (ok) UI.toast("Code added: 10% off.");
  });
  $(document).on("store:change", render);
  render();
});
