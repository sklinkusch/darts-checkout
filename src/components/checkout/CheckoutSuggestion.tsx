import { Box, Typography } from "@mui/material";
import { useCheckoutSuggestion } from "../../hooks/useCheckoutSuggestion";

interface CheckoutSuggestionProps {
  score: number;
}

export function CheckoutSuggestion({ score }: CheckoutSuggestionProps) {
  const route = useCheckoutSuggestion(score);

  return (
    <>
      <Box>
        <Typography component="h2" variant="h5">
          Suggestion
        </Typography>
      </Box>
      <Box>
        {score === 0 && <Typography>Leg gewonnen.</Typography>}
        {route && (
          <Typography component="strong">
            {route.map((dart) => dart.label).join(" → ")}
          </Typography>
        )}
      </Box>
    </>
  );
}
