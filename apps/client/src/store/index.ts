import { configureStore } from "@reduxjs/toolkit";
import auth from "@/features/auth.slice";
import theme from "@/features/theme.slice";
import weight from "@/features/weight.slice";
import settings from "@/features/settings.slice";

export const store = configureStore({
  reducer: {
    auth,
    weight,
    theme,
    settings
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

function applyTheme() {
  const { mode } = store.getState().theme;
  document.documentElement.classList.toggle("dark", mode === "dark");
  localStorage.setItem("theme", mode);
}

applyTheme();
store.subscribe(applyTheme);
