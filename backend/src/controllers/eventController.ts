import { Request, Response, NextFunction } from "express";
import { EventService } from "../services/eventService";

const eventService = new EventService();

export const getAllEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = (req as any).userId;
    const events = await eventService.getAllEvents(userId);

    res.status(200).json(events);
  } catch (error) {
    next(error);
  }
};

export const getEventById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const eventId = parseInt(req.params.id);
    const userId = (req as any).userId;

    if (isNaN(eventId)) {
      res.status(400).json({ error: "Invalid event ID" });
      return;
    }

    const event = await eventService.getEventById(eventId, userId);

    res.status(200).json(event);
  } catch (error) {
    next(error);
  }
};

export const getUserEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = (req as any).userId;
    const events = await eventService.getUserEvents(userId);

    res.status(200).json(events);
  } catch (error) {
    next(error);
  }
};
