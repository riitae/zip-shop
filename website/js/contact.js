/* Contact page: opening hours, message form */
$(() => {
  /* The shop's own clock, wherever the visitor is */
  const shopNow = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Belgrade" }));
  const today = shopNow.getDay();
  const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const clock = (h) => String(h).padStart(2, "0") + ":00";

  $("#hours").html([1, 2, 3, 4, 5, 6, 0].map((d) => `<tr class="${d === today ? "today" : ""}"><th scope="row">${names[d]}</th><td>${SHOP.hours[d] ? SHOP.hours[d].map(clock).join(" to ") : "Closed"}</td></tr>`).join(""));

  const hours = SHOP.hours[today];
  const time = shopNow.getHours() + shopNow.getMinutes() / 60;
  const nextOpen = () => {
    const ahead = [0, 1, 2, 3].find((n) => { const h = SHOP.hours[(today + n) % 7]; return h && (n > 0 || time < h[0]); });
    const day = (today + ahead) % 7;
    return `${ahead === 0 ? "today" : ahead === 1 ? "tomorrow" : "on " + names[day]} at ${clock(SHOP.hours[day][0])}`;
  };
  $("#open-now").text(hours && time >= hours[0] && time < hours[1] ? `Open now, until ${clock(hours[1])}.` : `Closed now. We open ${nextOpen()}.`);

  $("#message").on("input", function () { $("#message-count").text(`${this.value.length} of ${this.maxLength} characters`); });
  $("#topic").on("change", function () { 
    const $field = $("#order-field").stop(true, true);
    if (this.value === "order") $field.css("display", "grid").hide().slideDown(200);
    else $field.slideUp(200);
  });

  UI.handleForm("#contact-form", (data, $form) => {
    $form[0].reset();
    $("#order-field").hide();
    $("#message-count").text("0 of 600 characters");
    $("#contact-done").prop("hidden", false).find("p").text(`Thank you, ${UI.titleCase(data.name).split(" ")[0]}. We will answer at ${data.email} by ${UI.longDate(UI.addWorkingDays(new Date(), 1))}.`);
    $("#contact-done").trigger("focus");
  });
});
