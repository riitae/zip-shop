import { useState } from "react";
import { Alert, Snackbar } from "@mui/material";
import BagDrawer from "./components/BagDrawer.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import PageHead from "./components/PageHead.jsx";
import ShopPage from "./components/ShopPage.jsx";
import { PRODUCTS } from "./data/products.js";
import useProductFilters from "./hooks/useProductFilters.js";
import useLocalStorage from "./hooks/useLocalStorage.js";

export default function App() {
  // bag is an object of quantities by product id: { morello: 2 }
  const [bag, setBag] = useLocalStorage("zip-react-bag", {});
  const [saved, setSaved] = useLocalStorage("zip-react-saved", []);
  const shop = useProductFilters(saved);
  const [bagOpen, setBagOpen] = useState(false);
  const [message, setMessage] = useState("");

  const lines = PRODUCTS.filter((p) => bag[p.id]).map((product) => ({ product, qty: bag[product.id] }));
  const count = lines.reduce((sum, line) => sum + line.qty, 0);

  const setQty = (id, qty) =>
    setBag((old) => {
      const { [id]: _, ...rest } = old;
      return qty > 0 ? { ...rest, [id]: qty } : rest;
    });

  const addToBag = (product) => {
    const qty = bag[product.id] ?? 0;
    if (qty >= product.stock) {
      setMessage(`You already have every ${product.name} we have in stock.`);
      return;
    }
    setQty(product.id, qty + 1);
    setMessage(`${product.name} is in your bag.`);
  };

  const toggleSaved = (id) => setSaved((old) => (old.includes(id) ? old.filter((s) => s !== id) : [...old, id]));

  // Footer links: show one type of bag and go back to the top
  const pickCategory = (category) => {
    shop.clear();
    shop.change("categories", [category]);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <Header count={count} onOpenBag={() => setBagOpen(true)} />
      <main>
        <PageHead title="All the Bags" text="Twelve styles, each named after a cherry. Filter by type, colour or price." />
        <ShopPage shop={shop} saved={saved} onToggleSaved={toggleSaved} onAdd={addToBag} />
      </main>
      <Footer onPickCategory={pickCategory} onOpenBag={() => setBagOpen(true)} />
      <BagDrawer open={bagOpen} lines={lines} onClose={() => setBagOpen(false)} onSetQty={setQty} />
      <Snackbar open={Boolean(message)} autoHideDuration={4000} onClose={() => setMessage("")} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        <Alert severity="success" variant="filled" icon={false} onClose={() => setMessage("")} sx={{ bgcolor: "primary.main", color: "primary.contrastText" }}>
          {message}
        </Alert>
      </Snackbar>
    </>
  );
}
