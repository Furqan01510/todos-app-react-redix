import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "@/features/todos/todoSlice"

export const store = configureStore({
  // REQUIRED
  reducer: todoReducer,

  // OPTIONAL
  middleware: (gDM) => gDM(),
  devTools: false,
  // devTools: process.env.NODE_ENV !== "production",
  // preloadedState: {},
  // enhancers: (defaultEnhancers) => [...defaultEnhancers] as const,

})