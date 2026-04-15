import { supabase } from "../lib/supabase";
import { LoanApplicationPayload } from "../types/loanApplication.types";

export class LoanApplicationService {
  /**
   * Validate required fields
   */
  private static validatePayload(payload: LoanApplicationPayload): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Validate loanData
    if (!payload.loanData) {
      errors.push("loanData is required");
    } else {
      if (!payload.loanData.loanType) errors.push("loanData.loanType is required");
      if (!payload.loanData.loanAmount) errors.push("loanData.loanAmount is required");
      if (!payload.loanData.loanPurpose) errors.push("loanData.loanPurpose is required");
    }

    // Validate personalData
    if (!payload.personalData) {
      errors.push("personalData is required");
    } else {
      if (!payload.personalData.applicantName) errors.push("personalData.applicantName is required");
      if (!payload.personalData.currEmail) errors.push("personalData.currEmail is required");
      if (!payload.personalData.currContact) errors.push("personalData.currContact is required");
      if (!payload.personalData.identificationNo) errors.push("personalData.identificationNo is required");
    }

    // Validate securityData
    if (!payload.securityData) {
      errors.push("securityData is required");
    } else {
      if (!payload.securityData.securityType) errors.push("securityData.securityType is required");
    }

    // Validate repaymentData
    if (!payload.repaymentData) {
      errors.push("repaymentData is required");
    } else {
      if (!payload.repaymentData.source) errors.push("repaymentData.source is required");
      if (!payload.repaymentData.monthlyIncome) errors.push("repaymentData.monthlyIncome is required");
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Create a new loan application
   */
  static async createApplication(payload: LoanApplicationPayload, userId: string) {
    try {
      // Validate payload
      const validation = this.validatePayload(payload);
      if (!validation.valid) {
        throw new Error(`Validation failed: ${validation.errors.join(", ")}`);
      }

      // Create main application record
      const { data: applicationData, error: appError } = await supabase
        .from("loan_applications")
        .insert({
          user_id: userId,
          status: "draft",
          loan_type: payload.loanData.loanType,
          loan_amount: payload.loanData.loanAmount,
          applicant_name: payload.personalData.applicantName,
          applicant_email: payload.personalData.currEmail,
          applicant_phone: payload.personalData.currContact,
          created_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (appError) throw appError;

      const applicationId = applicationData.id;

      // Store loan data
      await this.storeLoanData(applicationId, payload.loanData);

      // Store personal data
      await this.storePersonalData(applicationId, payload.personalData);

      // Store co-borrower data if exists
      if (payload.coBorrowerData?.name) {
        await this.storeCoBorrowerData(applicationId, payload.coBorrowerData);
      }

      // Store security data
      await this.storeSecurityData(applicationId, payload.securityData);

      // Store repayment data
      await this.storeRepaymentData(applicationId, payload.repaymentData);

      return {
        success: true,
        applicationId,
        message: "Application created successfully",
      };
    } catch (error) {
      console.error("Error creating application:", error);
      throw error;
    }
  }

  /**
   * Store loan-specific data
   */
  private static async storeLoanData(applicationId: string, loanData: any) {
    const { error } = await supabase.from("loan_details").insert({
      application_id: applicationId,
      loan_type: loanData.loanType,
      loan_sector: loanData.loanSector,
      loan_sub_sector: loanData.loanSubSector,
      loan_sub_sector_category: loanData.loanSubSectorCategory,
      loan_amount: loanData.loanAmount,
      loan_purpose: loanData.loanPurpose,
      tenure_months: loanData.tenure,
      interest_rate: loanData.interestRate,
    });

    if (error) throw error;
  }

  /**
   * Store personal data
   */
  private static async storePersonalData(applicationId: string, personalData: any) {
    const { error } = await supabase.from("applicant_personal_data").insert({
      application_id: applicationId,
      salutation: personalData.salutation,
      full_name: personalData.applicantName,
      nationality: personalData.nationality,
      identification_type: "CID",
      identification_no: personalData.identificationNo,
      identification_issue_date: personalData.identificationIssueDate,
      identification_expiry_date: personalData.identificationExpiryDate,
      gender: personalData.gender,
      date_of_birth: personalData.dateOfBirth,
      marital_status: personalData.maritalStatus,
      tpn: personalData.tpn,
      spouse_name: personalData.spouseName,
      spouse_cid: personalData.spouseCid,
      spouse_contact: personalData.spouseContact,
      bank_name: personalData.bankName,
      bank_account: personalData.bankAccount,
      primary_contact: personalData.currContact,
      alternate_contact: personalData.alternatePhone,
      email: personalData.currEmail,
      permanent_address: {
        country: personalData.permCountry,
        dzongkhag: personalData.permDzongkhag,
        gewog: personalData.permanentGewog,
        village: personalData.permVillage,
        thram: personalData.permThram,
        house_no: personalData.permHouse,
      },
      current_address: {
        country: personalData.currCountry,
        dzongkhag: personalData.currDzongkhag,
        gewog: personalData.currGewog,
        village: personalData.currVillage,
        flat_no: personalData.currFlat,
      },
      is_pep: personalData.pepPerson,
      pep_category: personalData.pepCategory,
      pep_sub_category: personalData.pepSubCategory,
      pep_related: personalData.pepRelated,
      pep_relationship: personalData.pepRelationship,
      pep_identification_no: personalData.pepIdentificationNo,
      is_related_to_bil: personalData.relatedToBil,
      employment_status: personalData.employmentStatus,
      occupation: personalData.occupation,
      organization_name: personalData.organizationName,
      employer_type: personalData.employerType,
      organization_location: personalData.orgLocation,
      employee_id: personalData.employeeId,
      joining_date: personalData.joiningDate,
      designation: personalData.designation,
      grade: personalData.grade,
      employee_type: personalData.employeeType,
      annual_income: personalData.annualIncome,
    });

    if (error) throw error;
  }

  /**
   * Store co-borrower data
   */
  private static async storeCoBorrowerData(applicationId: string, coBorrowerData: any) {
    const { error } = await supabase.from("co_borrowers").insert({
      application_id: applicationId,
      salutation: coBorrowerData.salutation,
      full_name: coBorrowerData.name,
      nationality: coBorrowerData.nationality,
      identification_type: coBorrowerData.identificationType,
      identification_no: coBorrowerData.cid,
      is_pep: coBorrowerData.pep,
      pep_related: coBorrowerData.pepRelated,
      relationship: coBorrowerData.relationship,
      contact_no: coBorrowerData.alternateContactNo,
      alternate_contact: coBorrowerData.alternatePhone,
    });

    if (error) throw error;
  }

  /**
   * Store security data
   */
  private static async storeSecurityData(applicationId: string, securityData: any) {
    const { error } = await supabase.from("loan_securities").insert({
      application_id: applicationId,
      security_type: securityData.securityType,
      property_location: securityData.propertyLocation,
      estimated_value: securityData.estimatedValue,
    });

    if (error) throw error;
  }

  /**
   * Store repayment data
   */
  private static async storeRepaymentData(applicationId: string, repaymentData: any) {
    const { error } = await supabase.from("repayment_details").insert({
      application_id: applicationId,
      income_source: repaymentData.source,
      monthly_income: repaymentData.monthlyIncome,
    });

    if (error) throw error;
  }

  /**
   * Get application by ID
   */
  static async getApplicationById(applicationId: string) {
    try {
      const { data: application, error } = await supabase
        .from("loan_applications")
        .select(`
          *,
          loan_details(*),
          applicant_personal_data(*),
          co_borrowers(*),
          loan_securities(*),
          repayment_details(*)
        `)
        .eq("id", applicationId)
        .single();

      if (error) throw error;
      return application;
    } catch (error) {
      console.error("Error fetching application:", error);
      throw error;
    }
  }

  /**
   * Get all applications for a user
   */
  static async getUserApplications(userId: string) {
    try {
      const { data: applications, error } = await supabase
        .from("loan_applications")
        .select(`
          id,
          status,
          loan_type,
          loan_amount,
          applicant_name,
          created_at,
          updated_at
        `)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return applications;
    } catch (error) {
      console.error("Error fetching user applications:", error);
      throw error;
    }
  }

  /**
   * Update application status
   */
  static async updateApplicationStatus(applicationId: string, status: string) {
    try {
      const { error } = await supabase
        .from("loan_applications")
        .update({ status, updated_at: new Date().toISOString() })
        .eq("id", applicationId);

      if (error) throw error;
      return { success: true, message: "Application status updated" };
    } catch (error) {
      console.error("Error updating application:", error);
      throw error;
    }
  }
}
