import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "ThemeSlice",
  initialState: { theme: true },
  reducers: {
    changeTheme(state) {
      state.theme = !state.theme;
    },
    chageThemeInLocalStorage(state, action) {
      state.theme = action.payload;
    },
    replaceTheme(state,action) {
      state.theme = action.payload
    }
  },
});
export const themeActions = themeSlice.actions;
export default themeSlice.reducer;


