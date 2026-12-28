import { Router } from "express";
import {
  getAllUpcomingEvents,
  getHomeEvents,
  createNewEvent,
  getEventDetails,
  joinEventController,
} from "../controllers/event.controller";
import { verifyToken } from "../middleware/auth.middleware";

const router = Router();

router.get("/", getAllUpcomingEvents);
router.get("/home", getHomeEvents);
router.post("/:id/join", verifyToken, joinEventController);
router.get("/:id", getEventDetails);

// Only authenticated users can create events.
router.post("/", verifyToken, createNewEvent);

export default router;
