import api from "./axios";
import { BookingRequest, Booking } from "../types";

export const bookingsApi = {
  reserve: async (
    data: BookingRequest
  ): Promise<{ message: string; booking: Booking }> => {
    const response = await api.post<{ message: string; booking: Booking }>(
      "/bookings/reserve",
      data
    );
    return response.data;
  },

  cancelBooking: async (eventId: number): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(
      `/bookings/${eventId}`
    );
    return response.data;
  },

  getUserBookings: async (): Promise<Booking[]> => {
    const response = await api.get<Booking[]>("/bookings");
    return response.data;
  },
};
