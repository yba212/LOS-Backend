import { Request, Response } from "express";
import { LoanApplicationService } from "../services/loanApplication.service";

export class LoanApplicationController {
  /**
   * Submit a new loan application
   */
  static async submitApplication(req: Request, res: Response) {
    try {
      const { loanData, personalData, coBorrowerData, securityData, repaymentData } =
        req.body;

      // TODO: Get userId from authentication middleware
      const userId = req.headers["user-id"] as string || "anonymous";

      if (!loanData || !personalData || !securityData || !repaymentData) {
        return res.status(400).json({
          success: false,
          message: "Missing required application data",
          missingFields: {
            loanData: !loanData,
            personalData: !personalData,
            securityData: !securityData,
            repaymentData: !repaymentData,
          },
        });
      }

      const result = await LoanApplicationService.createApplication(
        {
          loanData,
          personalData,
          coBorrowerData,
          securityData,
          repaymentData,
        },
        userId
      );

      return res.status(201).json(result);
    } catch (error: any) {
      console.error("Error in submitApplication:", error);
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to submit application",
        error: error.message,
      });
    }
  }

  /**
   * Get application details
   */
  static async getApplication(req: Request, res: Response) {
    try {
      const { applicationId } = req.params;

      if (!applicationId) {
        return res.status(400).json({
          success: false,
          message: "Application ID is required",
        });
      }

      const application = await LoanApplicationService.getApplicationById(applicationId);

      return res.status(200).json({
        success: true,
        data: application,
      });
    } catch (error: any) {
      console.error("Error in getApplication:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch application",
      });
    }
  }

  /**
   * Get user's applications
   */
  static async getUserApplications(req: Request, res: Response) {
    try {
      // TODO: Get userId from authentication middleware
      const userId = req.headers["user-id"] as string || "anonymous";

      const applications = await LoanApplicationService.getUserApplications(userId);

      return res.status(200).json({
        success: true,
        data: applications,
      });
    } catch (error: any) {
      console.error("Error in getUserApplications:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch applications",
      });
    }
  }

  /**
   * Update application status
   */
  static async updateApplicationStatus(req: Request, res: Response) {
    try {
      const { applicationId } = req.params;
      const { status } = req.body;

      if (!applicationId || !status) {
        return res.status(400).json({
          success: false,
          message: "Application ID and status are required",
        });
      }

      const result = await LoanApplicationService.updateApplicationStatus(
        applicationId,
        status
      );

      return res.status(200).json(result);
    } catch (error: any) {
      console.error("Error in updateApplicationStatus:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update application",
      });
    }
  }
}
