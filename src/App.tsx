import { Box, Typography } from "@mui/material";
import { ScoreCard } from "./components/ScoreCard/ScoreCard";

export default function App() {
  return (
    <>
      <Typography component="h1" variant="h3" align="center">
        Darts Checkout
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "flex-start",
          gap: 4,
        }}
      >
        <ScoreCard />
        <ScoreCard />
      </Box>
    </>
  );
}
