// Single source of truth for all personal content. Edit this file to update the site.

export const profile = {
  name: "Mayur M Patil",
  shortName: "Mayur Patil",
  initials: "MP",
  title: "Data Analyst",
  roles: ["Data Analyst", "Business Intelligence", "Data Visualization"],
  tagline:
    "I transform raw data into actionable insights, uncover meaningful patterns, and help businesses make smarter, data-driven decisions.",
  intro:
    "Performance-driven analyst working with Advanced Excel, SQL, and Power BI. I clean, model, and explore large datasets — from 2+ crore election records to 50K+ healthcare records — and turn them into dashboards and MIS reports that leadership actually uses.",
  email: "Patilmayur26661@gmail.com",
  phone: "+91 9574856237",
  location: "India",
  linkedin: "https://www.linkedin.com/in/mayur-patil-data-analyst",
  linkedinLabel: "linkedin.com/in/mayur-patil-data-analyst",
  github: "https://github.com/MP3680",
  githubLabel: "github.com/MP3680",
  resume: "/Mayur_Patil_Data_Analyst_Resume.pdf",
  currentRole: "Data Analyst at Media Vidya",
}

export const about = {
  paragraphs: [
    "I'm a data analyst who enjoys the full journey of a dataset — from messy, inconsistent source files to a clean model and a dashboard that answers a real business question. My day-to-day work involves data cleaning, transformation, exploratory analysis, and KPI tracking.",
    "At Media Vidya I own end-to-end analysis of large-scale election and campaign data, identifying voting patterns, turnout trends, and margins at booth and constituency level. Before that, I analysed healthcare records to surface treatment trends and operational gaps.",
    "I'm especially good at translating loosely defined business requirements into structured analytical work, and I use AI tools like ChatGPT, Copilot, and Gemini to move faster on documentation and exploration. I'm looking for a Data Analyst / BI Analyst role where I can drive measurable operational improvements.",
  ],
  facts: [
    { label: "Specialization", value: "BI dashboards, MIS reporting & EDA" },
    { label: "Technical interests", value: "Data modelling, DAX, SQL optimization" },
    { label: "Current focus", value: "Election & campaign analytics" },
    { label: "Looking for", value: "Data Analyst / BI Analyst roles" },
  ],
}

export type SkillGroup = {
  id: string
  title: string
  description: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: "analysis",
    title: "Data Analysis & Reporting",
    description: "Finding the signal and reporting it clearly.",
    skills: ["Exploratory Data Analysis", "KPI Tracking", "MIS Reporting", "Trend Analysis", "Vote Share & Margin Analysis", "Variance Analysis"],
  },
  {
    id: "sql",
    title: "Databases & SQL",
    description: "Structured querying and data extraction.",
    skills: ["SQL", "Joins", "Aggregations", "Subqueries", "Data Filtering", "Data Extraction"],
  },
  {
    id: "bi",
    title: "BI & Visualization",
    description: "Interactive reporting for decision makers.",
    skills: ["Power BI", "Data Modelling", "DAX", "Interactive Reports", "Performance Dashboards"],
  },
  {
    id: "transform",
    title: "Cleaning & Transformation",
    description: "Making large, messy datasets reliable.",
    skills: ["Power Query", "Data Validation", "Data Structuring", "Large Dataset Handling", "Reporting Automation"],
  },
  {
    id: "excel",
    title: "Excel & Scripting",
    description: "Fast analysis and workflow automation.",
    skills: ["Advanced Excel", "Pivot Tables", "Excel Formulas", "Python (Automation)", "Workflow Optimization"],
  },
  {
    id: "ai",
    title: "AI-Assisted Productivity",
    description: "Accelerating analysis and documentation.",
    skills: ["ChatGPT", "Microsoft Copilot", "Google Gemini", "Prompted Documentation"],
  },
]

export type PreviewKind = "area" | "bar" | "line" | "radial"

export type Project = {
  slug: string
  title: string
  summary: string
  problem: string
  approach: string[]
  findings: string[]
  impact?: string
  tools: string[]
  domain: string
  preview: PreviewKind
}

export const projects: Project[] = [
  {
    slug: "large-scale-performance-modeling",
    title: "Large-Scale Data Analytics & Performance Modeling",
    domain: "Performance analytics",
    summary:
      "Trend analysis, segmentation, and performance tracking on high-volume structured datasets, rolled up into summary dashboards.",
    problem:
      "Stakeholders needed a dependable way to compare performance across segments and over time, but the raw data was high-volume and spread across inconsistent files.",
    approach: [
      "Consolidated and cleaned high-volume structured datasets in Excel and SQL.",
      "Built segment-level aggregations and time-based trend views with SQL joins and subqueries.",
      "Developed analytical models and summary dashboards for strategic review.",
    ],
    findings: [
      "Segmentation exposed clear differences in performance that were hidden in aggregate totals.",
      "Trend views made it easy to spot periods of decline early.",
    ],
    tools: ["SQL", "Excel", "Power BI"],
    preview: "area",
  },
  {
    slug: "municipal-regional-automation",
    title: "Municipal & Regional Data Analysis Automation",
    domain: "Public sector",
    summary:
      "Ward-level variance and comparative analysis with automated reporting workflows built on Power Query and Pivot Tables.",
    problem:
      "Ward-level reports were assembled by hand each cycle, which was slow and produced inconsistent numbers between versions.",
    approach: [
      "Analysed ward-level datasets with Advanced Excel, Power Query, and Pivot Tables.",
      "Ran variance and comparative analysis across wards and regions.",
      "Automated the reporting workflow so refreshed data flows straight into standard outputs.",
    ],
    findings: [
      "Variance analysis highlighted wards that consistently deviated from regional averages.",
      "A single automated pipeline removed copy-paste errors between report versions.",
    ],
    impact: "Improved data consistency and operational efficiency of recurring reports.",
    tools: ["Excel", "Power Query", "Pivot Tables"],
    preview: "bar",
  },
  {
    slug: "healthcare-kpi-dashboards",
    title: "Healthcare KPI & Dashboard Analytics",
    domain: "Healthcare",
    summary:
      "Analysis of 50K+ structured healthcare records to identify performance gaps and operational trends, delivered as interactive KPI dashboards.",
    problem:
      "Departments lacked visibility into treatment trends and operational KPIs, and data inconsistencies made existing reports hard to trust.",
    approach: [
      "Validated and transformed 50K+ structured records to remove inconsistencies.",
      "Analysed treatment trends, performance patterns, and patient outcome indicators.",
      "Built interactive Excel and Power BI KPI dashboards with structured data models.",
    ],
    findings: [
      "Identified operational performance gaps across departments.",
      "Surfaced treatment trends that informed process optimization initiatives.",
    ],
    impact: "Analytical accuracy up 20%, data inconsistencies down 25%, reporting turnaround 30% faster.",
    tools: ["Power BI", "Excel", "Data Modelling"],
    preview: "line",
  },
  {
    slug: "media-monitoring-analytics",
    title: "Media Monitoring & Performance Analytics",
    domain: "Media & campaigns",
    summary:
      "Structured tracking frameworks for engagement metrics and performance indicators, with analytical reports for optimization.",
    problem:
      "Engagement and performance metrics were tracked ad hoc, making it hard to evaluate what was working across channels.",
    approach: [
      "Designed a structured tracking framework for engagement metrics and KPIs.",
      "Standardized data capture so metrics were comparable across periods.",
      "Generated analytical reports to support optimization and strategic evaluation.",
    ],
    findings: [
      "A consistent framework made period-over-period comparisons reliable.",
      "Reports pointed to the indicators most closely tied to performance.",
    ],
    tools: ["Excel", "Power BI", "SQL"],
    preview: "radial",
  },
]

export type Experience = {
  role: string
  company: string
  period: string
  type: string
  points: string[]
  tools: string[]
}

export const experience: Experience[] = [
  {
    role: "Data Analyst",
    company: "Media Vidya",
    period: "Jun 2024 — Present",
    type: "Full-time",
    points: [
      "Own end-to-end analysis of large-scale election and campaign datasets — 2+ crore (20M+) records — supporting strategic planning and voter targeting.",
      "Structure constituency-level data to identify voting patterns, turnout trends, and margins.",
      "Perform vote share, demographic segmentation, and performance tracking analysis to generate campaign insights.",
      "Developed 10+ interactive Power BI dashboards for leadership reporting and constituency comparisons.",
      "Optimized cleaning and transformation workflows with Power Query and advanced Excel functions.",
      "Produce structured MIS reports and analytical summaries; use AI tools to speed up analysis and documentation.",
    ],
    tools: ["Power BI", "SQL", "Advanced Excel", "Power Query", "ChatGPT", "Copilot"],
  },
  {
    role: "Data Analyst Intern",
    company: "Kabir Baug Math Sanstha",
    period: "Jan 2024 — Jun 2024",
    type: "Internship",
    points: [
      "Analyzed 50K+ healthcare records to identify treatment trends and patient outcome insights, improving analytical accuracy by 20%.",
      "Built Excel and Power BI dashboards to track KPIs and operational metrics across departments.",
      "Performed structured data validation and transformation, reducing data inconsistencies by 25%.",
      "Improved reporting turnaround time by 30% through dashboard automation and structured data modelling.",
    ],
    tools: ["Power BI", "Excel", "Data Validation"],
  },
]

export const education = [
  {
    degree: "Post Graduate Diploma in Data Science",
    institution: "Symbiosis Centre for Distance Learning",
    period: "2024 — 2026",
    status: "Pursuing",
  },
  {
    degree: "B.Sc. in Data Science",
    institution: "Bhagwan Mahaveer University",
    period: "2021 — 2024",
    status: "Completed",
  },
]

export const certifications = [
  { title: "Audit Job Simulation", issuer: "KPMG UK" },
  { title: "Data Visualization with Power BI", issuer: "Power BI" },
  { title: "Google Analytics Certification", issuer: "Google" },
  { title: "Excel Advanced Certification", issuer: "Microsoft Excel" },
]

export const stats = [
  { value: 2, suffix: "+", label: "Years of experience" },
  { value: 10, suffix: "+", label: "Power BI dashboards built" },
  { value: 4, suffix: "", label: "Certifications earned" },
  { value: 4, suffix: "", label: "Featured projects" },
]

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]
