import { Box, Button, TextField } from "@mui/material";

interface StartScoreFieldProps {
  score: number;
  onScoreChange: (score: number) => void;
  onReset: () => void;
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <TextField
      fullWidth
      type="number"
      label={label}
      value={value}
      slotProps={{ htmlInput: { min: 0 } }}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  );
}

export function StartScoreField({
  score,
  onScoreChange,
  onReset,
}: StartScoreFieldProps) {
  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <NumberField label="Start Score" value={score} onChange={onScoreChange} />
      <Button variant="outlined" onClick={onReset}>
        Reset
      </Button>
    </Box>
  );
}
