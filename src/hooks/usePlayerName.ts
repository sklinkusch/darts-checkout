import { useState } from "react";

export function usePlayerName(initialName = "") {
  const [name, setName] = useState(initialName);
  return { name, setName };
}
