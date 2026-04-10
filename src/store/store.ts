import { configureStore } from "@reduxjs/toolkit";
import { ToDoApi } from "../api/todo";

export const store = configureStore({
  reducer: {
    // Add the generated reducer as a specific top-level slice
    [ToDoApi.reducerPath]: ToDoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ToDoApi.middleware),
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch