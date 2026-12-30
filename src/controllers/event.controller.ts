import { getUserEmail } from "../types/authenticated-request.js";
import { Request, Response } from "express";
import {
  getUpcomingEvents,
  getRecentUpcomingEvents,
} from "../services/event.service.js";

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

import { createEvent, getEventById } from "../services/event.service.js";

export async function createNewEvent(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (
      !req.body ||
      typeof req.body !== "object" ||
      Array.isArray(req.body)
    ) {
      res.status(400).json({
        success: false,
        message: "A valid event object is required.",
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const fields = [
      "title",
      "description",
      "eventType",
      "thumbnailUrl",
      "location",
    ] as const;

    for (const field of fields) {
      if (
        typeof body[field] !== "string" ||
        !body[field].trim()
      ) {
        res.status(400).json({
          success: false,
          message: `${field} must be a non-empty string.`,
        });
        return;
      }
    }

    const title = (body.title as string).trim();
    const description = (body.description as string).trim();
    const eventType = (body.eventType as string).trim();
    const thumbnailUrl = (body.thumbnailUrl as string).trim();
    const location = (body.location as string).trim();

    if (
      title.length > 120 ||
      description.length > 5000 ||
      eventType.length > 60 ||
      thumbnailUrl.length > 2048 ||
      location.length > 250
    ) {
      res.status(400).json({
        success: false,
        message: "One or more event fields exceed the allowed length.",
      });
      return;
    }

    const allowedEventTypes = [
      "Food Distribution",
      "Tree Plantation",
      "Community Cleanup",
      "Blood Donation",
      "Clothing Drive",
      "Education Support",
      "Other",
    ];

    if (!allowedEventTypes.includes(eventType)) {
      res.status(400).json({
        success: false,
        message: "Please select a valid event type.",
      });
      return;
    }

    try {
      const imageUrl = new URL(thumbnailUrl);

      if (!["http:", "https:"].includes(imageUrl.protocol)) {
        throw new Error("Unsupported URL protocol.");
      }
    } catch {
      res.status(400).json({
        success: false,
        message: "Please provide a valid HTTP or HTTPS thumbnail URL.",
      });
      return;
    }

    if (
      typeof body.eventDate !== "string" ||
      !body.eventDate.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Please provide a valid event date.",
      });
      return;
    }

    const parsedDate = new Date(body.eventDate);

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
      title,
      description,
      eventType,
      thumbnailUrl,
      location,
      eventDate: parsedDate,
      creatorEmail: getUserEmail(req),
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

export async function getEventDetails(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const event = await getEventById(req.params.id as string);

    if (!event) {
      res.status(404).json({
        success: false,
        message: "Event not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: event,
    });
  } catch (error) {
    console.error("Error retrieving event:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve event.",
    });
  }
}

import { joinEvent } from "../services/join.service.js";

export async function joinEventController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const result = await joinEvent(
      req.params.id as string,
      getUserEmail(req)
    );

    if (result === "invalid-event-id") {
      res.status(400).json({
        success: false,
        message: "Invalid event ID.",
      });
      return;
    }

    if (result === "event-not-found") {
      res.status(404).json({
        success: false,
        message: "Upcoming event not found.",
      });
      return;
    }

    if (result === "already-joined") {
      res.status(409).json({
        success: false,
        message: "You have already joined this event.",
      });
      return;
    }

    res.status(201).json({
      success: true,
      message: "You joined the event successfully!",
    });
  } catch (error) {
    console.error("Join event error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to join event.",
    });
  }
}
