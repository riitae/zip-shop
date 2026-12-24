# Zip

An individual project: a bag shop for the course *Programimi në ueb nga ana e klientit* (2026). Two separate projects:

| Folder | What it is | How to open it |
| --- | --- | --- |
| `website/` | Main site: HTML, CSS, JavaScript, jQuery | Open `website/index.html`, or use Live Server in VS Code |
| `react-shop/` | The shop page rebuilt with React and Material UI | `cd react-shop`, `npm install`, `npm run dev` |

The brand is called Zip. Every bag is named after a cherry variety.

## Documents

- [Documentation](docs/DOCUMENTATION.md): each requirement and where it is in the code
- [GitHub](docs/GITHUB.md): how the work is organised
- [Presentation](docs/PRESENTATION.md): the plan for presenting

## Photos

The photo for each place on the site is named in `website/js/photo-config.js`. To change one, copy the new picture into `website/images/photos/` and write its file name there. Leave a name empty and the site shows a placeholder with an "Add photo" button for quick tries.

For React, the pictures are in `react-shop/public/photos/` and their names in `src/data/products.js`.

Product names, prices, stock and texts are in `website/js/data.js`.

## React links

The header and footer of the React page link to the main site. Its address is in `react-shop/.env`. The default works when the whole folder is open in VS Code Live Server.

## Credits

Bag photos and the Star Tote pattern: *(add the owners)*

Visual reference: website design for "Nectar" by ATNN Design. The logo, drawings and texts here are new.
Fonts: Fraunces, Figtree, Sacramento (SIL Open Font License); the logo is drawn from Gravitas One. Libraries: jQuery, React, Material UI, Vite.
