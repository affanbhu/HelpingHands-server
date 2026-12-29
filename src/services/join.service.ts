import { ObjectId } from "mongodb";
import { connectDB } from "../config/db.js";
import { Event } from "../types/event.js";

interface JoinedEvent {
  _id?: ObjectId;
  eventId: ObjectId;
  userEmail: string;
  joinedAt: Date;
}

export async function joinEvent(
  eventId: string,
  userEmail: string
): Promise<"invalid-event-id" | "event-not-found" | "already-joined" | "joined"> {
  if (!ObjectId.isValid(eventId)) {
    return "invalid-event-id";
  }

  const db = await connectDB();
  const objectId = new ObjectId(eventId);

  const event = await db.collection<Event>("events").findOne({
    _id: objectId,
    eventDate: { $gt: new Date() },
  });

  if (!event) {
    return "event-not-found";
  }

  const joinedEvents = db.collection<JoinedEvent>("joinedEvents");

  await joinedEvents.createIndex(
    { eventId: 1, userEmail: 1 },
    { unique: true }
  );

  const existing = await joinedEvents.findOne({
    eventId: objectId,
    userEmail,
  });

  if (existing) {
    return "already-joined";
  }

  try {
    await joinedEvents.insertOne({
      eventId: objectId,
      userEmail,
      joinedAt: new Date(),
    });

    return "joined";
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return "already-joined";
    }

    throw error;
  }
}

export async function getJoinedEventsByUser(userEmail: string) {
  const db = await connectDB();

  return db.collection<JoinedEvent>("joinedEvents").aggregate([
    { $match: { userEmail } },
    {
      $lookup: {
        from: "events",
        localField: "eventId",
        foreignField: "_id",
        as: "event",
      },
    },
    { $unwind: "$event" },
    {
      $replaceRoot: {
        newRoot: {
          $mergeObjects: ["$event", { joinedAt: "$joinedAt" }],
        },
      },
    },
    { $sort: { eventDate: 1 } },
  ]).toArray();
}
