import { Box, Container, Typography } from "@mui/material";
import { brand } from "../theme.js";

const line = `${brand.rule} 1px, transparent 1px`;

export default function PageHead({ title, text }) {
  return (
    <Box sx={{ py: { xs: 8, md: 11 }, backgroundImage: `linear-gradient(${line}), linear-gradient(90deg, ${line})`, backgroundSize: "34px 34px" }}>
      <Container maxWidth="lg">
        <Typography variant="h1">{title}</Typography>
        <Typography sx={{ mt: 2 }}>{text}</Typography>
      </Container>
    </Box>
  );
}
