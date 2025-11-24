import { createSlice } from "@reduxjs/toolkit";

interface Todo {
  id: number,
  text: string
}

interface TodoState {
  todos: Todo[]
}

const initialState: TodoState = {
  todos: []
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
      if (action.payload.trim() !== "")
        state.todos.push(todo)
    },

    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },

    updateTodo: (state, action) => {
      const { id, text } = action.payload
      const item = state.todos.find((todo) => todo.id == id)
      if (item) {
        item.text = text
      }
    }

  }
})

// exporting slice action
export const { addTodo, removeTodo, updateTodo } = todoSlice.actions

// exporting slice reducer
export default todoSlice.reducer