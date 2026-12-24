/* Fills every [data-photo] slot from photo-config.js, or from a picture
   added with the "Add photo" button (kept in this browser only). */
const Photos = (() => {
  const cache = {};
  let db = null;

  const ready = new Promise((resolve) => {
    let request;
    try { request = indexedDB.open("zip-photos", 1); } catch (e) { return resolve(); }
    request.onupgradeneeded = () => request.result.createObjectStore("photos");
    request.onerror = () => resolve();
    request.onsuccess = () => {
      db = request.result;
      const cursor = db.transaction("photos").objectStore("photos").openCursor();
      cursor.onerror = () => resolve();
      cursor.onsuccess = () => {
        if (!cursor.result) return resolve();
        cache[cursor.result.key] = cursor.result.value;
        cursor.result.continue();
      };
    };
  });

  const write = (slot, value) => {
    if (!db) return;
    const store = db.transaction("photos", "readwrite").objectStore("photos");
    value ? store.put(value, slot) : store.delete(slot);
  };

  const source = (slot) => {
    const file = PHOTO_CONFIG.files[slot];
    return cache[slot] || (file ? PHOTO_CONFIG.folder + file : "");
  };

  /* Shrinks a picture to 1400px so that it loads quickly */
  const shrink = (file) => new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("not an image")); };
    img.onload = () => {
      const scale = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/webp", 0.86));
    };
    img.src = url;
  });

  const apply = (root = document) => {
    $(root).find("[data-photo]").addBack("[data-photo]").each(function () {
      const $slot = $(this);
      const slot = $slot.attr("data-photo");
      const $img = $slot.children("img");
      if (!$img.attr("data-empty")) $img.attr("data-empty", $img.attr("src"));
      const src = source(slot);
      $slot.toggleClass("filled", Boolean(src));
      $img.attr("src", src || $img.attr("data-empty"));
      $slot.children(".photo-tools").remove();
      if (!PHOTO_CONFIG.editable || $slot.is("[data-static]") || (src && !cache[slot])) return;
      const name = $img.attr("alt");
      const $tools = $('<div class="photo-tools">');
      if (!src) $('<button type="button" data-photo-add>').text("Add photo").attr("aria-label", "Add photo: " + name).appendTo($tools);
      else $('<button type="button" data-photo-remove>').text("Remove").attr("aria-label", "Remove photo: " + name).appendTo($tools);
      $slot.append($tools);
    });
  };

  const refresh = (slot) => $(`[data-photo="${slot}"]`).each((i, el) => apply(el));

  $(() => {
    let target = "";
    const $input = $('<input type="file" accept="image/*" hidden aria-label="Choose a photo">').appendTo("body");
    $(document).on("click", "[data-photo-add]", function (event) {
      event.preventDefault();
      target = $(this).closest("[data-photo]").attr("data-photo");
      $input.val("").trigger("click");
    });
    $(document).on("click", "[data-photo-remove]", function () {
      const slot = $(this).closest("[data-photo]").attr("data-photo");
      delete cache[slot];
      write(slot, null);
      refresh(slot);
      $(document).trigger("photos:change");
      UI.toast("Photo removed.");
    });
    $input.on("change", async function () {
      const file = this.files[0];
      if (!file) return;
      try {
        cache[target] = await shrink(file);
        write(target, cache[target]);
        refresh(target);
        $(document).trigger("photos:change");
        UI.toast("Photo added. It is saved in this browser.");
      } catch (e) {
        UI.toast("That file could not be opened. Choose a JPG, PNG or WebP picture.");
      }
    });
    apply();
    ready.then(() => { apply(); $(document).trigger("photos:ready"); });
  });

  const has = (slot) => Boolean(source(slot));

  return { apply, has };
})();
