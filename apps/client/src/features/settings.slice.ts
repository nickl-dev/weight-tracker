import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Unit } from "@/lib/units";

const saved = localStorage.getItem("unit") as Unit | null;

const settingsSlice = createSlice({
  name: "settings",
  initialState: { unit: saved ?? ("kg" as Unit) },
  reducers: {
    setUnit: (state, action: PayloadAction<Unit>) => {
      state.unit = action.payload;
      localStorage.setItem("unit", action.payload);
    }
  }
});

export const { setUnit } = settingsSlice.actions;
export default settingsSlice.reducer;
