import { Router } from "express";
import {
  getAllUpcomingEvents,
  getHomeEvents,
} from "../controllers/event.controller";

const router = Router();

// Get all upcoming events
router.get("/", getAllUpcomingEvents);

// Get six recent upcoming events for homepage
router.get("/home", getHomeEvents);

export default router;

// Create a new event
import { createNewEvent } from "../controllers/event.controller";

router.post("/", createNewEvent);
