import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPlans, PlanFilters } from "@/api/plansApi";

export interface Plan {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  location: string;
  tags: string[];
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface PlansState {
  plans: Plan[];
  loading: boolean;
  error: string | null;
  filters: PlanFilters;
  total: number;
}

const initialState: PlansState = {
  plans: [],
  loading: false,
  error: null,
  filters: {
    location: "",
    tags: [],
    isActive: true,
    page: 1,
    limit: 10,
  },
  total: 0,
};

export const getPlans = createAsyncThunk(
  "plans/getPlans",
  async (filters: PlanFilters, { rejectWithValue }) => {
    try {
      const data = await fetchPlans(filters);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const plansSlice = createSlice({
  name: "plans",
  initialState,
  reducers: {
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.plans = action.payload.data?.results || [];
        state.total = action.payload.data?.total || 0;
      })
      .addCase(getPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setFilters } = plansSlice.actions;
export default plansSlice.reducer;
