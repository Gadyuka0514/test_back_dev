import pool from "../config/database";
import { AppError } from "../middleware/errorHandler";
import { Booking } from "../types";

export class BookingService {
  async createBooking(eventId: number, userId: string): Promise<Booking> {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      // Check if event exists
      const eventResult = await client.query(
        "SELECT id, total_seats FROM events WHERE id = $1",
        [eventId]
      );

      if (eventResult.rows.length === 0) {
        throw new AppError(404, "Event not found");
      }

      const event = eventResult.rows[0];

      // Check if user already has a booking for this event
      const existingBooking = await client.query(
        "SELECT id FROM bookings WHERE event_id = $1 AND user_id = $2",
        [eventId, userId]
      );

      if (existingBooking.rows.length > 0) {
        throw new AppError(400, "You have already booked this event");
      }

      // Check available seats
      const bookingsCount = await client.query(
        "SELECT COUNT(*) as count FROM bookings WHERE event_id = $1",
        [eventId]
      );

      const bookedSeats = parseInt(bookingsCount.rows[0].count);
      if (bookedSeats >= event.total_seats) {
        throw new AppError(400, "No available seats for this event");
      }

      // Create booking
      const result = await client.query(
        "INSERT INTO bookings (event_id, user_id) VALUES ($1, $2) RETURNING *",
        [eventId, userId]
      );

      await client.query("COMMIT");

      return result.rows[0];
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async deleteBooking(eventId: number, userId: string): Promise<void> {
    const result = await pool.query(
      "DELETE FROM bookings WHERE event_id = $1 AND user_id = $2 RETURNING id",
      [eventId, userId]
    );

    if (result.rows.length === 0) {
      throw new AppError(404, "Booking not found");
    }
  }

  async getUserBookings(userId: string): Promise<Booking[]> {
    const result = await pool.query(
      "SELECT * FROM bookings WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );

    return result.rows;
  }
}
