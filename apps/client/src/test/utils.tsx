import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { render } from "@testing-library/react";
import { vi } from "vitest";
import auth from "@/features/auth.slice";
import settings from "@/features/settings.slice";
import theme from "@/features/theme.slice";
import weight from "@/features/weight.slice";

export const testUser = {
  id: "test-id",
  email: "test@example.com",
  name: "test",
  avatar_url: null,
  created_at: "2026-12-09T13:10:06.741Z"
};

export const loggedIn = {
  user: testUser,
  ready: true,
  loading: false,
  error: ""
};

export const loggedOut = {
  user: null,
  ready: false,
  loading: false,
  error: ""
};

type TestState = Partial<ReturnType<typeof rootReducer>>;

const rootReducer = combineReducers({
  auth,
  settings,
  theme,
  weight
});

export function renderWithProviders(
  ui: React.ReactElement,
  { state = {}, route = "/" }: { state?: TestState; route?: string } = {}
) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: state
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>
    )
  };
}

// Routes keyed by "METHOD /path". Value is { status?, body }.
type Route = { status?: number; body?: unknown };
export function mockApi(routes: Record<string, Route>) {
  const fn = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const path = new URL(String(input), "http://localhost").pathname; // works with or without API_URL
    const route = routes[`${init?.method ?? "GET"} ${path}`];
    const status = route ? (route.status ?? 200) : 404;
    return { ok: status < 400, status, json: async () => route?.body ?? {} };
  });
  vi.stubGlobal("fetch", fn);
  return fn;
}
