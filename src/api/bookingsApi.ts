import { axiosClient } from "./axiosClient";

export const bookingsApi = {
  create: (payload: any) =>
    axiosClient.post("/bookings", payload).then((r) => r.data),
  cancel: (id: string) =>
    axiosClient.post(`/bookings/${id}/cancel`).then((r) => r.data),
  listAll: () => axiosClient.get("/bookings").then((r) => r.data),
};
