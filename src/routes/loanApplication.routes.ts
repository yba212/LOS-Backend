import { Router } from "express";
import { LoanApplicationController } from "../controllers/loanApplication.controller";

const router = Router();

/**
 * POST /api/loan-applications
 * Submit a new loan application
 */
router.post("/", LoanApplicationController.submitApplication);

/**
 * GET /api/loan-applications
 * Get all user's applications
 */
router.get("/", LoanApplicationController.getUserApplications);

/**
 * GET /api/loan-applications/:applicationId
 * Get application details
 */
router.get("/:applicationId", LoanApplicationController.getApplication);

/**
 * PATCH /api/loan-applications/:applicationId/status
 * Update application status
 */
router.patch("/:applicationId/status", LoanApplicationController.updateApplicationStatus);

export default router;
