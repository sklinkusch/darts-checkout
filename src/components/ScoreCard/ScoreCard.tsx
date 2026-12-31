import { Box } from "@mui/material";
import { CheckoutSuggestion } from "../checkout/CheckoutSuggestion";
import { PlayerNameField } from "../player/PlayerNameField";
import { StartScoreField } from "../score/StartScoreField";
import { usePlayerName } from "../../hooks/usePlayerName";
import { useStartScore } from "../../hooks/useStartScore";

export function ScoreCard() {
  const { name, setName } = usePlayerName();
  const { startScore, setStartScore, resetStartScore } = useStartScore();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, width: 320 }}>
      <PlayerNameField name={name} onNameChange={setName} />
      <StartScoreField
        score={startScore}
        onScoreChange={setStartScore}
        onReset={resetStartScore}
      />
      <CheckoutSuggestion score={startScore} />
    </Box>
  );
}
