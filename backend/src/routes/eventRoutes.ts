import { Router } from "express";
import {
  getAllEvents,
  getEventById,
  getUserEvents,
} from "../controllers/eventController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", authMiddleware, getAllEvents);
router.get("/my-events", authMiddleware, getUserEvents);
router.get("/:id", authMiddleware, getEventById);

export default router;
