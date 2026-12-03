/* ─── Scope of Work — client case studies ───
   Facts come from the project briefs only. To add a client, append one
   object to `clientProjects`; the cards and case-study view pick it up. */

export type Metric = { value: string; label: string };
export type FeatureGroup = { icon: string; title: string; items: string[] };
export type Challenge = { problem: string; solution: string };
export type StackGroup = { label: string; items: string[] };

export type ClientProject = {
  id: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  icon: string;
  image: string;
  color: string;
  gradient: string;
  tagline: string;
  cardDesc: string;
  role: string;
  timeline: string;
  access: string;
  metrics: Metric[];
  overview: string;
  problem: string;
  solution: string;
  features: FeatureGroup[];
  automation?: string[];
  challenges: Challenge[];
  quality?: string[];
  stack: StackGroup[];
  results: string[];
  learned: string[];
  tags: string[];
};

export const clientProjects: ClientProject[] = [
  /* ── 1. KLM ── */
  {
    id: "klm",
    title: "KLM Task Manager",
    client: "K.L. Mahajan & Sons (Invincible)",
    industry: "Sports-goods manufacturing & export, India",
    category: "Operations & Workflow Platform",
    icon: "🏭",
    image: "/images/clients/klm.svg",
    color: "#2563eb",
    gradient: "linear-gradient(135deg,#1e3a8a 0%,#2563eb 55%,#38bdf8 100%)",
    tagline: "One web app that runs a sports-goods exporter's daily operations, from tasks to dispatch.",
    cardDesc:
      "An internal operations app that replaced a maze of Google Sheets. Employees see their own work, department heads see their department, and the owner sees the whole business on one dashboard.",
    role: "Full-stack developer: planning, design, development, deployment and ongoing support",
    timeline: "May 2026 – present",
    access: "Private internal app (demo video on request)",
    metrics: [
      { value: "400+", label: "Updates shipped" },
      { value: "5", label: "User roles" },
      { value: "Daily", label: "Used by the team" },
      { value: "Live", label: "Google Sheets sync" },
    ],
    overview:
      "KLM Task Manager is an internal web app for K.L. Mahajan & Sons (Invincible), a sports-goods manufacturing and export company in India. It brings tasks, business workflows, production tracking, order-to-dispatch reports, cost sheets and worker payment vouchers into one place. I have built and supported it since May 2026, and the team uses it every day.",
    problem:
      "Daily operations ran on many separate Google Sheets: task lists, order-to-dispatch tracking, production planning, cost sheets and worker payment vouchers. Nobody had one place to see what was pending, who was late, or how each department was doing. Management had to open many sheets and chase people by hand.",
    solution:
      "One web app with one login. Every employee sees their own work, department heads see their department, and the owner sees the whole business on one dashboard. The app reads the existing Google Sheets live, so the team kept working the way they knew, and the app's own data is stored in PostgreSQL.",
    features: [
      {
        icon: "✅",
        title: "Tasks & Workflows (FMS)",
        items: [
          "Delegation tasks, recurring checklists (daily / weekly / monthly / quarterly), task transfer, approvals, comments and bulk actions",
          "Holidays and weekly offs skipped automatically",
          "FMS: step-by-step workflows read from Google Sheets. Each employee sees only their own pending steps and marks them Done in the app",
          "FMS Admin screen to set up and change flows",
        ],
      },
      {
        icon: "📊",
        title: "Performance & Owner View",
        items: [
          "Weekly KRA / KPI score for every employee: planned vs done, on time vs late",
          "Red / yellow / green status, pending-task breakdown and CSV export",
          "Owner Dashboard with company-wide KPIs and charts",
          "One-click PDF Owner Presentation",
        ],
      },
      {
        icon: "🧵",
        title: "Production & Orders",
        items: [
          "Production & PPC dashboard: planned TAT vs actual for each department (cutting, printing, stitching and more)",
          "Filters by buyer, merchant, order status and production line, with PDF and CSV export",
          "Order-to-Dispatch reports for export and domestic orders, with delay % and auto-refresh every 2 minutes",
        ],
      },
      {
        icon: "💰",
        title: "Costing & Payments",
        items: [
          "Master Rate List and cost sheets: create, edit, revise (the earlier version is kept) and delete",
          "Print-ready one-page PDF, with role-based edit and delete rights",
          "Voucher Dashboard and entry form for worker (karigar) payment vouchers, saved straight to Google Sheets, with daily and monthly charts",
        ],
      },
      {
        icon: "🔔",
        title: "People & Notifications",
        items: [
          "Leave tracker with an approver flow, holiday calendar, birthday and festival notices",
          "In-app bell, browser push alerts and scheduled email reminders",
        ],
      },
      {
        icon: "🔐",
        title: "Security, Access & More",
        items: [
          "JWT login, hashed passwords and self-service password change",
          "Role-based access (Admin, HOD, PC, Employee, View-only) with per-user permissions",
          "Legal case tracker, product catalogues, daily PC reports, sales reports and forms",
          "Works on desktop and mobile, and every page has its own URL",
        ],
      },
    ],
    challenges: [
      {
        problem: "Busy dashboards ran into Google Sheets API quota limits.",
        solution: "Cut repeated reads with caching and retries, so dashboards stay fast and the live app is never blocked.",
      },
      {
        problem: "App data had to move from Google Sheets to PostgreSQL while the business kept running.",
        solution: "Built a hybrid data layer for the move, and fixed race conditions so a task marked Done never goes back to pending.",
      },
      {
        problem: "Serverless hosting runs several instances at once, which can make IDs and reads disagree.",
        solution: "Made record IDs and reads stay consistent across all instances.",
      },
      {
        problem: "Users often add rows or columns to the source sheets, which broke fixed-position reports.",
        solution: "Reports now find the header row and each column by name, so they keep working after sheet edits.",
      },
      {
        problem: "Charts and PDFs had to stay readable on every screen size.",
        solution: "Chart labels never overlap, and PDFs always fit on one page.",
      },
    ],
    stack: [
      { label: "Front end", items: ["HTML", "CSS", "Vanilla JavaScript (SPA)", "Chart.js"] },
      { label: "Back end", items: ["Node.js", "Express", "REST API"] },
      { label: "Data", items: ["PostgreSQL", "Google Sheets API", "Google Apps Script (Drive uploads)"] },
      { label: "Auth & email", items: ["JWT", "bcrypt", "Nodemailer"] },
      { label: "Hosting", items: ["Vercel (serverless)", "Auto-deploys from GitHub"] },
      { label: "Exports", items: ["PDF", "CSV", "Excel (.xlsx)"] },
    ],
    results: [
      "One place to see pending work, late tasks and department performance, instead of opening many sheets.",
      "Used daily by the team, with 400+ updates shipped as new needs came in.",
      "The team kept the Google Sheets they already knew; the app reads them live.",
      "The owner gets a company-wide view and a one-click PDF presentation.",
      "Reminders reach people automatically through in-app, push and email notifications.",
    ],
    learned: [
      "Building on the tools a team already uses (Google Sheets) makes a new system far easier to adopt.",
      "Moving live data needs a careful hybrid phase, not a one-day switch.",
      "API quotas and serverless hosting shape the design as much as features do, so caching and consistency must be planned early.",
      "Reading data by column name instead of position lets reports survive real-world sheet edits.",
    ],
    tags: ["Node.js", "Express", "PostgreSQL", "Google Sheets API", "Chart.js", "JWT", "Vercel"],
  },

  /* ── 2. Zeeta ── */
  {
    id: "zeeta",
    title: "Zeeta Task Manager",
    client: "Zeeta Electronics",
    industry: "Manufacturing (electrical components)",
    category: "On-Premise Task & KPI Platform",
    icon: "⚡",
    image: "/images/clients/zeeta.svg",
    color: "#0d9488",
    gradient: "linear-gradient(135deg,#134e4a 0%,#0d9488 55%,#5eead4 100%)",
    tagline: "A task, approval and KPI platform running on a manufacturer's own office network.",
    cardDesc:
      "A web app on the client's office network that replaced sheets and paper: tasks, PC follow-ups, HOD-approved checklists and Power BI-style dashboards with drill-downs, backed by 400+ automated tests.",
    role: "Full-stack developer: designed, built, tested and delivered the whole system",
    timeline: "2026",
    access: "Private, runs on the client's office LAN",
    metrics: [
      { value: "400+", label: "Automated tests" },
      { value: "6", label: "Access roles" },
      { value: "1 zip", label: "Install" },
      { value: "LAN", label: "On-premise" },
    ],
    overview:
      "Zeeta Task Manager is a web app for Zeeta Electronics, a company that makes electrical components. It runs on the company's own office network (LAN) and brings task assignment, process-coordinator follow-ups, checklists, audits and KPI scoring into one system, with dashboards where every number opens the list behind it.",
    problem:
      "The company tracked tasks, follow-ups, audits and KPIs in many Google Sheets and on paper. Management could not see who was on time and who was delayed. Approvals were done by hand, and every department reported in its own format.",
    solution:
      "One web app on the company's own network, installed from a single zip file on a Windows server. Tasks, approvals, checklists, leave and KPIs live in one place, Google Sheets stay in sync, and management sees live performance on one-screen dashboards.",
    features: [
      {
        icon: "✅",
        title: "Task Manager",
        items: [
          "Assign tasks by category (Routine, Project, 5S & TPM) to one or many employees, with daily / weekly / monthly repeat rules",
          "Task Sheet with filters, search, Excel / CSV export, Excel bulk upload and a safe bulk delete (archived, history kept)",
          "Target-date revisions with full history, and delayed / on-time tracking",
          "\"My Tasks\" and \"Assigned Tasks\" views, with the assignment date and time shown everywhere",
        ],
      },
      {
        icon: "🧭",
        title: "PC (Process Coordinator) Workflow",
        items: [
          "PC Assignment: find tasks with no PC, assign one, or bulk delete them",
          "PC Follow-up: approve completed work, complete several tasks at once, add remarks",
          "Filters by date, status, department and doer, plus task search and export",
          "PC Report",
        ],
      },
      {
        icon: "📊",
        title: "Power BI-style Dashboards",
        items: [
          "One-screen layout: every number and chart opens a drill-down popup",
          "Main dashboard: KPIs, department and employee performance, week-wise trends",
          "HOD Dashboard: HOD-wise team performance with a team drill-down",
          "Zone Wise Score: audit scores, suggestions and kaizens read live from Google Sheets",
          "KPI Scoring: KPI master, scores, and a \"target vs actual\" sheet matched to each KPI point automatically",
        ],
      },
      {
        icon: "☑️",
        title: "Checklists",
        items: [
          "Daily, weekly, monthly, quarterly and yearly checklists by department and doer",
          "Doer ticks it → HOD approves → it counts as completed",
          "Upcoming view, completed history and a checklist dashboard with a week filter",
          "Soft delete with an audit trail",
        ],
      },
      {
        icon: "🗂️",
        title: "Admin & People",
        items: [
          "Leave Tracker with approvals and holidays",
          "Masters: employees (Excel import, merging of re-added employees), departments with HODs, PC master",
          "Roles & permissions with scopes: Super Admin, MIS, PC, HOD, EA, Employee",
          "Audit log, settings, in-app and browser notifications, printable PDF login-ID sheets per department",
        ],
      },
      {
        icon: "🔌",
        title: "Integrations & Deployment",
        items: [
          "Google Sheets sync: an \"All Tasks\" sheet syncs tasks and repeat rules; KPI and Zone sheets feed the dashboards",
          "Installed from a single zip on a Windows server in the office",
          "Database changes apply automatically when the server starts",
        ],
      },
    ],
    challenges: [
      {
        problem: "Managers had to map \"Target vs Actual\" sheet rows to KPI points by hand.",
        solution: "Automatic matching by KPI number, then unit, then word matching, so no manual mapping is needed.",
      },
      {
        problem: "A Google Sheets sync could overwrite finished work or create duplicate tasks.",
        solution: "The sync never touches completed tasks, avoids duplicates, and archives (never deletes) removed rows with full history.",
      },
      {
        problem: "Approvals needed strict control over who can see and approve what.",
        solution: "PC approval and HOD checklist approval, with role- and department-based access on every screen.",
      },
      {
        problem: "Deleted records still had to be traceable.",
        solution: "Soft delete with a complete audit trail: nothing is lost and every change can be traced.",
      },
      {
        problem: "Dashboard counts and drill-down lists had to always agree.",
        solution: "One-screen dashboards that fit any screen, where every number, bar, row and chip opens the exact list behind it, and the popup always matches the count.",
      },
      {
        problem: "Due dates, late / on-time status and week numbers had to be right for an Indian team.",
        solution: "Correct Indian Standard Time handling everywhere in the app.",
      },
      {
        problem: "The client needed a simple install on their own network.",
        solution: "A one-zip, zero-configuration install on a Windows server in the office.",
      },
    ],
    quality: [
      "400+ automated tests",
      "End-to-end browser checks of every page, for each role",
      "Numbers cross-checked between pages and against the source sheets",
      "Read-only data-integrity checks before every delivery",
    ],
    stack: [
      { label: "Front end", items: ["React 19", "Vite", "TanStack Query", "Tailwind CSS v4", "Recharts"] },
      { label: "Back end", items: ["Node.js", "Express 5", "Prisma ORM", "Zod (shared validation)"] },
      { label: "Database", items: ["MariaDB / MySQL"] },
      { label: "Integrations", items: ["Google Sheets API", "PDF generation", "Excel generation"] },
      { label: "Testing", items: ["Vitest", "Headless Chrome end-to-end tests"] },
      { label: "Deployment", items: ["Windows server on office LAN", "Single-zip install", "Auto DB migrations"] },
    ],
    results: [
      "One place for all tasks, follow-ups and checklists, instead of sheets and paper.",
      "Management sees live performance on dashboards instead of waiting for manual reports.",
      "PC and HOD approvals and audits are tracked automatically, with full history.",
      "Every department works in the same system and the same format.",
      "Data from the old sheets carried over through the sync, with removed rows archived instead of lost.",
    ],
    learned: [
      "On-premise delivery works best when installation is boring: one zip, no setup steps.",
      "When dashboards drill down, the count and the list must come from the same logic, or people stop trusting the numbers.",
      "Soft deletes and audit trails turn \"who changed this?\" into a quick lookup.",
      "A large automated test suite is what makes frequent changes safe on a live system.",
    ],
    tags: ["React 19", "Node.js", "Express 5", "Prisma", "MySQL", "Tailwind CSS", "Google Sheets API", "Vitest"],
  },

  /* ── 3. Raabta ── */
  {
    id: "raabta",
    title: "Raabta Task Manager",
    client: "Raabta by Rahul",
    industry: "Jewellery business",
    category: "Mini-ERP & Operations Platform",
    icon: "💎",
    image: "/images/clients/raabta.svg",
    color: "#be185d",
    gradient: "linear-gradient(135deg,#831843 0%,#be185d 55%,#f9a8d4 100%)",
    tagline: "A role-based mini-ERP with tasks, workflows, HR onboarding, inventory and automatic reminders.",
    cardDesc:
      "A mini-ERP for a jewellery business that replaced scattered Google Sheets and WhatsApp messages. Tasks, production workflows, a 20-step HR onboarding flow and gold & silver inventory in one role-based app, with automatic reminders so nothing gets missed.",
    role: "Full-stack developer: design, backend, frontend, deployment and automation",
    timeline: "Jun – Oct 2026 (ongoing)",
    access: "Private internal app",
    metrics: [
      { value: "315+", label: "Commits" },
      { value: "120+", label: "API endpoints" },
      { value: "~24.5K", label: "Lines of code" },
      { value: "4", label: "User roles" },
    ],
    overview:
      "Raabta Task Manager is a full-stack operations platform, a mini-ERP, for a jewellery business. It covers checklists, delegated work, multi-step production workflows, HR hiring, expenses and gold & silver inventory. I built it from June 2026 and kept shipping changes from live client feedback: 315+ commits, about 24,500 lines of code and 120+ REST API endpoints.",
    problem:
      "Daily checklists, delegated work, production workflows, HR hiring and inventory were spread across Google Sheets and WhatsApp messages. There was no accountability, no view of overdue work, and no single place for management to measure employee performance.",
    solution:
      "A role-based web app where every employee sees their own tasks, managers track their department, and admins get company-wide reports, with automatic WhatsApp, email and browser reminders so nothing gets missed.",
    features: [
      {
        icon: "✅",
        title: "Dashboard & Tasks",
        items: [
          "Live counts of pending, overdue, completed and upcoming tasks, with pie charts and performance scores",
          "Recurring checklists (daily / weekly / monthly / quarterly), bulk-created from CSV",
          "Delegation tasks with due dates, revisions and comments",
          "Approval workflow grouped by doer, and task transfer between employees (including future tasks)",
          "Smart bulk delete that always protects completed tasks, and pending-task export to PDF",
        ],
      },
      {
        icon: "📊",
        title: "MIS & Employee Records",
        items: [
          "Weekly performance score for every employee",
          "\"Commit vs done\" weekly plans and a pending / overdue breakdown",
          "CSV export and automated MIS emails to management",
        ],
      },
      {
        icon: "🔄",
        title: "FMS: Production Workflows",
        items: [
          "Multi-step production and order workflows synced live with Google Sheets",
          "Each step has its own doer and a filterable task list",
          "Delay tracking against planned dates, with a red-highlighted \"Delayed\" view",
        ],
      },
      {
        icon: "🧑‍💼",
        title: "HR Onboarding (20 steps)",
        items: [
          "Candidate entry with resume, portfolio and intro-video upload (up to 500 MB)",
          "Director review (Selected / Rejected) with remarks, then employee details",
          "Steps unlock one after another, with lock / unlock permissions and full history",
        ],
      },
      {
        icon: "💎",
        title: "Gold, Silver & Production Data",
        items: [
          "Gold stock, gold wire stock and silver: IN / OUT entries with purity and karat tracking",
          "Current balance vs total OUT logic, with mobile-friendly entry",
          "Casting / stone entry: Settlement, Stone Setting and Casting tabs pulled live from Google Sheets",
        ],
      },
      {
        icon: "🗂️",
        title: "Admin & Business Tools",
        items: [
          "Leave and holiday management",
          "Maintenance / expense tracker with month and date filters, running balance and PDF report",
          "Lightweight CRM view and user management with role-wise tabs",
          "Four roles: Admin, HOD, PC (Process Coordinator) and Doer / Employee",
        ],
      },
    ],
    automation: [
      "WhatsApp message (Aumpfy API) when a task is assigned, plus daily pending-task reminders and festival greetings",
      "Daily email reminders (Nodemailer + Gmail SMTP) starting 2 days before the due date, with several tasks grouped into one email and duplicates blocked through database tracking",
      "Chrome push notifications with sound for new tasks, approvals and transfers",
      "A scheduled GitHub Actions workflow wakes the app on shared hosting so the 9 AM reminder always fires, and database-level de-duplication stops it from sending twice",
      "Festival themes (Navratri, Dussehra): animated greeting popup and scrolling banner on the dashboard",
    ],
    challenges: [
      {
        problem: "Google Sheets API quota limits made rows disappear for users.",
        solution: "Added caching and safer fetching.",
      },
      {
        problem: "Between 12 AM and 5:30 AM IST, the whole app used the wrong date.",
        solution: "Fixed IST date handling across the app.",
      },
      {
        problem: "The hosting provider stopped the Node process at night, putting morning reminders at risk.",
        solution: "A GitHub Actions wake-up cron plus catch-up logic.",
      },
      {
        problem: "Dashboard counts and their popups showed different numbers.",
        solution: "One shared counting logic for both.",
      },
      {
        problem: "Scores changed depending on who was viewing (Admin vs HOD).",
        solution: "Role-independent scoring, so everyone sees the same score.",
      },
      {
        problem: "Scrolling and pop-ups misbehaved on iPhone.",
        solution: "Mobile-responsive fixes for iOS.",
      },
      {
        problem: "Cold starts caused login errors.",
        solution: "Lazy, resilient database initialisation.",
      },
    ],
    stack: [
      { label: "Back end", items: ["Node.js", "Express.js", "MySQL (mysql2)", "REST APIs"] },
      { label: "Auth & security", items: ["JWT", "bcrypt", "Cookie sessions", "Role-based access control"] },
      { label: "Front end", items: ["Vanilla JavaScript SPA", "HTML5", "CSS3", "Chart.js", "SheetJS", "PDF export"] },
      { label: "Integrations", items: ["Google Sheets API", "Nodemailer (Gmail SMTP)", "WhatsApp API (Aumpfy)", "Web Notifications API"] },
      { label: "DevOps", items: ["Hostinger Node.js hosting", "Vercel config", "GitHub Actions (cron)", "Git"] },
    ],
    results: [
      "Every employee has one place to see and complete their tasks, and managers can see overdue work.",
      "Reminders go out automatically on WhatsApp, email and browser, and never twice.",
      "Management gets weekly performance scores and automated MIS emails.",
      "HR hiring, expenses and gold & silver stock moved from sheets and chats into the same system.",
      "Shipped continuously from live client feedback: 315+ commits since June 2026.",
    ],
    learned: [
      "Reminders only build trust if they arrive on time and exactly once, so scheduling and de-duplication matter as much as the message.",
      "Time zones cause real bugs; dates should always be handled explicitly in IST.",
      "On shared hosting, it pays to design around the platform (wake-up crons, lazy DB start-up) instead of fighting it.",
      "Short feedback loops with the client shape a better product than a long spec.",
    ],
    tags: ["Node.js", "Express", "MySQL", "JWT", "Chart.js", "Google Sheets API", "WhatsApp API", "GitHub Actions"],
  },

  /* ── 4. TREH ── */
  {
    id: "treh",
    title: "TREH Portal",
    client: "The Real Estate Hub (TREH), Surat",
    industry: "Real estate: plot sales and investor payments",
    category: "HR + CRM + Sales Business Portal",
    icon: "🏘️",
    image: "/images/clients/treh.svg",
    color: "#a16207",
    gradient: "linear-gradient(135deg,#0c0a09 0%,#292524 50%,#ca8a04 100%)",
    tagline: "One login for a real-estate firm's HR, attendance, tasks, property CRM and sales.",
    cardDesc:
      "One web portal for a Surat real-estate firm: selfie + GPS attendance, payroll and HR letters, daily tasks and MIS, an investor CRM with payments and EMIs, and a sales pipeline that turns leads into CRM clients.",
    role: "Full-stack developer, delivered with eMarketing Tech",
    timeline: "2026 (next phase planned)",
    access: "Private portal, delivered as one zip for the client's host",
    metrics: [
      { value: "4-in-1", label: "HR · Tasks · CRM · Sales" },
      { value: "150 m", label: "Geo-fenced punch-in" },
      { value: "2", label: "Formula-only workbooks" },
      { value: "1 zip", label: "Self-updating install" },
    ],
    overview:
      "The TREH Portal is one web portal for The Real Estate Hub, a real-estate firm in Surat, delivered through eMarketing Tech. HR and attendance, daily work and tasks, the property CRM (investors, payments and EMIs) and Sales (leads, calls and deals) all work in one login, in any browser on a computer or phone, with the firm's gold-and-black branding and light / dark mode.",
    problem:
      "Every investor, payment and EMI was kept in one large spreadsheet file, and sales leads ran through Google Sheets. The firm wanted one master system for HR, daily work, the property CRM and sales, where each person sees only what they should: staff their own data, HODs their departments, HR and Admin everyone.",
    solution:
      "A Node.js and MySQL portal with per-person access control. Staff punch in with a selfie and GPS, plan and review their day, and work their tasks. HR runs payroll and letters on the company letterhead. The CRM became the master copy of every investor, payment and EMI, and Sales moves each lead through the firm's FMS steps until a closed deal becomes a CRM client.",
    features: [
      {
        icon: "✅",
        title: "Work & Tasks",
        items: [
          "Dashboard with each person's tasks, pending work and alerts on one page",
          "Delegation tasks with due dates and approvals; repeating checklists that skip Sundays, week-offs, holidays and leave",
          "MIS (work done vs planned per person and department), weekly plans reviewed by the HOD, and one calendar for tasks, leave and holidays",
          "Help Desk tickets with Satisfied / Not satisfied feedback and measured reply times; Error Rectification with reasons and reopen",
          "MD Checklist where nothing is deleted, with a permanent read-only link for the Managing Director",
        ],
      },
      {
        icon: "📍",
        title: "Attendance & Presence",
        items: [
          "Punch in / out with a selfie and GPS within 150 m of the office, with several punches a day for lunch and site visits",
          "Attendance tracker and muster in day and month views, with PDF / Excel export for HR",
          "Leave and work-from-home requests with approval, shown on the calendar and in attendance",
          "Live presence status (active, idle after 2 minutes, on break, portal closed, not in) with an online timer and timed breaks",
          "Plan for the day at punch-in, review at punch-out, and an activity report of active, idle and break time",
        ],
      },
      {
        icon: "🧾",
        title: "HR & Payroll",
        items: [
          "Salary structure per person, monthly payroll from attendance, and salary slips",
          "Offer, appointment, confirmation, appraisal, experience and relieving letters as PDFs on the company letterhead",
          "An offer letter sets a new hire's first salary; an approved appraisal can become a salary increment",
          "Employee records, files, assets, warning letters, company policies, birthdays and work anniversaries",
          "Users with Excel bulk upload (empty cells never wipe data), teams with HODs, and page-by-page view / edit access per person",
        ],
      },
      {
        icon: "🏘️",
        title: "Property CRM",
        items: [
          "Master copy of every investor, payment and EMI, imported from the old spreadsheet exactly as written",
          "Property view with clients, sale value, received and pending; a client panel with payments, EMI, original sheet details and a log",
          "New booking from the vacant-plot list, with the price worked out automatically from admin-editable price rules",
          "EMI plans with next date, overdue and due-soon lists, follow-ups, and a log of every payment and change",
          "CRM dashboard and a morning-commitment vs collected report per person, daily, weekly or monthly",
        ],
      },
      {
        icon: "📞",
        title: "Sales Pipeline",
        items: [
          "Today's calls, with one-click call results that schedule the next call",
          "FMS steps from first call through four follow-ups to confirmation, with set gaps and lead buckets",
          "One lead with one caller at a time, and an equal share-out of a person's leads to chosen callers",
          "Excel lead upload with duplicates skipped and listed with the reason",
          "Close a deal with payment proof to create the CRM client; sales MIS by day, week, month or quarter, and weekly performance per caller",
        ],
      },
      {
        icon: "🔗",
        title: "Spreadsheets & Integration",
        items: [
          "Two-way link with the Sales FMS Google Sheet through Apps Script: new leads come in, calls and steps go back",
          "Two formula-only workbooks (no macros): a Sales FMS workbook and a CRM workbook where new rows price themselves",
          "Bell and desktop notifications for tasks, approvals and tickets",
        ],
      },
    ],
    challenges: [
      {
        problem: "Years of investor records had to move into the portal without changing a single entry.",
        solution: "An import that reads the file's tabs (Excel or CSV), runs a dry run first, skips repeated rows, keeps every row as typed, and matches CRM names to staff.",
      },
      {
        problem: "Booking prices depend on many rules: plot size, rate, payment type and document charges.",
        solution: "The portal works out land cost, discounts, document charges and total sale value by itself, from price rules the Admin can edit.",
      },
      {
        problem: "Managers needed to know who is really working, not just who has logged in.",
        solution: "Presence tracking with active, idle, break and closed states plus an activity report. On Chrome or Edge it can also count work outside the portal tab, with the person's permission.",
      },
      {
        problem: "Bulk uploads can quietly erase good data or add duplicates.",
        solution: "Staff uploads where empty cells never wipe existing data, and lead uploads that skip duplicates and list each one with the reason.",
      },
      {
        problem: "The sales team kept working in its Google Sheet.",
        solution: "A two-way Apps Script link: new leads flow into the portal, and calls and steps flow back to the sheet.",
      },
      {
        problem: "Phone numbers, payments and passwords must never leak through code or delivery files.",
        solution: "That data stays out of the code, the zip and test files; passwords are hashed and rights are checked on the server for every request.",
      },
      {
        problem: "Updates on the client's own host had to be safe.",
        solution: "One-zip delivery; the portal applies database changes itself at start-up and never wipes existing data.",
      },
    ],
    quality: [
      "Every change tested on a local copy with the real data before the zip is handed over",
      "Rights checked on the server for every request, with per-person page and feature access",
      "Passwords hashed; phone numbers, payments and passwords never in the code, the zip or test files",
      "Server settings (.env) kept only on the host, and the read-only MD link can be replaced at any time",
    ],
    stack: [
      { label: "Server", items: ["Node.js (22.5+)", "Express"] },
      { label: "Database", items: ["MySQL", "Self-applied migrations at start-up"] },
      { label: "Front end", items: ["Plain HTML / JavaScript", "Code loaded per page", "Light / dark mode"] },
      { label: "Integrations", items: ["Google Sheets", "Google Apps Script (two-way sync)"] },
      { label: "Documents", items: ["PDF letters & exports", "Excel import / export"] },
      { label: "Delivery", items: ["Single zip for the client host", "Server-side access control"] },
    ],
    results: [
      "HR, attendance, daily work, the property CRM and sales now run in one login, on a computer or phone.",
      "The CRM is the master copy of every investor, payment and EMI, imported as written instead of retyped.",
      "Every lead follows the same FMS steps, and a closed deal becomes a CRM client.",
      "HR issues payroll, salary slips and letters on the company letterhead from the portal.",
      "Managers see who is working, idle or on a break, and the MD has a permanent read-only checklist link.",
      "Next phase: a two-way link between the CRM sheet and the portal, with the portal as the master copy.",
    ],
    learned: [
      "Importing data exactly as typed, with a dry run first, earns trust faster than cleaning it up quietly.",
      "When pricing has many rules, an admin-editable rule table beats hard-coded numbers.",
      "Per-person access, checked on the server, fits a growing team better than a fixed role chart.",
      "Browser limits are real: full activity tracking only works on Chrome or Edge, so the scope has to say so plainly.",
    ],
    tags: ["Node.js", "Express", "MySQL", "Google Apps Script", "Google Sheets", "CRM", "HR & Payroll", "Geo-fencing"],
  },

  /* ── 5. Sales Desk (Grover Tex Prints) ── */
  {
    id: "grover",
    title: "Sales Desk",
    client: "Grover Tex Prints Pvt Ltd",
    industry: "Sales & customer ledger",
    category: "Sales Analytics Dashboard",
    icon: "📈",
    image: "/images/clients/grover.svg",
    color: "#ea580c",
    gradient: "linear-gradient(135deg,#7c2d12 0%,#ea580c 55%,#fdba74 100%)",
    tagline: "Live sales dashboards built straight on top of the team's Google Sheets.",
    cardDesc:
      "A web app that turns the sales team's Google Sheets into live dashboards: KPIs, trends, top customers and salesman rankings, with role-based access, login approval and a data-entry module. Google Sheets stays the single source of truth.",
    role: "Full-stack developer: design, development and deployment",
    timeline: "Jun – Nov 2026",
    access: "Private internal app",
    metrics: [
      { value: "72→14 KB", label: "App bundle (gzip)" },
      { value: "~60/min", label: "Google read limit handled" },
      { value: "3", label: "User roles" },
      { value: "0", label: "Extra databases" },
    ],
    overview:
      "Sales Desk is a sales and customer-ledger dashboard for Grover Tex Prints Pvt Ltd. The sales team kept all customer and sales records in Google Sheets, so I built a web app that reads those sheets directly and turns them into live dashboards. Management and salespeople track performance without opening spreadsheets, and Google Sheets stays the single source of truth with no separate database to maintain.",
    problem:
      "All customer and sales records lived in Google Sheets. To see how the team was doing, management and salespeople had to open and read the spreadsheets themselves.",
    solution:
      "A web app that reads the sheets directly and shows live dashboards for sales and performance, with role- and department-based access, an admin-approved login flow, and a data-entry screen that writes straight back to the sheet.",
    features: [
      {
        icon: "📊",
        title: "Sales Dashboard",
        items: [
          "KPI cards: records, salesmen, customers and total quantity",
          "Monthly trend, top 10 customers, salesman share and salesman-wise charts",
          "Filter by sheet and by salesman",
        ],
      },
      {
        icon: "🏆",
        title: "Sales Performance",
        items: [
          "Month, week and salesperson filters",
          "A ranking with the top performer",
          "Month-wise and week-wise trend charts",
        ],
      },
      {
        icon: "🔎",
        title: "Full Data Table",
        items: [
          "Search across every column",
          "Loaded in pages, so large sheets stay fast",
        ],
      },
      {
        icon: "🔐",
        title: "Access & Login Approval",
        items: [
          "Admin, Lite User and User roles, plus department-based access (the Data Entry team sees only the Data Entry module)",
          "Each salesperson's dashboard opens on their own data",
          "A normal user's login waits until an admin approves it from a notification bell",
        ],
      },
      {
        icon: "🗂️",
        title: "Users, Sheets & Data Entry",
        items: [
          "Admins add users (with role and department) and connect new Google Sheets by pasting a link, all saved back into Google Sheets",
          "Data Entry: pick a customer, see only the months still pending, and save the values straight back into the sheet",
          "Dark mode and a fully mobile-responsive layout",
        ],
      },
    ],
    challenges: [
      {
        problem: "Google allows about 60 reads per minute, and the whole app shares that one limit.",
        solution: "A \"quota guard\": rate limiter, automatic retry with backoff, merging of duplicate requests and a stale-while-revalidate cache, so dashboards keep showing data instead of quota errors.",
      },
      {
        problem: "Dashboards had to open quickly, even on large sheets.",
        solution: "Pre-compiled React (no in-browser Babel), gzip compression (main bundle 72 KB → 14 KB), cache warm-up at server start, paginated tables and memoized calculations.",
      },
      {
        problem: "Vercel's serverless file system is read-only, so the app could not save settings to disk.",
        solution: "All settings live in Google Sheets, so the same app runs on Vercel and on Hostinger's Node.js hosting.",
      },
      {
        problem: "Sales data and logins had to stay protected.",
        solution: "JWT sessions in httpOnly cookies, server-side permission checks on protected APIs, credentials only in environment variables, and a deploy script that refuses to package secret files.",
      },
    ],
    stack: [
      { label: "Front end", items: ["React 18", "Chart.js", "Babel (pre-compiled)"] },
      { label: "Back end", items: ["Node.js", "Express"] },
      { label: "Data", items: ["Google Sheets API", "Google Drive API (service account)"] },
      { label: "Auth", items: ["JWT (httpOnly cookies)", "Role & department access"] },
      { label: "Hosting", items: ["Hostinger Node.js", "Vercel (earlier)"] },
    ],
    results: [
      "Management and salespeople track performance on live dashboards instead of opening spreadsheets.",
      "Google Sheets stays the single source of truth, with no separate database to maintain.",
      "Each salesperson's dashboard opens on their own data, and new logins need admin approval.",
      "Dashboards keep showing data within Google's read limit instead of failing with quota errors.",
      "Pending monthly values are entered in the app and saved straight back into the sheet.",
    ],
    learned: [
      "When one API limit is shared by the whole app, a quota guard (rate limit, retry, request merging, cache) belongs in the core design.",
      "Pre-compiling and compressing the front end is one of the cheapest speed wins.",
      "Keeping settings in Google Sheets let the same app run on read-only serverless hosting and on a Node.js host.",
      "Secrets belong in environment variables, and the deploy script should refuse to ship them.",
    ],
    tags: ["React 18", "Node.js", "Express", "Chart.js", "Google Sheets API", "Google Drive API", "JWT", "Hostinger"],
  },
];
