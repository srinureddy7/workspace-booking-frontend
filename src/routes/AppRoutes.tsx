import React, { lazy } from "react";
import { Routes, Route } from "react-router-dom";

const RoomsPage = lazy(() => import("../features/rooms/RoomsPage"));
const BookingForm = lazy(() => import("../features/bookings/BookingForm"));
const Admin = lazy(() => import("../features/bookings/BookingsAdmin"));

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RoomsPage />} />
      <Route path="/book/:roomId" element={<BookingForm />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}
