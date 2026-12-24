/* Bag and saved bags, kept in localStorage */
const Store = (() => {
  const memory = {};
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem("zip-" + key)) ?? fallback; }
    catch (e) { return memory[key] ?? fallback; }
  };
  const save = (key, value) => {
    memory[key] = value;
    try { localStorage.setItem("zip-" + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    $(document).trigger("store:change");
  };

  const product = (id) => PRODUCTS.find((p) => p.id === id);
  const lineKey = (line) => [line.id, line.colour, line.initials].join("|");

  const bag = () => read("bag", []).filter((line) => product(line.id));
  const count = () => bag().reduce((sum, line) => sum + line.qty, 0);
  /* How many of one bag are already in the shopping bag, over all colours */
  const countOf = (id) => bag().filter((l) => l.id === id).reduce((sum, l) => sum + l.qty, 0);

  /* Returns how many were added: never more than the stock */
  const add = ({ id, colour, initials = "", qty = 1 }) => {
    const room = Math.max(0, product(id).stock - countOf(id));
    const adding = Math.min(qty, room);
    if (!adding) return 0;
    const lines = bag();
    const same = lines.find((l) => lineKey(l) === lineKey({ id, colour, initials }));
    if (same) same.qty += adding;
    else lines.push({ id, colour, initials, qty: adding });
    save("bag", lines);
    return adding;
  };
  const setQty = (key, qty) => save("bag", bag().map((l) => (lineKey(l) === key ? { ...l, qty } : l)).filter((l) => l.qty > 0));
  const clear = () => { save("bag", []); save("options", {}); };

  const options = () => read("options", {});
  const setOption = (name, value) => save("options", { ...options(), [name]: value });

  const saved = () => read("saved", []);
  const toggleSaved = (id) => {
    const on = !saved().includes(id);
    save("saved", on ? [...saved(), id] : saved().filter((s) => s !== id));
    return on;
  };

  const linePrice = (l) => (product(l.id).price + (l.initials ? SHOP.monogramPrice : 0)) * l.qty;
  const totals = (country = "XK") => {
    const { code, giftWrap } = options();
    const subtotal = bag().reduce((sum, l) => sum + linePrice(l), 0);
    const discount = Math.round(subtotal * (SHOP.codes[code] || 0) * 100) / 100;
    const wrap = giftWrap && subtotal ? SHOP.giftWrapPrice : 0;
    const free = subtotal - discount >= SHOP.freeDeliveryFrom;
    const delivery = !subtotal || free ? 0 : SHOP.delivery[country].price;
    return { subtotal, discount, wrap, delivery, total: subtotal - discount + wrap + delivery, left: Math.max(0, SHOP.freeDeliveryFrom - (subtotal - discount)) };
  };

  return { product, lineKey, bag, count, countOf, add, setQty, clear, options, setOption, saved, toggleSaved, linePrice, totals };
})();
