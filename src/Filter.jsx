import { Stack, Button } from "@mui/material";

export function Filter({ currentFilter, onChange }) {
  return (
    <Stack direction="row" spacing={2} justifyContent="center">
      <Button
        variant={currentFilter === "all" ? "contained" : "outlined"}
        onClick={() => onChange("all")}
      >
        all
      </Button>
      <Button
        variant={currentFilter === "active" ? "contained" : "outlined"}
        onClick={() => onChange("active")}
      >
        not done
      </Button>
      <Button
        variant={currentFilter === "completed" ? "contained" : "outlined"}
        onClick={() => onChange("completed")}
      >
        done
      </Button>
    </Stack>
  );
}
