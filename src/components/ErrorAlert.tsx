import React from "react";
import Alert from "@mui/material/Alert";

export default function ErrorAlert({ message }: { message?: string }) {
  if (!message) return null;
  return <Alert severity="error">{message}</Alert>;
}
