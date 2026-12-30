import { getUserEmail } from "../types/authenticated-request.js";
import type { Request, Response } from "express";
import { getJoinedEventsByUser } from "../services/join.service.js";

export async function getMyJoinedEvents(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const events = await getJoinedEventsByUser(getUserEmail(req));

    res.status(200).json({
      success: true,
      message: "Your joined events were retrieved successfully.",
      data: events,
    });
  } catch (error) {
    console.error("Error retrieving joined events:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve your joined events.",
    });
  }
}
