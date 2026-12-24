import { Box, Container, Grid, Link, Typography } from "@mui/material";
import { CATEGORIES } from "../data/products.js";
import { HELP_LINKS } from "../data/links.js";
import { brand } from "../theme.js";

const scallops = {
  content: '""',
  position: "absolute",
  inset: "-17px 0 auto",
  height: 18,
  background: `radial-gradient(circle at 50% 100%, ${brand.cherry} 17.5px, transparent 18px) 0 0 / 38px 18px`,
  backgroundRepeat: "round no-repeat"
};

// A titled column of links or buttons, passed in as children
function FooterColumn({ title, children }) {
  return (
    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
      <Typography component="h2" sx={{ fontWeight: 600, mb: 1 }}>{title}</Typography>
      <Box sx={{ display: "grid", justifyItems: "start", gap: 1 }}>{children}</Box>
    </Grid>
  );
}

export default function Footer({ onPickCategory, onOpenBag }) {
  return (
    <Box component="footer" sx={{ position: "relative", pt: 7, pb: 4, bgcolor: brand.cherry, color: brand.cream, "&::before": scallops, "& :focus-visible": { outlineColor: brand.cream } }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Box component="img" src="./images/logo-cream.svg" alt="Zip" sx={{ height: 56 }} />
            <Typography sx={{ mt: 2, color: "inherit" }}>Bags named after cherries, made to be carried every day.</Typography>
          </Grid>
          <FooterColumn title="Shop">
            {Object.entries(CATEGORIES).map(([key, name]) => (
              <Link key={key} component="button" type="button" color="inherit" underline="hover" sx={{ font: "inherit" }} onClick={() => onPickCategory(key)}>{name}</Link>
            ))}
          </FooterColumn>
          <FooterColumn title="Help">
            <Link component="button" type="button" color="inherit" underline="hover" sx={{ font: "inherit" }} onClick={onOpenBag}>Your bag</Link>
            {HELP_LINKS.map(({ label, href }) => <Link key={label} href={href} color="inherit" underline="hover">{label}</Link>)}
          </FooterColumn>
          <FooterColumn title="Visit">
            <Box component="address" sx={{ fontStyle: "normal" }}>Rr. Nënë Tereza 14<br />10000 Prishtinë, Kosovo</Box>
            <Link href="mailto:hello@zip.example" color="inherit">hello@zip.example</Link>
          </FooterColumn>
        </Grid>
        <Typography variant="body2" sx={{ mt: 5, pt: 2, borderTop: "1px solid #a5485a", color: "inherit" }}>
          © {new Date().getFullYear()} Zip. A student project: the shop page rebuilt with React and Material UI.
        </Typography>
      </Container>
    </Box>
  );
}
