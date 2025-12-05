// Sample documents to demo retrieval; replace with your store.
export const sampleDocuments = [
    {
        id: "policy-remote-work",
        title: "Remote Work Policy (2025)",
        body: "Employees may work remotely up to 3 days per week with manager approval. Core hours are 10am–3pm local. New hires must be in-office the first 6 weeks. Equipment stipends: $900 every 24 months for laptop/peripherals. Travel to quarterly team onsites is company-paid.",
        tags: ["policy", "hr"],
        sensitivity: "public",
        allowedRoles: ["employee", "manager"]
    },
    {
        id: "sop-customer-refund",
        title: "Customer Refund SOP (Support)",
        body: "For refunds under $200, frontline support may approve same-day. $200–$1,000 requires manager review within 24h. Above $1,000 escalates to Finance. All refunds must include a case note in Salesforce with reason code, SKU, and approval path. Gift cards are treated as cash equivalents.",
        tags: ["support", "sop"],
        sensitivity: "internal",
        allowedRoles: ["support", "manager"]
    },
    {
        id: "kb-tooling",
        title: "Tooling Directory",
        body: "CRM: Salesforce. ERP: NetSuite. HRMS: Workday. ITSM: Jira Service Management. Access via Okta SSO. Automation must use service accounts with least privilege and stored in Vault; personal tokens are prohibited for production workflows.",
        tags: ["it", "tools"],
        sensitivity: "public",
        allowedRoles: ["employee", "it"]
    },
    {
        id: "security-data-handling",
        title: "Security: Data Handling Standards",
        body: "Data classes: Public, Internal, Confidential, Restricted. Customer PII is Restricted. Do not email or paste Restricted data into LLMs without an approved mask. All Restricted data at rest must be encrypted with KMS-managed keys; in transit require TLS1.2+. Access reviews run quarterly.",
        tags: ["security", "compliance"],
        sensitivity: "restricted",
        allowedRoles: ["security", "it", "compliance"]
    },
    {
        id: "sales-discount-guardrails",
        title: "Sales Discount Guardrails",
        body: "Standard discount cap: 15% without approvals. 15–30% requires Sales Director approval. Above 30% requires CFO sign-off. Multi-year deals must include CPI uplift clauses. All exceptions logged in CPQ with attached approvals.",
        tags: ["sales", "pricing"],
        sensitivity: "internal",
        allowedRoles: ["sales", "manager"]
    },
    {
        id: "finance-close-checklist",
        title: "Finance: Monthly Close Checklist",
        body: "Close timeline: Day 0 last business day, Day 1 revenue accruals, Day 2 expense accruals, Day 3 reconciliations, Day 4 leadership review. All journal entries require dual approval. Use NetSuite Close module; attach supporting schedules in Box folder /Finance/Close/2025-MM.",
        tags: ["finance", "accounting", "close"],
        sensitivity: "internal",
        allowedRoles: ["finance", "accounting", "manager"]
    },
    {
        id: "hr-onboarding",
        title: "HR: Onboarding Steps",
        body: "Day 0: send laptop to start address, provision Okta, email, Slack. Day 1: orientation + security training. Week 1: assign buddy, complete payroll forms, enroll in benefits. Manager must submit 30/60/90 plan by end of week 1 in Workday.",
        tags: ["hr", "onboarding"],
        sensitivity: "public",
        allowedRoles: ["employee", "manager", "hr"]
    },
    {
        id: "procurement-vendor-intake",
        title: "Procurement: Vendor Intake",
        body: "All new vendors require intake form, security questionnaire for SaaS, and DPA if processing PII. Spend under $10k uses lightweight review; $10k–$100k needs procurement sign-off; above $100k requires CFO approval. Submit purchase requests in Coupa; attach security review outcome.",
        tags: ["procurement", "legal", "security"],
        sensitivity: "internal",
        allowedRoles: ["procurement", "legal", "security", "manager"]
    },
    {
        id: "incident-response-sev1",
        title: "Incident Response: Sev1 Runbook",
        body: "Declare Sev1 when customer-impacting outage >15 minutes. Page on-call via PagerDuty, start Zoom bridge, appoint incident commander, scribe, and communications lead. External comms within 30 minutes via status page; internal updates every 20 minutes in #incidents. Postmortem required within 5 business days.",
        tags: ["security", "sre", "operations"],
        sensitivity: "restricted",
        allowedRoles: ["sre", "security", "it", "engineering"]
    },
    {
        id: "expense-policy",
        title: "Expense Policy",
        body: "Meals: $65/day domestic, $90/day international. Airfare: economy; premium economy allowed for flights >8 hours with manager approval. Hotels: mid-tier business class. Ride-share: standard only. Submit expenses within 30 days; receipts required for items >$25. Personal subscriptions are not reimbursable.",
        tags: ["finance", "policy", "travel"],
        sensitivity: "public",
        allowedRoles: ["employee", "manager"]
    }
];
