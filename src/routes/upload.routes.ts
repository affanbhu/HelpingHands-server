import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { uploadProfileImageController } from "../controllers/upload.controller.js";
import { parseProfileImage } from "../middleware/upload.middleware.js";

const router = Router();

const profileImageUploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many upload attempts. Please try again later.",
  },
});

router.post(
  "/profile-image",
  profileImageUploadLimiter,
  parseProfileImage,
  uploadProfileImageController
);

export default router;
