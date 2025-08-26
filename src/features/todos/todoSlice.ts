import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    todos: [] as Todo[],
  },
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.todos.unshift(action.payload);
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const task = state.todos.find((todo) => todo.id == action.payload);
      if (task) task.completed = !task.completed;
    },
    popTodo: (state) => {
      state.todos.pop();
    },
  },
});

export const { addTodo, deleteTodo, toggleTodo, popTodo } = todoSlice.actions;
export default todoSlice.reducer;
