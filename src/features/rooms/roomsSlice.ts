import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { roomsApi } from "../../api/roomsApi";

export const fetchRooms = createAsyncThunk("rooms/fetch", async () => {
  return await roomsApi.list();
});

type Room = {
  _id: string;
  name: string;
  baseHourlyRate: number;
  capacity: number;
};

interface RoomsState {
  items: Room[];
  status: "idle" | "loading" | "failed";
  error?: string;
}

const initialState: RoomsState = { items: [], status: "idle" };

const roomsSlice = createSlice({
  name: "rooms",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRooms.pending, (s) => {
        s.status = "loading";
      })
      .addCase(fetchRooms.fulfilled, (s, a) => {
        s.status = "idle";
        s.items = a.payload;
      })
      .addCase(fetchRooms.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.error.message;
      });
  },
});

export default roomsSlice.reducer;
