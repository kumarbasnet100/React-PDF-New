import FormItemsOrganizationLayout from "./FormItemOrganizationLayout"
import ValueDisplay from "./ValueDisplay"
import LoanDetailsSection from "./LoanDetailsSection"
import { loanData } from "../data/data"

interface LoanDetailsFormProps {
  data?: typeof loanData
}

export default function LoanDetailsForm({ data = loanData }: LoanDetailsFormProps) {
  const handleEdit = (section: string) => {
    console.log(`Edit ${section} clicked`)
  }

  return (
    <div className="max-w-full mx-auto p-6">
      {/* Loan Details Section */}
      <LoanDetailsSection title="Loan Details" onEdit={() => handleEdit("loan details")}>
        <FormItemsOrganizationLayout>
          <FormItemsOrganizationLayout.Left>
            <ValueDisplay title="Loan Plan" value={data.loanDetails.loanPlan} />
            <ValueDisplay title="Loan Amount" value={data.loanDetails.loanAmount} />
            <ValueDisplay title="Loan Tenure" value={data.loanDetails.loanTenure} />
          </FormItemsOrganizationLayout.Left>
          <FormItemsOrganizationLayout.Right>
            <ValueDisplay title="Sub Loan Plan" value={data.loanDetails.subLoanPlan} />
            <ValueDisplay title="Interest Rate" value={data.loanDetails.interestRate} />
            <ValueDisplay title="Purpose of Loan" value={data.loanDetails.purposeOfLoan} />
          </FormItemsOrganizationLayout.Right>
        </FormItemsOrganizationLayout>
      </LoanDetailsSection>

      {/* Personal Details Section */}
      <LoanDetailsSection title="Personal Details" onEdit={() => handleEdit("personal details")}>
        <FormItemsOrganizationLayout>
          <FormItemsOrganizationLayout.Left>
            <ValueDisplay title="ID Type" value={data.personalDetails.idType} />
            <ValueDisplay title="ID Number" value={data.personalDetails.idNumber} />
            <ValueDisplay title="ID Issue Date" value={data.personalDetails.idIssueDate} />
            <ValueDisplay title="ID Expiry Date" value={data.personalDetails.idExpiryDate} />
            <ValueDisplay title="Full Name" value={data.personalDetails.fullName} />
            <ValueDisplay title="Gender" value={data.personalDetails.gender} />
            <ValueDisplay title="Nationality" value={data.personalDetails.nationality} />
            <ValueDisplay title="Date of Birth" value={data.personalDetails.dateOfBirth} />
          </FormItemsOrganizationLayout.Left>
          <FormItemsOrganizationLayout.Right>
            <ValueDisplay title="Marital Status" value={data.personalDetails.maritalStatus} />
            <ValueDisplay title="Occupancy Status" value={data.personalDetails.occupancyStatus} />
            <ValueDisplay title="Mobile Number" value={data.personalDetails.mobileNumber} />
            <ValueDisplay title="Office Phone Number" value={data.personalDetails.officePhoneNumber} />
            <ValueDisplay title="Personal Email Address" value={data.personalDetails.personalEmailAddress} />
            <ValueDisplay title="Number of Dependents" value={data.personalDetails.numberOfDependents} />
            <ValueDisplay title="Preferred Branch" value={data.personalDetails.preferredBranch} />
          </FormItemsOrganizationLayout.Right>
        </FormItemsOrganizationLayout>
      </LoanDetailsSection>

      {/* Address Details Section */}
      <LoanDetailsSection title="Address Details" onEdit={() => handleEdit("address details")}>
        <FormItemsOrganizationLayout>
          <FormItemsOrganizationLayout.Left>
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">Permanent Address</h3>
              <div className="space-y-3">
                <ValueDisplay title="Location" value={data.addressDetails.permanent.location} />
                <ValueDisplay title="Country" value={data.addressDetails.permanent.country} />
                <ValueDisplay title="Dzongkhag/State" value={data.addressDetails.permanent.dzongkhag} />
                <ValueDisplay title="Gewong/District" value={data.addressDetails.permanent.gewog} />
              </div>
            </div>
          </FormItemsOrganizationLayout.Left>
          <FormItemsOrganizationLayout.Right>
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">Temporary Address</h3>
              <div className="space-y-3">
                <ValueDisplay title="Location" value={data.addressDetails.temporary.location} />
                <ValueDisplay title="Country" value={data.addressDetails.temporary.country} />
                <ValueDisplay title="Dzongkhag/State" value={data.addressDetails.temporary.dzongkhag} />
                <ValueDisplay title="Gewong/District" value={data.addressDetails.temporary.gewog} />
              </div>
            </div>
          </FormItemsOrganizationLayout.Right>
        </FormItemsOrganizationLayout>
      </LoanDetailsSection>

      {/* Employment Details Section */}
      <LoanDetailsSection title="Employment Details" onEdit={() => handleEdit("employment details")}>
        <FormItemsOrganizationLayout>
          <FormItemsOrganizationLayout.Left>
            <ValueDisplay title="Type of Employment" value={data.employmentDetails.typeOfEmployment} />
            <ValueDisplay title="Name of Employer" value={data.employmentDetails.nameOfEmployer} />
          </FormItemsOrganizationLayout.Left>
          <FormItemsOrganizationLayout.Right>
            <ValueDisplay title="Designation" value={data.employmentDetails.designation} />
            <ValueDisplay title="Joining Date" value={data.employmentDetails.joiningDate} />
          </FormItemsOrganizationLayout.Right>
        </FormItemsOrganizationLayout>
      </LoanDetailsSection>

      {/* Financial Details Section */}
      <LoanDetailsSection title="Financial Details" onEdit={() => handleEdit("financial details")}>
        <FormItemsOrganizationLayout>
          <FormItemsOrganizationLayout.Left>
            <ValueDisplay title="Gross Salary" value={data.financialDetails.grossSalary} />
            <ValueDisplay title="Existing Liabilities" value={data.financialDetails.existingLiabilities} />
          </FormItemsOrganizationLayout.Left>
          <FormItemsOrganizationLayout.Right>
            <ValueDisplay title="Net Income" value={data.financialDetails.netIncome} />
          </FormItemsOrganizationLayout.Right>
        </FormItemsOrganizationLayout>
      </LoanDetailsSection>

      {/* Asset Information Section */}
      <LoanDetailsSection title="Asset Information" onEdit={() => handleEdit("asset information")}>
        <FormItemsOrganizationLayout>
          <FormItemsOrganizationLayout.Left>
            <ValueDisplay title="Asset Identified" value={data.assetInformation.assetIdentified} />
          </FormItemsOrganizationLayout.Left>
          <FormItemsOrganizationLayout.Right>
            <ValueDisplay title="Asset Category" value={data.assetInformation.assetCategory} />
          </FormItemsOrganizationLayout.Right>
        </FormItemsOrganizationLayout>
      </LoanDetailsSection>

      {/* Documents Uploaded Section */}
      <LoanDetailsSection title="Documents Uploaded" onEdit={() => handleEdit("documents uploaded")}>
        <FormItemsOrganizationLayout>
          <FormItemsOrganizationLayout.Left>
            <ValueDisplay title="ID Document" value={data.documentsUploaded.idDocument} />
            <ValueDisplay title="Passport sized photo" value={data.documentsUploaded.passportSizedPhoto} />
            <ValueDisplay title="Pay Slip" value={data.documentsUploaded.paySlip} />
          </FormItemsOrganizationLayout.Left>
          <FormItemsOrganizationLayout.Right>
            <ValueDisplay title="Contract Extension Letter" value={data.documentsUploaded.contractExtensionLetter} />
            <ValueDisplay title="Signed PDF Statement" value={data.documentsUploaded.signedPdfStatement} />
          </FormItemsOrganizationLayout.Right>
        </FormItemsOrganizationLayout>
      </LoanDetailsSection>

      {/* Guarantor Details Section */}
      <LoanDetailsSection title="Guarantor Details" onEdit={() => handleEdit("guarantor details")}>
        <FormItemsOrganizationLayout>
          <FormItemsOrganizationLayout.Left>
            <ValueDisplay title="Full Name" value={data.guarantorDetails.fullName} />
          </FormItemsOrganizationLayout.Left>
          <FormItemsOrganizationLayout.Right>
            <ValueDisplay title="Mobile Number" value={data.guarantorDetails.mobileNumber} />
          </FormItemsOrganizationLayout.Right>
        </FormItemsOrganizationLayout>
      </LoanDetailsSection>
    </div>
  )
}
