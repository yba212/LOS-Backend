import { Router } from "express";

const router = Router();

/**
 * GET /api/csrf-token
 * Retrieve CSRF token for form submission
 */
router.get("/", (req, res) => {
  // Generate a simple CSRF token
  const token = Buffer.from(`${Date.now()}-${Math.random()}`).toString("base64");
  
  res.status(200).json({
    success: true,
    csrfToken: token,
  });
});

export default router;
