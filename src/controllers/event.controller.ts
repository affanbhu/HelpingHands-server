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

import { createEvent } from "../services/event.service";

export async function createNewEvent(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      title,
      description,
      eventType,
      thumbnailUrl,
      location,
      eventDate,
      creatorEmail,
    } = req.body;

    if (
      !title?.trim() ||
      !description?.trim() ||
      !eventType?.trim() ||
      !thumbnailUrl?.trim() ||
      !location?.trim() ||
      !eventDate ||
      !creatorEmail?.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "All event fields are required.",
      });
      return;
    }

    const parsedDate = new Date(eventDate);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate <= new Date()
    ) {
      res.status(400).json({
        success: false,
        message: "Please provide a valid future event date.",
      });
      return;
    }

    const now = new Date();

    const newEvent = {
      title: title.trim(),
      description: description.trim(),
      eventType: eventType.trim(),
      thumbnailUrl: thumbnailUrl.trim(),
      location: location.trim(),
      eventDate: parsedDate,
      creatorEmail: creatorEmail.trim(),
      createdAt: now,
      updatedAt: now,
    };

    const eventId = await createEvent(newEvent);

    res.status(201).json({
      success: true,
      message: "Event created successfully.",
      data: { eventId },
    });
  } catch (error) {
    console.error("Error creating event:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create event.",
    });
  }
}
