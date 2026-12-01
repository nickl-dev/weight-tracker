import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export interface Entry {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number;
}

const seed: Entry[] = [
  { id: "1", date: "2026-11-01", weight: 82.4 },
  { id: "2", date: "2026-11-08", weight: 81.9 },
  { id: "3", date: "2026-11-15", weight: 81.2 },
  { id: "4", date: "2026-11-22", weight: 80.8 },
  { id: "5", date: "2026-11-29", weight: 80.1 }
];

const weightSlice = createSlice({
  name: "weight",
  initialState: {
    entries: seed
  },
  reducers: {
    addEntry: {
      reducer: (state, action: PayloadAction<Entry>) => {
        state.entries.push(action.payload);
        state.entries.sort((a, b) => a.date.localeCompare(b.date));
      },
      prepare: (date: string, weight: number) => ({
        payload: {
          id: nanoid(),
          date,
          weight
        }
      })
    },
    removeEntry: (state, action: PayloadAction<string>) => {
      state.entries = state.entries.filter(
        (entry) => entry.id !== action.payload
      );
    }
  }
});

export const { addEntry, removeEntry } = weightSlice.actions;
export default weightSlice.reducer;
