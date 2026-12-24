import { useState } from "react";
import { AppBar, Badge, Box, Button, Container, IconButton, Link, Menu, MenuItem, Toolbar } from "@mui/material";
import { NAV_LINKS } from "../data/links.js";
import { brand } from "../theme.js";

const scallops = {
  content: '""',
  position: "absolute",
  inset: "100% 0 auto",
  height: 18,
  background: `radial-gradient(circle at 50% 0, ${brand.pink} 17.5px, transparent 18px) 0 0 / 38px 18px`,
  backgroundRepeat: "round no-repeat"
};

function NavLinks({ links, align }) {
  return (
    <Box component="ul" sx={{ display: { xs: "none", md: "flex" }, justifyContent: align, gap: 5, listStyle: "none", p: 0, m: 0 }}>
      {links.map(({ label, href }) => (
        <li key={label}>
          <Link href={href} variant="button" color="inherit" underline="hover" sx={{ fontSize: "0.82rem", py: 1.5 }}>{label}</Link>
        </li>
      ))}
    </Box>
  );
}

export default function Header({ count, onOpenBag }) {
  const [anchor, setAnchor] = useState(null);

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: brand.pink, color: brand.cherry, "&::after": scallops }}>
      <Container maxWidth="lg">
        <Toolbar component="nav" aria-label="Main" disableGutters sx={{ display: "grid", gridTemplateColumns: { xs: "1fr auto 1fr", md: "1fr auto 1fr auto" }, columnGap: { md: 5 } }}>
          <NavLinks links={NAV_LINKS.slice(0, 2)} align="flex-start" />
          <Button color="inherit" aria-haspopup="true" aria-expanded={Boolean(anchor)} onClick={(e) => setAnchor(e.currentTarget)} sx={{ display: { md: "none" }, justifySelf: "start", px: 0 }}>Menu</Button>
          <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
            {NAV_LINKS.map(({ label, href }) => <MenuItem key={label} component="a" href={href}>{label}</MenuItem>)}
          </Menu>
          <Box component="img" src="./images/logo.svg" alt="Zip" sx={{ height: 40 }} />
          <NavLinks links={NAV_LINKS.slice(2)} align="flex-end" />
          <IconButton onClick={onOpenBag} aria-label={`Open bag, ${count} items`} sx={{ justifySelf: "end" }}>
            <Badge badgeContent={count} color="primary">
              <Box component="img" src="./images/bag.svg" alt="" sx={{ width: 30, height: 30 }} />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
