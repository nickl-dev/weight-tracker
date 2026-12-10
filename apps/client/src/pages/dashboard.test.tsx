import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders, mockApi, loggedIn } from "@/test/utils";
import Dashboard from "./dashboard";
import { expect, describe, test } from "vitest";

const state = { auth: loggedIn };
const entries = [
  { id: "1", date: "2026-11-01", weight_kg: 82.4 },
  { id: "2", date: "2026-11-29", weight_kg: 80 }
];

describe("Dashboard", () => {
  test("shows stats and history, converts units", async () => {
    const user = userEvent.setup();
    mockApi({ "GET /api/entries": { body: entries } });
    renderWithProviders(<Dashboard />, { state });

    expect((await screen.findAllByText("80.0")).length).toBeGreaterThan(0);
    expect(screen.getByText("-2.4")).toBeInTheDocument(); // total change

    await user.click(screen.getByRole("button", { name: "lbs" }));
    expect((await screen.findAllByText("176.4")).length).toBeGreaterThan(0);
  });

  test("adds an entry", async () => {
    const user = userEvent.setup();
    const api = mockApi({
      "GET /api/entries": { body: entries },
      "POST /api/entries": {
        body: { date: "2026-12-05", weight_kg: 79.8 }
      }
    });
    renderWithProviders(<Dashboard />, { state });
    await screen.findAllByText("80.0");

    await user.type(screen.getByLabelText(/weight/i), "79.8");
    await user.click(screen.getByRole("button", { name: /add entry/i }));
    expect(await screen.findByText(/79\.8 kg/)).toBeInTheDocument();
    expect(api).toHaveBeenCalledWith(
      expect.stringContaining("/api/entries"),
      expect.objectContaining({ method: "POST" })
    );
  });

  test("deletes an entry", async () => {
    const user = userEvent.setup();
    mockApi({
      "GET /api/entries": { body: entries },
      "DELETE /api/entries": { body: "2" }
    });
    renderWithProviders(<Dashboard />, { state });
    await screen.findAllByText("80.0");

    const rows = screen.getAllByRole("listitem");
    await user.click(
      within(rows[0]).getByRole("button", { name: /delete entry/i })
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  test("empty state", async () => {
    mockApi({ "GET /api/entries": { body: [] } });
    renderWithProviders(<Dashboard />, { state });
    expect(await screen.findByText("No entries yet")).toBeInTheDocument();
  });

  test("error state", async () => {
    mockApi({ "GET /api/entries": { status: 500 } });
    renderWithProviders(<Dashboard />, { state });
    expect(await screen.findByText(/couldn't load/i)).toBeInTheDocument();
  });
});
