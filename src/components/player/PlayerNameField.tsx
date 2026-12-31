import { Box, TextField } from "@mui/material";

interface PlayerNameFieldProps {
  name: string;
  onNameChange: (name: string) => void;
}

export function PlayerNameField({ name, onNameChange }: PlayerNameFieldProps) {
  return (
    <Box>
      <TextField
        fullWidth
        label="Name"
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
      />
    </Box>
  );
}
