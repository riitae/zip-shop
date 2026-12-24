import { useState } from "react";
import { Box, Button, Container, Grid, Typography } from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import { plural } from "../format.js";
import EmptyState from "./EmptyState.jsx";
import FilterPanel from "./FilterPanel.jsx";
import ProductCard from "./ProductCard.jsx";
import SortSelect from "./SortSelect.jsx";

export default function ShopPage({ shop, saved, onToggleSaved, onAdd }) {
  const { products, filters, change, clear, sort, setSort } = shop;
  const [showFilters, setShowFilters] = useState(false);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, pb: { xs: 9, md: 13 } }}>
      <Grid container spacing={{ xs: 3, md: 5 }}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Button variant="outlined" startIcon={<FilterListIcon />} aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)} sx={{ display: { md: "none" }, mb: showFilters ? 2 : 0 }}>
            {showFilters ? "Hide filters" : "Show filters"}
          </Button>
          <Box sx={{ display: { xs: showFilters ? "block" : "none", md: "block" }, position: { md: "sticky" }, top: 100 }}>
            <FilterPanel filters={filters} onChange={change} onClear={clear} />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 9 }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "space-between", alignItems: "center", mb: 3 }}>
            <Typography role="status" sx={{ fontWeight: 600 }}>{plural(products.length, "bag")}</Typography>
            <SortSelect value={sort} onChange={setSort} />
          </Box>

          {products.length === 0 ? (
            <EmptyState onClear={clear} />
          ) : (
            <Grid container component="ul" spacing={{ xs: 2, md: 3 }} rowSpacing={4} sx={{ listStyle: "none", p: 0, m: 0 }}>
              {products.map((product) => (
                <Grid component="li" key={product.id} size={{ xs: 6, sm: 4 }}>
                  <ProductCard product={product} saved={saved.includes(product.id)} onToggleSaved={onToggleSaved} onAdd={onAdd} />
                </Grid>
              ))}
            </Grid>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
