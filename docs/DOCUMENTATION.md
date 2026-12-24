# Zip: project documentation

| | |
| --- | --- |
| Course | Client-side Web Programming, 2026, University of Prishtina |
| Author | Rita Emiri |
| Repository | https://github.com/riitae/zip-shop |
| Kanban board | https://github.com/users/riitae/projects/3/views/1 |
| Pull requests | https://github.com/riitae/zip-shop/pulls?q=is%3Apr |

Zip is an online bag shop. Visitors can filter and save bags, add initials, use a discount code and place an order. It runs only in the browser, so no real orders are sent.

This is an individual project.

## Requirements

| Requirement | Where |
| --- | --- |
| **HTML** | |
| Semantic tags and headings | All pages, one `h1` each |
| Forms, tables, lists, links, images | Checkout, contact, bag, care guide |
| Title, meta description, alt | Every page |
| Labels and keyboard use | Every form, skip link, visible focus |
| Main page and 4 more | Home, shop, product, bag, checkout, story, contact |
| **CSS** | `website/css/style.css` |
| Backgrounds, gradients, type, box model | Sections 1, 2 and 6 |
| Flexbox and Grid | `.card`, `.week`, `.cards` |
| Responsive | Section 13: 1000, 820 and 600 px |
| Pseudo-classes | `:hover`, `:focus`, `:nth-child`, `:checked` |
| Transitions, transforms, keyframes | Section 12 |
| **JavaScript** | `website/js/` |
| Form validation | `ui.js`: `RULES`, `handleForm` |
| Arrays, objects, `map`, `filter`, `reduce` | `data.js`, `shop.js`, `store.js` |
| Callbacks and `setTimeout` | `ui.js`: `handleForm`, `toast` |
| Dates and strings | `home.js` countdown, `ui.js` helpers |
| jQuery, show and hide, messages | All pages |
| **React** | `react-shop/`, the shop page |
| Components, props, state | `src/components/`, `src/App.jsx`, `src/hooks/` |
| UI library | Material UI, styled in `src/theme.js` |

## Testing

| Browser | Result |
| --- | --- |
| Chromium 159 (Chrome and Edge engine) | No errors at 1280, 820 and 390 px |
| WebKitGTK 2.52 (Safari engine) | No errors in the buying steps and forms |
| Safari, on my Mac | No errors in the shop, bag and checkout |
