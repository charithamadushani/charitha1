import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTodos = createAsyncThunk(
  "students/fetch",
  async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    return res.data;
  }
);

export const addTodo = createAsyncThunk(
  "todo/add",
  async (title) => {
    const res = await axios.post("http://localhost:5000/api/students", { title });
    return res.data;
  }
);

const todoSlice = createSlice({
  name: "students",
  initialState: {
    todos: [],
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.todos = action.payload;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.todos.push(action.payload);
      });
  },
});

export default todoSlice.reducer;
