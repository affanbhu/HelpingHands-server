import { Request, Response } from "express";
import {
  getUpcomingEvents,
  getRecentUpcomingEvents,
} from "../services/event.service";

export async function getAllUpcomingEvents(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const events = await getUpcomingEvents();

    res.status(200).json({
      success: true,
      message: "Upcoming events retrieved successfully",
      data: events,
    });
  } catch (error) {
    console.error("Error retrieving upcoming events:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve upcoming events",
    });
  }
}

export async function getHomeEvents(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const events = await getRecentUpcomingEvents();

    res.status(200).json({
      success: true,
      message: "Recent upcoming events retrieved successfully",
      data: events,
    });
  } catch (error) {
    console.error("Error retrieving homepage events:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve homepage events",
    });
  }
}
