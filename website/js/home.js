/* Home page: restock week, favourites, newsletter, club */
$(() => {
  /* Restock week. After the last restock on Sunday it moves to next week. */
  const at = (day, hour) => { const d = new Date(day); d.setHours(hour, 0, 0, 0); return d; };
  const buildWeek = (now) => {
    const monday = at(UI.addDays(now, -((now.getDay() + 6) % 7)), 0);
    const sunday = UI.addDays(monday, 6);
    const start = now > at(sunday, SHOP.restocks[0].hour) ? UI.addDays(monday, 7) : monday;
    return Array.from({ length: 7 }, (_, i) => {
      const day = UI.addDays(start, i);
      const plan = SHOP.restocks[day.getDay()];
      return { day, plan, time: plan ? at(day, plan.hour) : null };
    });
  };

  const now = new Date();
  const week = buildWeek(now);
  const next = week.find((d) => d.time > now);
  const ring = '<svg class="ring" viewBox="0 0 120 200" preserveAspectRatio="none" aria-hidden="true"><path d="M70 6C30 2 8 40 6 96c-2 60 20 98 56 98 34 0 54-40 52-100C112 40 92 8 52 8 38 9 28 14 20 24" fill="none" stroke="#a9acff" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';

  $("#week").html(week.map(({ day, plan, time }) => {
    const date = `<time datetime="${UI.isoDate(day)}"><span>${day.toLocaleDateString("en-GB", { month: "short", day: "2-digit" })}</span><span>${day.toLocaleDateString("en-GB", { weekday: "short" })}</span></time>`;
    if (!plan) return `<li class="day none">${date}<p>No restock</p></li>`;
    const p = Store.product(plan.id);
    const isNext = time === next.time;
    return `<li class="day">${isNext ? ring : ""}${date}<img src="images/stickers/${plan.icon}.svg" alt=""><a href="product.html#${p.id}">${p.name} ${p.kind.toLowerCase()}</a><p class="when">${time < now ? "Back now" : String(plan.hour).padStart(2, "0") + ":00"}</p></li>`;
  }).join(""));

  const tick = () => {
    const minutes = Math.max(0, Math.floor((next.time - new Date()) / 60000));
    const parts = [[Math.floor(minutes / 1440), "day"], [Math.floor(minutes / 60) % 24, "hour"], [minutes % 60, "minute"]];
    const text = parts.filter(([n], i) => n > 0 || i === 2).map(([n, word]) => UI.plural(n, word)).join(", ");
    $("#countdown").text(minutes ? `${Store.product(next.plan.id).name} is back in ${text}.` : `${Store.product(next.plan.id).name} is back now.`);
  };
  tick();
  setInterval(tick, 30000);

  UI.renderCards("#favourites", PRODUCTS.filter((p) => p.favourite));

  UI.handleForm("#newsletter", (data, $form) => {
    $form.html('<p class="label" role="status" tabindex="-1"></p>').find("p").text(`Done. The restock list will go to ${data.email}.`).trigger("focus");
  });

  /* Club: gives the discount code, and works out the next birthday */
  const daysToBirthday = (value) => {
    const [, month, day] = value.split("-").map(Number);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let date = new Date(today.getFullYear(), month - 1, day);
    if (date < today) date = new Date(today.getFullYear() + 1, month - 1, day);
    return Math.round((date - today) / 864e5);
  };
  UI.handleForm("#club-form", (data, $form) => {
    const first = UI.titleCase(data.name).split(" ")[0];
    const days = data.birthday ? daysToBirthday(data.birthday) : null;
    const birthday = days === null ? "" : days === 0 ? "Happy birthday today!" : `Your birthday is in ${UI.plural(days, "day")}. We have made a note of it.`;
    const $done = $(`<div tabindex="-1" role="status"><h3></h3><p></p><p class="code">CHERRY10</p><p></p><a class="btn" href="shop.html">Shop the bags</a></div>`).css("text-align", "center");
    $done.find("h3").text(`Welcome to the club, ${first}`);
    $done.find("p").eq(0).text("This code takes 10% off your order. It is already in your bag.");
    $done.find("p").eq(2).text(birthday);
    Store.setOption("code", "CHERRY10");
    $form.slideUp(220, () => { $form.replaceWith($done); $done.trigger("focus"); });
  });
});
