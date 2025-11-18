import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { bookingsApi } from "../../api/bookingsApi";

export const createBooking = createAsyncThunk(
  "bookings/create",
  async (payload: any) => {
    return bookingsApi.create(payload);
  }
);

export const cancelBooking = createAsyncThunk(
  "bookings/cancel",
  async (id: string) => {
    return bookingsApi.cancel(id);
  }
);

export const listBookings = createAsyncThunk("bookings/list", async () => {
  return bookingsApi.listAll();
});

interface BookingsState {
  items: any[];
  status: string;
  error?: string;
}
const initialState: BookingsState = { items: [], status: "idle" };

const bookingsSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(createBooking.pending, (s) => {
      s.status = "loading";
    })
      .addCase(createBooking.fulfilled, (s, a) => {
        s.status = "idle";
        s.items.push(a.payload);
      })
      .addCase(createBooking.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.error.message;
      })
      .addCase(listBookings.fulfilled, (s, a) => {
        s.items = a.payload;
      });

    b.addCase(cancelBooking.fulfilled, (s, a) => {
      /* we will refresh list elsewhere */
    });
  },
});

export default bookingsSlice.reducer;
