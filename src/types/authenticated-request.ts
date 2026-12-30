import type { Request } from "express";

export function getUserEmail(req: Request): string {
  const authenticatedRequest = req as Request & {
    user?: { email: string };
  };

  if (!authenticatedRequest.user?.email) {
    throw new Error("Authenticated user information is missing.");
  }

  return authenticatedRequest.user.email;
}
