-- Loan Applications Table
CREATE TABLE IF NOT EXISTS loan_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  status TEXT DEFAULT 'draft',
  loan_type TEXT NOT NULL,
  loan_amount DECIMAL(15, 2) NOT NULL,
  applicant_name TEXT NOT NULL,
  applicant_email TEXT,
  applicant_phone TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Loan Details Table
CREATE TABLE IF NOT EXISTS loan_details (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID NOT NULL REFERENCES loan_applications(id) ON DELETE CASCADE,
  loan_type TEXT NOT NULL,
  loan_sector TEXT,
  loan_sub_sector TEXT,
  loan_sub_sector_category TEXT,
  loan_amount DECIMAL(15, 2) NOT NULL,
  loan_purpose TEXT,
  tenure_months INTEGER,
  interest_rate DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Applicant Personal Data Table
CREATE TABLE IF NOT EXISTS applicant_personal_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID NOT NULL REFERENCES loan_applications(id) ON DELETE CASCADE,
  salutation TEXT,
  full_name TEXT NOT NULL,
  nationality TEXT,
  identification_type TEXT,
  identification_no TEXT,
  identification_issue_date DATE,
  identification_expiry_date DATE,
  gender TEXT,
  date_of_birth DATE,
  marital_status TEXT,
  tpn TEXT,
  spouse_name TEXT,
  spouse_cid TEXT,
  spouse_contact TEXT,
  bank_name TEXT,
  bank_account TEXT,
  primary_contact TEXT NOT NULL,
  alternate_contact TEXT,
  email TEXT,
  permanent_address JSONB,
  current_address JSONB,
  is_pep BOOLEAN DEFAULT FALSE,
  pep_category TEXT,
  pep_sub_category TEXT,
  pep_related BOOLEAN DEFAULT FALSE,
  pep_relationship TEXT,
  pep_identification_no TEXT,
  is_related_to_bil BOOLEAN DEFAULT FALSE,
  employment_status TEXT,
  occupation TEXT,
  organization_name TEXT,
  employer_type TEXT,
  organization_location TEXT,
  employee_id TEXT,
  joining_date DATE,
  designation TEXT,
  grade TEXT,
  employee_type TEXT,
  annual_income DECIMAL(15, 2),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Co-Borrowers Table
CREATE TABLE IF NOT EXISTS co_borrowers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID NOT NULL REFERENCES loan_applications(id) ON DELETE CASCADE,
  salutation TEXT,
  full_name TEXT NOT NULL,
  nationality TEXT,
  identification_type TEXT,
  identification_no TEXT,
  is_pep BOOLEAN DEFAULT FALSE,
  pep_related BOOLEAN DEFAULT FALSE,
  relationship TEXT,
  contact_no TEXT,
  alternate_contact TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Loan Securities Table
CREATE TABLE IF NOT EXISTS loan_securities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID NOT NULL REFERENCES loan_applications(id) ON DELETE CASCADE,
  security_type TEXT NOT NULL,
  property_location TEXT,
  estimated_value DECIMAL(15, 2),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Repayment Details Table
CREATE TABLE IF NOT EXISTS repayment_details (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID NOT NULL REFERENCES loan_applications(id) ON DELETE CASCADE,
  income_source TEXT,
  monthly_income DECIMAL(15, 2),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_loan_applications_user_id ON loan_applications(user_id);
CREATE INDEX IF NOT EXISTS idx_loan_applications_status ON loan_applications(status);
CREATE INDEX IF NOT EXISTS idx_loan_details_application_id ON loan_details(application_id);
CREATE INDEX IF NOT EXISTS idx_personal_data_application_id ON applicant_personal_data(application_id);
CREATE INDEX IF NOT EXISTS idx_co_borrowers_application_id ON co_borrowers(application_id);
CREATE INDEX IF NOT EXISTS idx_securities_application_id ON loan_securities(application_id);
CREATE INDEX IF NOT EXISTS idx_repayment_application_id ON repayment_details(application_id);
