// skeleton/server/src/memoryDocs.ts

export interface MemoryDocument {
    doc_id: number;
    content: string;
    allowedRoles: string[]; // RBAC: which roles can access
  }
  
  export const memoryDocuments: MemoryDocument[] = [
    {
      doc_id: 1,
      content: "Company vacation policy: Employees are entitled to 21 days of paid leave per year.",
      allowedRoles: ["admin", "manager"],
    },
    {
      doc_id: 2,
      content: "Employee onboarding guide: Steps to set up your workstation, email, and internal tools.",
      allowedRoles: ["admin", "manager", "employee"],
    },
    {
      doc_id: 3,
      content: "IT security policy: Passwords must be at least 12 characters and updated every 90 days.",
      allowedRoles: ["admin", "IT", "manager"],
    },
    {
      doc_id: 4,
      content: "Expense reimbursement process: Submit receipts via the internal finance portal for approval.",
      allowedRoles: ["admin", "manager", "employee", "finance"],
    },
    {
      doc_id: 5,
      content: "Remote work guidelines: Employees may work from home up to 2 days per week with manager approval.",
      allowedRoles: ["admin", "manager", "employee"],
    },
  ];
  