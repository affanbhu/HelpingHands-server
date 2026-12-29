import type { Request, Response } from "express";
import { uploadProfileImage } from "../services/image.service.js";

export async function uploadProfileImageController(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.file) {
    res.status(400).json({
      success: false,
      message: "Please select a profile picture.",
    });
    return;
  }

  try {
    const imageUrl = await uploadProfileImage(
      req.file.buffer,
      req.file.originalname
    );

    res.status(201).json({
      success: true,
      message: "Profile picture uploaded successfully.",
      data: {
        imageUrl,
      },
    });
  } catch (error) {
    console.error("Profile image upload failed:", error);

    res.status(502).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to upload your profile picture.",
    });
  }
}
