export interface Event {
  _id?: string;
  title: string;
  description: string;
  eventType: string;
  thumbnailUrl: string;
  location: string;
  eventDate: Date;
  creatorEmail: string;
  createdAt: Date;
  updatedAt: Date;
}
