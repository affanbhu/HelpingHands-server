import multer from "multer";
import { fileTypeFromBuffer } from "file-type";
import type { RequestHandler } from "express";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
});

export const parseProfileImage: RequestHandler = (
  req,
  res,
  next
) => {
  upload.single("image")(req, res, async (error) => {
    if (error instanceof multer.MulterError) {
      const isTooLarge = error.code === "LIMIT_FILE_SIZE";

      res.status(isTooLarge ? 413 : 400).json({
        success: false,
        message: isTooLarge
          ? "Image must not exceed 5 MB."
          : "Invalid image upload.",
      });
      return;
    }

    if (error) {
      res.status(400).json({
        success: false,
        message: "Unable to process the uploaded image.",
      });
      return;
    }

    if (!req.file) {
      res.status(400).json({
        success: false,
        message: "Please select a profile picture.",
      });
      return;
    }

    try {
      const detectedType = await fileTypeFromBuffer(req.file.buffer);

      if (
        !detectedType ||
        !ALLOWED_IMAGE_TYPES.includes(detectedType.mime)
      ) {
        res.status(400).json({
          success: false,
          message: "Only valid JPEG, PNG, and WebP images are allowed.",
        });
        return;
      }

      req.file.mimetype = detectedType.mime;
      next();
    } catch {
      res.status(400).json({
        success: false,
        message: "The uploaded image could not be verified.",
      });
    }
  });
};
