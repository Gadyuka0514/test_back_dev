import { Router } from "express";
import {
  reserve,
  cancelBooking,
  getUserBookings,
  reserveValidation,
} from "../controllers/bookingController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/reserve", authMiddleware, reserveValidation, reserve);
router.delete("/:eventId", authMiddleware, cancelBooking);
router.get("/", authMiddleware, getUserBookings);

export default router;
