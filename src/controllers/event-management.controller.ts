import { getUserEmail } from "../types/authenticated-request.js";
import type { Request, Response } from "express";
import {
  getEventsByCreator,
  updateEventByCreator,
  deleteEventByCreator,
} from "../services/event.service.js";

const allowedFields = [
  "title",
  "description",
  "eventType",
  "thumbnailUrl",
  "location",
  "eventDate",
] as const;

type EventUpdate = {
  title?: string;
  description?: string;
  eventType?: string;
  thumbnailUrl?: string;
  location?: string;
  eventDate?: Date;
};

function validateEventUpdates(
  body: unknown
): { updates: EventUpdate } | { error: string } {
  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body)
  ) {
    return { error: "A valid event update object is required." };
  }

  const input = body as Record<string, unknown>;
  const keys = Object.keys(input);

  if (keys.length === 0) {
    return { error: "Provide at least one field to update." };
  }

  if (keys.some((key) => !allowedFields.includes(key as typeof allowedFields[number]))) {
    return { error: "One or more fields are not allowed to be updated." };
  }

  const updates: EventUpdate = {};

  for (const field of allowedFields) {
    if (!(field in input)) continue;

    const value = input[field];

    if (field === "eventDate") {
      if (typeof value !== "string" && !(value instanceof Date)) {
        return { error: "Please provide a valid event date." };
      }

      const parsedDate = new Date(value);

      if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate <= new Date()
      ) {
        return { error: "The new event date must be in the future." };
      }

      updates.eventDate = parsedDate;
      continue;
    }

    if (typeof value !== "string" || !value.trim()) {
      return { error: `${field} must be a non-empty string.` };
    }

    const trimmed = value.trim();

    if (
      field === "eventType" &&
      ![
        "Food Distribution",
        "Tree Plantation",
        "Community Cleanup",
        "Blood Donation",
        "Clothing Drive",
        "Education Support",
        "Other",
      ].includes(trimmed)
    ) {
      return { error: "Please select a valid event type." };
    }

    if (
      (field === "title" && trimmed.length > 120) ||
      (field === "description" && trimmed.length > 5000) ||
      (field === "eventType" && trimmed.length > 60) ||
      (field === "location" && trimmed.length > 250) ||
      (field === "thumbnailUrl" && trimmed.length > 2048)
    ) {
      return { error: `${field} exceeds the maximum allowed length.` };
    }

    if (field === "thumbnailUrl") {
      try {
        const url = new URL(trimmed);

        if (!["http:", "https:"].includes(url.protocol)) {
          return { error: "Thumbnail URL must use HTTP or HTTPS." };
        }
      } catch {
        return { error: "Please provide a valid thumbnail URL." };
      }
    }

    updates[field] = trimmed;
  }

  return { updates };
}

export async function getMyEvents(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const events = await getEventsByCreator(getUserEmail(req));

    res.status(200).json({
      success: true,
      message: "Your events were retrieved successfully.",
      data: events,
    });
  } catch (error) {
    console.error("Error retrieving your events:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve your events.",
    });
  }
}

export async function updateMyEvent(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const validation = validateEventUpdates(req.body);

    if ("error" in validation) {
      res.status(400).json({
        success: false,
        message: validation.error,
      });
      return;
    }

    const event = await updateEventByCreator(
      req.params.id as string,
      getUserEmail(req),
      validation.updates
    );

    if (!event) {
      res.status(404).json({
        success: false,
        message: "Event not found or you do not have permission to update it.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Event updated successfully.",
      data: event,
    });
  } catch (error) {
    console.error("Error updating event:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update event.",
    });
  }
}

export async function deleteMyEvent(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const deleted = await deleteEventByCreator(
      req.params.id as string,
      getUserEmail(req)
    );

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Event not found or you do not have permission to delete it.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Event deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting event:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete event.",
    });
  }
}
