import { configureStore, combineReducers } from "@reduxjs/toolkit";
import auth from "@/features/auth.slice";
import theme from "@/features/theme.slice";
import weight from "@/features/weight.slice";
import settings from "@/features/settings.slice";

const rootReducer = combineReducers({ auth, weight, theme, settings });

export const setupStore = (
  preloadedState?: Partial<ReturnType<typeof rootReducer>>
) => {
  const store = configureStore({ reducer: rootReducer, preloadedState });

  const applyTheme = () => {
    const { mode } = store.getState().theme;
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  };
  applyTheme();
  store.subscribe(applyTheme);

  return store;
};

export const store = setupStore();

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// function applyTheme() {
//   const { mode } = store.getState().theme;
//   document.documentElement.classList.toggle("dark", mode === "dark");
//   localStorage.setItem("theme", mode);
// }

// applyTheme();
// store.subscribe(applyTheme);
