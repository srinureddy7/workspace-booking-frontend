import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks';
import { listBookings } from './bookingsSlice';

export function useBookings() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(s => s.bookings.items);
  const status = useAppSelector(s => s.bookings.status);

  useEffect(() => { dispatch(listBookings()); }, [dispatch]);

  return { items, status };
}