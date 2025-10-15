import { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";
import { BookingService } from "../services/bookingService";

const bookingService = new BookingService();

export const reserveValidation = [
  body("event_id").isInt({ min: 1 }).withMessage("Valid event_id is required"),
];

export const reserve = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { event_id } = req.body;
    const userId = (req as any).userId;

    const booking = await bookingService.createBooking(event_id, userId);

    res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelBooking = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const eventId = parseInt(req.params.eventId);
    const userId = (req as any).userId;

    if (isNaN(eventId)) {
      res.status(400).json({ error: "Invalid event ID" });
      return;
    }

    await bookingService.deleteBooking(eventId, userId);

    res.status(200).json({ message: "Booking cancelled successfully" });
  } catch (error) {
    next(error);
  }
};

export const getUserBookings = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = (req as any).userId;
    const bookings = await bookingService.getUserBookings(userId);

    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
};
