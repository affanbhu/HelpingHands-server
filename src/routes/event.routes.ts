import { Router } from "express";
import {
  getAllUpcomingEvents,
  getHomeEvents,
  createNewEvent,
  getEventDetails,
} from "../controllers/event.controller";
import { verifyToken } from "../middleware/auth.middleware";

const router = Router();

router.get("/", getAllUpcomingEvents);
router.get("/home", getHomeEvents);
router.get("/:id", getEventDetails);

// Only authenticated users can create events.
router.post("/", verifyToken, createNewEvent);

export default router;
