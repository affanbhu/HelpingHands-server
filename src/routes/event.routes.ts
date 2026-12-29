import { Router } from "express";
import {
  getAllUpcomingEvents,
  getHomeEvents,
  createNewEvent,
  getEventDetails,
  joinEventController,
} from "../controllers/event.controller.js";
import {
  getMyEvents,
  updateMyEvent,
  deleteMyEvent,
} from "../controllers/event-management.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { getMyJoinedEvents } from "../controllers/joined-event.controller.js";

const router = Router();

// Public event routes
router.get("/", getAllUpcomingEvents);
router.get("/home", getHomeEvents);

// Authenticated event-management routes
router.get("/mine", verifyToken, getMyEvents);
router.get("/joined", verifyToken, getMyJoinedEvents);
router.patch("/:id", verifyToken, updateMyEvent);
router.delete("/:id", verifyToken, deleteMyEvent);

// Event participation
router.post("/:id/join", verifyToken, joinEventController);

// Event details
router.get("/:id", getEventDetails);

// Event creation
router.post("/", verifyToken, createNewEvent);

export default router;
