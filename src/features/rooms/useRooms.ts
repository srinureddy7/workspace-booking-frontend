import { useEffect } from "react";
import { fetchRooms } from "./roomsSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";

export function useRooms() {
  const dispatch = useAppDispatch();
  const rooms = useAppSelector((state) => state.rooms.items);
  const status = useAppSelector((state) => state.rooms.status);
  const error = useAppSelector((state) => state.rooms.error);

  useEffect(() => {
    if (rooms.length === 0 && status === "idle") {
      dispatch(fetchRooms());
    }
  }, []); // <-- fetch only once on mount

  return { rooms, status, error };
}
