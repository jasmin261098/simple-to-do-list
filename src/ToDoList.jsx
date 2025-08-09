import { List, ListItem } from "@mui/material";
import { ToDoItem } from "./ToDoItem";

export function ToDoList({ todos, toggleTodo, deleteTodo, editTodo }) {
  return (
    <List>
      {todos.map((todo) => {
        return (
          <ListItem key={todo.id}>
            <ToDoItem
              {...todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
            />
          </ListItem>
        );
      })}
    </List>
  );
}
