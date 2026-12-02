import {
  createAsyncThunk,
  createSlice,
  nanoid,
  type PayloadAction
} from "@reduxjs/toolkit";
import { API_URL } from "@/lib/api";

export interface Entry {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number;
}

interface State {
  entries: Entry[];
  loading: boolean;
  error: string | null;
}

const initialState: State = {
  entries: [] as Entry[],
  loading: false,
  error: ""
};

async function request<T>(method: string, body?: unknown): Promise<T> {
  const res = await fetch(`${API_URL}/api/entries`, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await res.json().catch(() => {});
  if (!res.ok) throw new Error(data.error ?? "Something went wrong");
  return data;
}

export const api = {
  fetchEntries: () => request<Entry>("GET")
};

export const fetchEntries = createAsyncThunk("weight/fetchEntries", () =>
  api.fetchEntries()
);

const weightSlice = createSlice({
  name: "weight",
  initialState,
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
  },
  extraReducers: (builder) => {
    builder.addCase(fetchEntries.fulfilled, (state, action) => {
      state.loading = false;
      state.entries = action.payload;
      console.log({ entries: state.entries });
    });
    builder.addCase(fetchEntries.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Something went wrong";
    });
    builder.addCase(fetchEntries.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
  }
});

export const { addEntry, removeEntry } = weightSlice.actions;
export default weightSlice.reducer;
