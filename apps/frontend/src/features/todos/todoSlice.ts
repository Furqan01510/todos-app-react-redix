import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: 1, text: "Work" }]

}

// Slices
export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {

    // functions
    addTodo: (state, action) => {
      const lastId = state.todos.length > 0 ? state.todos[state.todos.length - 1].id : 0

      const todo = {
        id: lastId + 1,
        text: action.payload
      }
      state.todos.push(todo)

    },

    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },

    updateTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id === action.payload && todo.text === action.payload)

    }

  }
})

// exporting slice action
export const { addTodo, removeTodo, updateTodo } = todoSlice.actions

// exporting slice reducer
export default todoSlice.reducer