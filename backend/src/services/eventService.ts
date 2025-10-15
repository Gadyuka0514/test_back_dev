import pool from "../config/database";
import { AppError } from "../middleware/errorHandler";
import { Event } from "../types";

export class EventService {
  async getAllEvents(userId?: string): Promise<Event[]> {
    const query = `
      SELECT 
        e.*,
        e.total_seats - COALESCE(COUNT(b.id), 0) as available_seats,
        ${
          userId
            ? `EXISTS(SELECT 1 FROM bookings WHERE event_id = e.id AND user_id = $1) as is_booked`
            : "false as is_booked"
        }
      FROM events e
      LEFT JOIN bookings b ON e.id = b.event_id
      ${userId ? "" : ""}
      GROUP BY e.id
      ORDER BY e.start_date ASC
    `;

    const result = userId
      ? await pool.query(query, [userId])
      : await pool.query(query);

    return result.rows;
  }

  async getEventById(eventId: number, userId?: string): Promise<Event> {
    const query = `
      SELECT 
        e.*,
        e.total_seats - COALESCE(COUNT(b.id), 0) as available_seats,
        ${
          userId
            ? `EXISTS(SELECT 1 FROM bookings WHERE event_id = e.id AND user_id = $1) as is_booked`
            : "false as is_booked"
        }
      FROM events e
      LEFT JOIN bookings b ON e.id = b.event_id
      WHERE e.id = ${userId ? "$2" : "$1"}
      GROUP BY e.id
    `;

    const result = userId
      ? await pool.query(query, [userId, eventId])
      : await pool.query(query, [eventId]);

    if (result.rows.length === 0) {
      throw new AppError(404, "Event not found");
    }

    return result.rows[0];
  }

  async getUserEvents(userId: string): Promise<{
    past: Event[];
    current: Event[];
    upcoming: Event[];
  }> {
    const query = `
      SELECT 
        e.*,
        e.total_seats - COALESCE(event_bookings.booking_count, 0) as available_seats,
        true as is_booked,
        b.created_at as booking_date
      FROM bookings b
      INNER JOIN events e ON b.event_id = e.id
      LEFT JOIN (
        SELECT event_id, COUNT(*) as booking_count
        FROM bookings
        GROUP BY event_id
      ) event_bookings ON e.id = event_bookings.event_id
      WHERE b.user_id = $1
      ORDER BY e.start_date ASC
    `;

    const result = await pool.query(query, [userId]);
    const now = new Date();

    const past: Event[] = [];
    const current: Event[] = [];
    const upcoming: Event[] = [];

    result.rows.forEach((event) => {
      const startDate = new Date(event.start_date);
      const endDate = new Date(event.end_date);

      if (endDate < now) {
        past.push(event);
      } else if (startDate <= now && endDate >= now) {
        current.push(event);
      } else {
        upcoming.push(event);
      }
    });

    return { past, current, upcoming };
  }
}
