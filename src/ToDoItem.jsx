import { useState } from "react";
import { Checkbox, TextField, Button, Stack, Typography } from "@mui/material";

export function ToDoItem({
  completed,
  id,
  title,
  toggleTodo,
  deleteTodo,
  editTodo,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);

  function handleEditSave() {
    editTodo(id, editedTitle);
    setIsEditing(false);
  }

  return (
    <Stack
      direction="row"
      spacing={2}
      alignItems="center"
      sx={{ width: "100%" }}
    >
      <Checkbox
        checked={completed}
        onChange={(e) => toggleTodo(id, e.target.checked)}
      />
      {isEditing ? (
        <TextField
          variant="outlined"
          size="small"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
        />
      ) : (
        <Typography
          variant="body1"
          sx={{ textDecoration: completed ? "line-through" : "none" }}
        >
          {title}
        </Typography>
      )}
      {isEditing ? (
        <Button variant="contained" color="success" onClick={handleEditSave}>
          save
        </Button>
      ) : (
        <Button
          variant="outlined"
          onClick={() => {
            setEditedTitle(title);
            setIsEditing(true);
          }}
        >
          edit
        </Button>
      )}
      <Button variant="outlined" color="error" onClick={() => deleteTodo(id)}>
        delete
      </Button>
    </Stack>
  );
}
