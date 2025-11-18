import dayjs from "dayjs";

export const toLocalISO = (iso: string) =>
  dayjs(iso).format("YYYY-MM-DDTHH:mm");
