import { screen } from "@testing-library/react";
import { renderWithProviders, mockApi, testUser } from "./test/utils";
import { describe, expect, test, vi } from "vitest";
import App from "./App";
import userEvent from "@testing-library/user-event";

const entries = [{ id: "1", date: "2026-11-01", weight: 80 }];

describe("App", () => {
  test("checks the session on load", async () => {
    mockApi({
      "GET /api/auth/me": { body: { error: "Not authorized" } }
    });

    renderWithProviders(<App />, { route: "/auth" });
    expect(await screen.findByText("Welcome back")).toBeInTheDocument();

    mockApi({
      "GET /api/auth/me": { body: { user: testUser } },
      "GET /api/entries": { body: entries }
    });

    renderWithProviders(<App />, { route: "/dashboard" });
    expect(await screen.findByText("Hi, test!")).toBeInTheDocument();
  });

  test("toggles theme and logs out", async () => {
    const user = userEvent.setup();
    mockApi({
      "GET /api/auth/me": { body: { user: testUser } },
      "GET /api/entries": { body: entries },
      "POST /api/auth/logout": { body: { message: "Logged out" } }
    });

    renderWithProviders(<App />, {
      state: {
        theme: { mode: "light" }
      }
    });

    await user.click(
      await screen.findByRole("button", { name: /toggle theme/i })
    );

    await vi.waitFor(() =>
      expect(document.documentElement).toHaveClass("dark")
    );

    await user.click(screen.getByRole("button", { name: /logout/i }));
    expect(await screen.findByText("Welcome back")).toBeInTheDocument();
  });
});
