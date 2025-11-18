import { axiosClient } from "./axiosClient";

export const roomsApi = {
  list: () => axiosClient.get("/rooms").then((r) => r.data),
};
