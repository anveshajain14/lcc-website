import { image } from "framer-motion/client";

export const SITE = {
  name: "Legal Campus Consultancy",
  shortName: "LCC",
  tagline: "Your Rights, Our Commitment",
  email: "leglcampusconsultancy@gmail.com",
  phone: "+91 8595878836",
  address: "Placeholder Address, City, Country",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES = [
  {
    id: "service1",
    icon: "Scale",
    title: "service1",
    description: "One line description for service1.",
  },
  {
    id: "service2",
    icon: "Building2",
    title: "service2",
    description: "One line description for service2.",
  },
  {
    id: "service3",
    icon: "Shield",
    title: "service3",
    description: "One line description for service3.",
  },
] as const;

export const DETAILED_SERVICES = [
  {
    id: "Corporate Services",
    icon: "Scale",
    title: "Corporate compliance and legal advisory",
    description: "One line description for service1.",
    pointers: [
      "Incorporation of Company",
    "Consultancy on Company Law Matters",
    "Planning for Mergers, Acquisitions, De-mergers, and Corporate Re-organizations",
    "Filing of Annual Returns and Various Forms & Documents",
    "Clause 49 Review for Compliance with Fiscal, Corporate, and Tax Laws",
    "Secretarial Matters Including Share Transfers",
    "Maintenance of Statutory Records",
    "Consultancy on Public, Rights, and Bonus Issue of Shares",
    "Change of Name, Objects, Registered Office, etc."
    ],
  },
  {
    id: "Audit Services",
    icon: "Building2",
    title: "Audit Services",
    description: "Independent audits and assurance",
    pointers: [
    "Statutory Audits & Tax Audits",
    "Internal, Concurrent & Information System Audits",
    "Bank Revenue and Branch Audits",
    "Audit of Trusts, Societies & Educational Institutions",
    "Compliance Verification & Regulatory Audits",
    "Financial Statement Review & Certification",
    "Operational Efficiency Assessment",
    "Income Leakage Detection & Risk Evaluation"
    ],
  },
  {
    id: "Corporate Finance",
    icon: "Shield",
    title: "Corporate Finance",
    description: "Strategic funding and financial planning",
    pointers: [
      "Project Report Preparation",
    "CMA Data Preparation for Bank Financing",
    "Private Placement & Capital Raising Advisory",
    "Inter-Corporate Deposits & Funding Solutions",
    "Term Loans & Working Capital Assistance",
    "External Commercial Borrowings (ECB) Advisory"
    ],
  },
  {
    id: "SERVICES FOR NON-RESIDENTS",
    icon: "Gavel",
    title: "SERVICES FOR NON-RESIDENTS",
    description: "NRI taxation and regulatory support",
    pointers: [
       "PAN Registration & Compliance Support",
    "Tax Planning & Advisory Services",
    "Advance Ruling Assistance",
    "FEMA & RBI Regulatory Consultancy",
    "Income Tax Return Filing",
    "Investment Advisory Support",
    "Repatriation Certificate Services",
    "RBI Approval & Property Transaction Assistance"
    ],
  },
  {
    id: "ACCOUNTING SERVICES",
    icon: "FileText",
    title: "ACCOUNTING SERVICES",
    description: "Accurate bookkeeping and reporting",
    pointers: [
      "Accounting System Design & Implementation",
    "Financial Accounting & Bookkeeping",
    "Budgeting & Financial Planning",
    "Financial Reporting & MIS Reports",
    "Financial Analysis & Performance Review",
    "Asset Accounting Management",
    "Depreciation & Amortization Schedule Management"
    ],
  },
  {
    id: "PAYROLL",
    icon: "Globe",
    title: "PAYROLL",
    description: "End-to-end payroll management",
    pointers: [
      "Salary Processing & Monthly Payroll Management",
    "Statutory Deductions & Compliance (TDS, PF, ESI, Professional Tax)",
    "Payroll Tax Computation & Deposits",
    "Salary Disbursement & Online Payment Processing",
    "Secure Digital Payslip Distribution",
    "Employee Reimbursement Management",
    "Form 16 Preparation & Issuance",
    "Payroll Reconciliation & Compliance Reporting",
    "Gratuity, Pension & Superannuation Administration"
    ],
  },
  {
    id: "BENEFITS OF OUTSOURCING",
    icon: "Scale",
    title: "BENEFITS OF OUTSOURCING",
    description: "Efficient support for business operations",
    pointers: [
      "Greater Focus on Core Business Activities",
    "Optimized Utilization of Internal Resources",
    "Reduced Investment in Fixed Assets",
    "Significant Cost Savings",
    "Access to Professional Expertise",
    "Strengthened Internal Controls",
    "Enhanced Financial Reporting & Data Accuracy",
    "Secure Off-site Data Backup & Management"
    ],
  },
  {
    id: "INCOME TAX",
    icon: "Building2",
    title: "INCOME TAX",
    description: "Tax planning and compliance",
    pointers: [
      "Income Tax Advisory & Consultancy",
    "Corporate & Individual Tax Planning",
    "Tax-Efficient Salary Structure Design",
    "Advance Tax Rulings & NOC Assistance",
    "PAN Registration & Compliance Support",
    "Advance Tax Estimation & Filing",
    "Deferred Tax Liability Assessment",
    "Income Tax & Wealth Tax Return Filing",
    "Tax Assessments, Refunds & Department Liaison",
    "Appeals, Litigation & Tax Dispute Resolution",
    "FEMA Advisory & Compliance Support",
    "International Taxation & DTAA Advisory"
    ],
  },
  {
    id: "GST",
    icon: "Shield",
    title: "GST",
    description: "GST filing and advisory",
    pointers: [
      "GST Registration & Migration Services",
    "GST Return Filing & Compliance Management",
    "GST Advisory & Consultancy",
    "GST Audit & Assessment Support",
    "GST Implementation & Transition Management",
    "Input Tax Credit (ITC) Compilation & Reconciliation",
    "GST Record Maintenance & Compliance Monitoring",
    "Strategic Business Planning under GST",
    "Supplier & Buyer GST Management",
    "GSTIN Verification & HSN Code Assistance"
    ],
  },
  {
    id: "CORPORATE GOVERNANCE",
    icon: "Gavel",
    title: "CORPORATE GOVERNANCE",
    description: "Transparency, compliance, and accountability",
    pointers: [
      "Corporate Governance Advisory",
    "Internal & Independent Audits",
    "Independent Verification & Compliance Monitoring",
    "Board Supervision & Accountability Frameworks",
    "Independent Director & Audit Committee Advisory",
    "Disclosure, Transparency & Reporting Support",
    "Board Meeting Participation & Governance Assistance",
    "Regulatory Compliance with SEBI & Listing Requirements"
    ],
  },
  {
    id: "TAX DEDUCTED AT SOURCE (TDS)",
    icon: "FileText",
    title: "TAX DEDUCTED AT SOURCE (TDS)",
    description: "TDS compliance and return filing",
    pointers: [
      "TDS & TCS Compliance Advisory",
    "TAN Registration & Management",
    "TDS Calculation & Monthly Reconciliation",
    "TDS Deposit & Payment Processing",
    "TDS Certificate Issuance",
    "Quarterly TDS Return Filing",
    "Correction Statement Filing",
    "TDS Assessment & Compliance Review"
    ],
  },
] as const;

export const TEAM = [
  {
    name: "Adv. Preeti Jain",
    role: "ROLE",
    image:
      "data:image/png;base64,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",
    bio: "Profile description for Preeti Jain",
    expertise: ["Area1", "Area2", "Area3", "Area4"],
    email: "Preeti jain Email address",
  },
  {
    name: "CA Deepak Jain",
    role: "Role",
    image:"data:image/png;base64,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",
    bio: "Profile description for deepak Jain. ",
    expertise: ["Area1", "Area2", "Area3", "Area4"],
    email: "Deepak jain email address",
  },
  {
    name: "Adv. Gracy Jain ",
    role: "Role",
    image:
      "data:image/png;base64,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",
    bio: "Profile description for gracy Jain. ",
    expertise: ["Area1", "Area2", "Area3", "Area4"],
    email: "gracy jain email address",
  },
];
