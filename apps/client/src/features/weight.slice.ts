import {
  createAsyncThunk,
  createSlice,
  type PayloadAction
} from "@reduxjs/toolkit";
import { API_URL } from "@/lib/api";

export interface Entry {
  id: string;
  date: string; // YYYY-MM-DD
  weight_kg: number;
}

interface State {
  entries: Entry[];
  loading: boolean;
  posting: boolean;
  error: string | null;
  removing: boolean;
}

const initialState: State = {
  entries: [] as Entry[],
  loading: false,
  posting: false,
  error: "",
  removing: false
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
  entries: () => request<Entry[]>("GET"),
  add: (date: string, weightKg: number) =>
    request<Entry>("POST", { weightKg, date }),
  remove: (id: string) => request<string>("DELETE", { id })
};

export const fetchEntries = createAsyncThunk("weight/fetchEntries", () =>
  api.entries()
);

export const addEntry = createAsyncThunk(
  "weight/addEntry",
  (data: Omit<Entry, "id">) => api.add(data.date, data.weight_kg)
);

export const removeEntry = createAsyncThunk(
  "weight/removeEntry",
  async (id: string) => {
    const response = await api.remove(id);
    return response;
  }
);

const weightSlice = createSlice({
  name: "weight",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = "";
    }
  },
  extraReducers: (builder) => {
    builder.addCase(
      fetchEntries.fulfilled,
      (state, action: PayloadAction<Entry[]>) => {
        state.loading = false;
        state.entries = action.payload;
      }
    );
    builder.addCase(fetchEntries.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Something went wrong";
    });
    builder.addCase(fetchEntries.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(addEntry.pending, (state) => {
      state.posting = true;
      state.error = "";
    });
    builder.addCase(
      addEntry.fulfilled,
      (state, action: PayloadAction<Entry>) => {
        state.posting = false;
        state.entries.push(action.payload);
        state.entries = state.entries.sort((a: Entry, b: Entry) =>
          a.date.localeCompare(b.date)
        );
      }
    );
    builder.addCase(addEntry.rejected, (state, action) => {
      state.posting = false;
      state.error = action.error.message ?? "Something went wrong";
    });
    builder.addCase(removeEntry.pending, (state) => {
      state.removing = true;
      state.error = "";
    });
    builder.addCase(
      removeEntry.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.removing = false;
        state.entries = state.entries.filter(({ id }) => id !== action.payload);
      }
    );
    builder.addCase(removeEntry.rejected, (state, action) => {
      state.removing = false;
      state.error = action.error.message ?? "Something went wrong";
    });
  }
});

export const { clearError } = weightSlice.actions;
export default weightSlice.reducer;
