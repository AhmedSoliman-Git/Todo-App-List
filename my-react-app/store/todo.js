import { configureStore } from "@reduxjs/toolkit";
import TodoReducer from "./todoSlice";
import TodoTheme from "./themeSlice";
const store = configureStore({
  reducer: {
    todoReducer: TodoReducer,
    todoTheme: TodoTheme,
  },
});

export default store;
