import { Collection, ObjectId } from "mongodb";
import { connectDB } from "../config/db.js";
import { Event } from "../types/event.js";

async function getEventsCollection(): Promise<Collection<Event>> {
  const db = await connectDB();
  return db.collection<Event>("events");
}

export async function getUpcomingEvents(): Promise<Event[]> {
  const events = await getEventsCollection();

  return events
    .find({ eventDate: { $gt: new Date() } })
    .sort({ eventDate: 1 })
    .toArray();
}

export async function getRecentUpcomingEvents(): Promise<Event[]> {
  const events = await getEventsCollection();

  return events
    .find({ eventDate: { $gt: new Date() } })
    .sort({ createdAt: -1 })
    .limit(6)
    .toArray();
}

export async function createEvent(
  eventData: Omit<Event, "_id">
): Promise<string> {
  const events = await getEventsCollection();

  const result = await events.insertOne(eventData as Event);

  return result.insertedId.toString();
}


export async function getEventById(id: string): Promise<Event | null> {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  const events = await getEventsCollection();

  return events.findOne({ _id: new ObjectId(id) }) as Promise<Event | null>;
}

export async function getEventsByCreator(
  creatorEmail: string
): Promise<Event[]> {
  const events = await getEventsCollection();

  return events
    .find({ creatorEmail })
    .sort({ eventDate: 1 })
    .toArray();
}

export async function updateEventByCreator(
  id: string,
  creatorEmail: string,
  updates: Partial<
    Pick<
      Event,
      | "title"
      | "description"
      | "eventType"
      | "thumbnailUrl"
      | "location"
      | "eventDate"
    >
  >
): Promise<Event | null> {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  const events = await getEventsCollection();

  const result = await events.updateOne(
    {
      _id: new ObjectId(id),
      creatorEmail,
    },
    {
      $set: {
        ...updates,
        updatedAt: new Date(),
      },
    }
  );

  if (result.matchedCount === 0) {
    return null;
  }

  return events.findOne({
    _id: new ObjectId(id),
    creatorEmail,
  });
}

export async function deleteEventByCreator(
  id: string,
  creatorEmail: string
): Promise<boolean> {
  if (!ObjectId.isValid(id)) {
    return false;
  }

  const events = await getEventsCollection();

  const result = await events.deleteOne({
    _id: new ObjectId(id),
    creatorEmail,
  });

  return result.deletedCount === 1;
}
