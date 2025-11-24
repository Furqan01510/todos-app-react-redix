import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "@/features/todos/todoSlice"

export const store = configureStore({
  // REQUIRED
  reducer: {
    todos: todoReducer
  },

  // OPTIONAL
  middleware: (gDM) => gDM(),
  devTools: false,
  // devTools: process.env.NODE_ENV !== "production",
  // preloadedState: {},
  // enhancers: (defaultEnhancers) => [...defaultEnhancers] as const,

})

// 🔥 Required for TS
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
