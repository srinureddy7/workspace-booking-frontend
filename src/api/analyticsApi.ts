import { axiosClient } from "./axiosClient";

export const analyticsApi = {
  get: (from: string, to: string) =>
    axiosClient.get(`/analytics?from=${from}&to=${to}`).then((r) => r.data),
};
