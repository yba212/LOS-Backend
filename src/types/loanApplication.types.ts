export interface LoanData {
  loanType: string;
  loanSector: string;
  loanSubSector: string;
  loanSubSectorCategory: string;
  loanAmount: number;
  loanPurpose: string;
  tenure: number;
  interestRate: number;
}

export interface PersonalData {
  salutation: string;
  applicantName: string;
  nationality: string;
  identificationNo: string;
  identificationIssueDate: string;
  identificationExpiryDate: string;
  gender: string;
  dateOfBirth: string;
  maritalStatus: string;
  tpn: string;
  spouseName?: string;
  spouseCid?: string;
  spouseContact?: string;
  familyTree?: any;
  bankName: string;
  bankAccount: string;
  passportPhoto?: string;
  currContact: string;
  alternatePhone?: string;
  currEmail: string;
  permCountry: string;
  permDzongkhag: string;
  permanentGewog: string;
  permVillage: string;
  permThram?: string;
  permHouse?: string;
  currCountry: string;
  currDzongkhag: string;
  currGewog: string;
  currVillage: string;
  currFlat?: string;
  pepPerson: boolean;
  identificationProof?: string;
  pepSubCategory?: string;
  pepRelated?: boolean;
  pepRelationship?: string;
  pepIdentificationNo?: string;
  pepCategory?: string;
  pepSubCat2?: string;
  relatedToBil: boolean;
  employmentStatus: string;
  occupation: string;
  organizationName: string;
  employerType: string;
  orgLocation: string;
  employeeId?: string;
  joiningDate?: string;
  designation: string;
  grade?: string;
  employeeType: string;
  annualIncome: number;
}

export interface CoBorrowerData {
  salutation: string;
  name: string;
  nationality: string;
  identificationType: string;
  cid: string;
  pep: boolean;
  pepRelated: boolean;
  identificationProof?: string;
  relationship: string;
  alternateContactNo: string;
  alternatePhone?: string;
}

export interface SecurityData {
  securityType: string;
  propertyLocation: string;
  estimatedValue: number;
}

export interface RepaymentData {
  source: string;
  monthlyIncome: number;
}

export interface LoanApplicationPayload {
  loanData: LoanData;
  personalData: PersonalData;
  coBorrowerData: CoBorrowerData;
  securityData: SecurityData;
  repaymentData: RepaymentData;
}
