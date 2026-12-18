/*
 * Topic posts behind the navbar and footer links that had no page of their own
 * (industries, solutions, integrations, custom software, switching). next.config.ts redirects
 * the old link paths (/industries/retail, /solutions/inventory, ...) to these posts.
 * Facts come only from what the site already says about Cystence; keep it that way when editing.
 */
import type { BlogPost } from "./posts";

const AUTHOR = "Cystence team";
const DATE = "2026-12-18";

const TRIAL =
  "Finards Lite comes with a **14-day free trial**. Start it, or book a demo and the Cystence team will walk you through it with your own products and branches in mind.";

export const TOPIC_POSTS: BlogPost[] = [
  /* ---------- Industries ---------- */
  {
    slug: "cystence-for-retail",
    title: "Cystence for retail",
    excerpt: "Fast QR invoices at the counter, stock that follows every sale and one set of numbers across your shops.",
    category: "Industries",
    date: DATE,
    author: AUTHOR,
    cover: "invoice",
    body: [
      {
        t: "p",
        text: "Retail runs at the counter. A queue is waiting, the invoice has to be right, and the stock on the shelf has to match what the system says. Finards Lite is built for exactly that moment, and for everything that follows it.",
      },
      { t: "h2", text: "At the counter" },
      {
        t: "ul",
        items: [
          "**QR invoices** are checked before they leave the counter and synced with FBR, PRA and SRB in real time.",
          "**Customer credit, returns and the daily close** are part of the same sales and POS module.",
          "**POS hardware** you already use can be connected.",
        ],
      },
      { t: "h2", text: "Behind the counter" },
      {
        t: "p",
        text: "Every sale deducts stock at the branch that made it and posts to the ledger with the customer, branch, tax and stock details attached. Nobody re-keys sales into a second system at the end of the day.",
      },
      {
        t: "p",
        text: "Stock is tracked per item and per branch and sorted by urgency, so you reorder before shelves run empty. Finards AI flags low stock, overdue payments and unusual swings in margin, and tells the right person.",
      },
      { t: "h2", text: "More than one shop" },
      {
        t: "p",
        text: "Every branch posts to the same books, and transfers update both branches the moment they ship. Owners see sales, stock and cash for one shop or all of them, without waiting for month end.",
      },
      { t: "callout", title: "Try it", text: TRIAL },
    ],
  },
  {
    slug: "cystence-for-distribution",
    title: "Cystence for distribution",
    excerpt: "Stock across warehouses and branches, transfers that update both ends and invoices that are right the first time.",
    category: "Industries",
    date: DATE,
    author: AUTHOR,
    cover: "branches",
    body: [
      {
        t: "p",
        text: "A distributor lives between suppliers and customers. Goods come in, move between locations and go out again, and every movement has a cost, a tax line and a customer attached. The hard part is keeping all of it in one picture.",
      },
      { t: "h2", text: "One set of numbers" },
      {
        t: "p",
        text: "In Finards Lite, every branch and location posts to the same books. A stock transfer updates both ends the moment it ships, so the sending and receiving sides never disagree about what is where.",
      },
      {
        t: "ul",
        items: [
          "**Stock levels per item and per location**, with reorder alerts and stock counts.",
          "**Sales invoices** checked before submission and synced with FBR, PRA and SRB.",
          "**Customer credit** and payments matched to invoices as deposits arrive in the bank feed.",
        ],
      },
      { t: "h2", text: "Knowing where margin goes" },
      {
        t: "p",
        text: "For a distributor, a small change in supplier cost can quietly eat margin. Finards AI watches cost of goods and margin across the business and flags changes early, with the suppliers and dates behind them, so you can act before month end.",
      },
      { t: "h2", text: "When you outgrow it" },
      {
        t: "p",
        text: "Larger operations with warehouses, planning and several companies are what NOVA Enterprise is being built for: sales and distribution, materials management and warehouse management on shared master data. NOVA is under active development; talk to us about where it stands for the modules you need.",
      },
      { t: "callout", title: "Try it", text: TRIAL },
    ],
  },
  {
    slug: "cystence-for-manufacturing",
    title: "Cystence for manufacturing",
    excerpt: "Purchases, stock and sales in one ledger today, and production planning, quality and maintenance in NOVA Enterprise.",
    category: "Industries",
    date: DATE,
    author: AUTHOR,
    cover: "modules",
    body: [
      {
        t: "p",
        text: "A manufacturer buys materials, turns them into products and sells them, often across more than one site. Each step changes stock and cost, and each one has to end up in the books and the tax records.",
      },
      { t: "h2", text: "Running the business on Finards Lite" },
      {
        t: "p",
        text: "Finards Lite covers the finance side of that flow today: purchases and bills, stock per item and per branch, sales with FBR, PRA and SRB digital invoicing, payroll and one ledger that every branch posts to. Finards AI flags low stock, overdue payments and changes in cost of goods as they happen.",
      },
      { t: "h2", text: "The plant itself: NOVA Enterprise" },
      {
        t: "p",
        text: "Planning the plant is the job of NOVA Enterprise, Cystence’s ERP for whole organisations. Its operations modules are designed to share work centres and materials with logistics:",
      },
      {
        t: "ul",
        items: [
          "**Production planning:** material requirements planning, bills of materials, routings and work centres, production orders and capacity planning.",
          "**Quality management:** inspection plans, inspection lots and results, quality notifications.",
          "**Plant maintenance:** equipment, preventive maintenance plans, maintenance orders and cost tracking.",
        ],
      },
      {
        t: "callout",
        title: "Where NOVA stands",
        text: "NOVA is under active development, and we are not announcing dates here. Talk to us and we will tell you where things stand for the modules you need.",
      },
    ],
  },
  {
    slug: "cystence-for-automotive",
    title: "Cystence for automotive businesses",
    excerpt: "Parts stock, workshop and showroom sales, and tax-ready invoices for every branch.",
    category: "Industries",
    date: DATE,
    author: AUTHOR,
    cover: "branches",
    body: [
      {
        t: "p",
        text: "Automotive businesses, from parts dealers to workshops and showrooms, carry a lot of stock with a lot of line items, and sell it across counters and branches. Every sale needs a correct invoice, and every part sold needs to come off the shelf.",
      },
      { t: "h2", text: "Parts and stock" },
      {
        t: "p",
        text: "Finards Lite tracks stock per item and per branch, with reorder alerts, transfers between branches and stock counts. When a part is sold, stock is deducted at that branch and the sale posts to the ledger with its tax and customer details attached.",
      },
      { t: "h2", text: "Invoices that pass" },
      {
        t: "p",
        text: "Each invoice is checked before it leaves the counter, signed with a QR code and synced with FBR in real time, with PRA and SRB supported for services. Customer credit and payments are matched to invoices as deposits arrive.",
      },
      { t: "h2", text: "Across branches" },
      {
        t: "p",
        text: "Every branch posts to the same books, so totals add up. Owners can ask Finards AI about sales, stock or cash for one branch or all of them, in plain English or Urdu.",
      },
      { t: "callout", title: "Try it", text: TRIAL },
    ],
  },
  {
    slug: "cystence-for-smes",
    title: "Cystence for small and growing businesses",
    excerpt: "Books, invoicing, stock and payroll in one app, without hiring a team to keep them straight.",
    category: "Industries",
    date: DATE,
    author: AUTHOR,
    cover: "modules",
    body: [
      {
        t: "p",
        text: "In a small business, the owner is often the accountant, the stock keeper and the person chasing payments. Finards Lite is made for that stage: one app that records sales, stock, bills and payroll as they happen and keeps the books and tax filings in order.",
      },
      { t: "h2", text: "What you get in one place" },
      {
        t: "ul",
        items: [
          "**Finance:** ledger, accounts and reports, with bank reconciliation and month-end close.",
          "**Sales and POS:** QR invoices at the counter, customer credit, returns and daily close.",
          "**Inventory:** stock per item and per branch, reorder alerts and stock counts.",
          "**HR and payroll:** salaries, attendance, leave and staff records.",
          "**Finards AI:** sales and stock insights, and reminders for what needs attention.",
        ],
      },
      { t: "h2", text: "Compliance without the paperwork" },
      {
        t: "p",
        text: "FBR, PRA and SRB digital invoicing is built in from day one. Every invoice is checked before it is submitted, so a wrong figure never reaches the tax authority.",
      },
      { t: "h2", text: "Room to grow" },
      {
        t: "p",
        text: "When you open a second branch, it posts to the same books. Our team in Hyderabad handles setup, moving your data from spreadsheets or an old system, and training.",
      },
      { t: "callout", title: "Try it", text: TRIAL },
    ],
  },

  /* ---------- Solutions ---------- */
  {
    slug: "digital-invoicing-with-finards-lite",
    title: "Invoicing with Finards Lite",
    excerpt: "Every invoice checked, signed with a QR code and synced with FBR, PRA and SRB before it leaves the counter.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "invoice",
    body: [
      {
        t: "p",
        text: "Invoicing is where sales, stock and tax meet. In Finards Lite it is not a separate step at the end of the day: it is how a sale is recorded.",
      },
      { t: "h2", text: "How an invoice is handled" },
      {
        t: "ol",
        items: [
          "**Check.** Before it leaves the counter, the invoice is checked: for example, that the buyer’s NTN is valid, sales tax has been applied and quantities match stock.",
          "**Sign.** It is signed with a QR code the buyer can use to confirm it was reported.",
          "**Sync.** It is synced with FBR IRIS in real time, with PRA and SRB supported for services.",
          "**Post.** Stock is deducted and the ledger is posted, with customer, branch and tax details attached.",
        ],
      },
      { t: "h2", text: "After the sale" },
      {
        t: "p",
        text: "When the payment shows up in the bank feed, the deposit is matched and the invoice closes. Overdue invoices are flagged by Finards AI, which nudges the right person and follows up.",
      },
      {
        t: "p",
        text: "For the background on what digital invoicing asks of a business in Pakistan, read our guide: FBR digital invoicing, explained.",
      },
      { t: "callout", title: "Try it", text: TRIAL },
    ],
  },
  {
    slug: "retail-pos-with-finards-lite",
    title: "Retail POS with Finards Lite",
    excerpt: "A point of sale that is also your ledger, your stock list and your tax record.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "invoice",
    body: [
      {
        t: "p",
        text: "Most point-of-sale systems record the sale and leave the rest for later. Finards Lite’s sales and POS module records the sale once and lets everything else follow from it.",
      },
      { t: "h2", text: "What the counter gets" },
      {
        t: "ul",
        items: [
          "**Fast QR invoices**, checked and synced with FBR, PRA and SRB in real time.",
          "**Customer credit and returns** handled at the counter.",
          "**A quick daily close** that matches what the books already say.",
          "**POS hardware** you already use, connected.",
        ],
      },
      { t: "h2", text: "What the rest of the business gets" },
      {
        t: "p",
        text: "Each sale deducts stock at that branch and posts to the ledger. Owners see a daily sales summary and live profit and loss; inventory gets reorder alerts before a shelf runs empty. Roles and permissions decide who at the counter can see and change what.",
      },
      { t: "callout", title: "Try it", text: TRIAL },
    ],
  },
  {
    slug: "inventory-with-finards-lite",
    title: "Inventory with Finards Lite",
    excerpt: "Stock per item and per branch, reorder alerts, transfers and counts, all tied to the same books.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "branches",
    body: [
      {
        t: "p",
        text: "Stock is money sitting on a shelf. Too little and you lose sales; too much and cash is tied up. Finards Lite keeps stock in step with sales and purchases so you can see where it is and what it is worth.",
      },
      { t: "h2", text: "What it tracks" },
      {
        t: "ul",
        items: [
          "**Stock levels per item and per branch**, updated as sales and purchases happen.",
          "**Reorder alerts**, sorted by urgency, so you reorder before shelves run empty.",
          "**Transfers between branches** that update both branches the moment they ship.",
          "**Stock counts** to check the system against the shelf.",
        ],
      },
      { t: "h2", text: "Connected to the books" },
      {
        t: "p",
        text: "Every stock movement posts to the same ledger as sales and bills, so the value of stock in your reports is the value of stock in your branches. Finards AI flags low stock and unusual changes, and you can ask it about stock for one branch or all of them.",
      },
      { t: "callout", title: "Try it", text: TRIAL },
    ],
  },
  {
    slug: "purchasing-with-cystence",
    title: "Purchasing with Cystence",
    excerpt: "From bills and approvals in Finards Lite to requisition-to-payment in NOVA Enterprise.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "modules",
    body: [
      {
        t: "p",
        text: "What you buy decides what you can sell and what it costs you. Purchasing works best when it is part of the same system as stock and finance, not a separate spreadsheet.",
      },
      { t: "h2", text: "In Finards Lite" },
      {
        t: "p",
        text: "Bills post to the ledger as they happen, and stock received updates the branch that received it. Purchase approvals wait for a person, with the numbers and history beside them: for example, whether this quarter’s purchase budget still covers an order at last month’s rate. Finards AI flags supplier cost changes that move your margin.",
      },
      { t: "h2", text: "In NOVA Enterprise" },
      {
        t: "p",
        text: "For larger organisations, NOVA is designed to run purchasing from first document to final posting: a purchase requisition becomes an order, the goods receipt updates stock, invoice verification matches all three, and payment clears the vendor, each step posted to the ledger as it happens. Vendor evaluation, contracts and scheduling agreements are part of its materials management module.",
      },
      {
        t: "callout",
        title: "Where NOVA stands",
        text: "NOVA is under active development, and we are not announcing dates here. Talk to us about the modules you need.",
      },
    ],
  },
  {
    slug: "hr-and-payroll-with-cystence",
    title: "HR and payroll with Cystence",
    excerpt: "Salaries, attendance, leave and staff records in Finards Lite, and full human capital management in NOVA.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "audit",
    body: [
      {
        t: "p",
        text: "Payroll is one of the biggest costs a business has, and one of the easiest to get wrong when it lives in a separate spreadsheet. Cystence keeps people and pay in the same system as the books.",
      },
      { t: "h2", text: "In Finards Lite" },
      {
        t: "ul",
        items: [
          "**Salaries** posted to the same ledger as sales and bills.",
          "**Attendance and leave** recorded per person.",
          "**Staff records** in one place, with roles and permissions deciding who can see them.",
        ],
      },
      { t: "h2", text: "In NOVA Enterprise" },
      {
        t: "p",
        text: "NOVA’s human capital module is designed for whole organisations: organisational management, personnel administration, payroll, time management, recruitment and performance management, with every hour worked tied back to cost.",
      },
      {
        t: "callout",
        title: "Where NOVA stands",
        text: "NOVA is under active development, and we are not announcing dates here. Talk to us about the modules you need.",
      },
    ],
  },

  /* ---------- Integrations, services, switching ---------- */
  {
    slug: "integrations",
    title: "Cystence integrations",
    excerpt: "Bank feeds, spreadsheets, POS hardware, tax authorities and the tools your teams already use.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "modules",
    body: [
      {
        t: "p",
        text: "A business rarely starts from nothing, and software that ignores what is already there creates double work. Cystence products are built to connect.",
      },
      { t: "h2", text: "Finards Lite" },
      {
        t: "ul",
        items: [
          "**Tax authorities:** FBR IRIS, with PRA and SRB supported for services.",
          "**Bank feeds:** deposits are matched to invoices as they arrive.",
          "**Spreadsheets:** bring in data from Excel or Google Sheets.",
          "**POS hardware** at the counter.",
          "**AI assistants:** official Cystence connectors for Claude and ChatGPT.",
        ],
      },
      { t: "h2", text: "NOVA Enterprise" },
      {
        t: "p",
        text: "NOVA is designed with APIs and integrations for banks, tax authorities, e-commerce, point of sale and existing tools such as Google Docs and Sheets, Gmail, Outlook, Slack and Microsoft Teams, with multi-currency and multi-company support throughout.",
      },
      { t: "h2", text: "Something else?" },
      {
        t: "p",
        text: "If you need a connection we don’t have yet, Cystence also builds custom integrations around the way your business works. Get in touch through our Contact page.",
      },
    ],
  },
  {
    slug: "custom-software-from-cystence",
    title: "Custom software from Cystence",
    excerpt: "When a product doesn’t fit, we build software and integrations around the way your business works.",
    category: "Engineering",
    date: DATE,
    author: AUTHOR,
    cover: "nova",
    body: [
      {
        t: "p",
        text: "Our products cover what most businesses need. Some needs are more specific: a process no off-the-shelf product handles, a connection to a system nobody else uses, or a device that has to talk to your software. For those, Cystence builds custom software.",
      },
      { t: "h2", text: "What we work on" },
      {
        t: "p",
        text: "The same team that builds Finards Lite and NOVA works on ERP, tax compliance, AI and IoT devices from our office in Hyderabad. Our IoT work already takes Cystence software onto physical hardware: we are building a digital lock for PSO under the Asaan Safar scheme.",
      },
      { t: "h2", text: "How we work" },
      {
        t: "ul",
        items: [
          "**Start from the real process.** We care how every part behaves in the real world, from an invoice line to a lock on a fuel station.",
          "**Keep data yours.** The business data you enter belongs to you.",
          "**Build it secure.** Role-based access, encryption in transit and at rest, and audit logs are the default, not extras.",
        ],
      },
      {
        t: "callout",
        title: "Talk to us",
        text: "Tell us what you need through our Contact page, and we will tell you honestly whether a product, an integration or custom software is the right fit.",
      },
    ],
  },
  {
    slug: "switching-to-cystence",
    title: "Switching to Cystence",
    excerpt: "How we move you from spreadsheets or an old system to Finards Lite without downtime.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "modules",
    body: [
      {
        t: "p",
        text: "Changing the system your business runs on is a big decision, and the worry is usually the move itself: losing data, retraining staff, a week where nothing works. We plan the switch so that doesn’t happen.",
      },
      { t: "h2", text: "What the switch looks like" },
      {
        t: "ol",
        items: [
          "**Setup.** Our team in Hyderabad sets up Finards Lite for your branches, products, taxes and roles.",
          "**Data migration.** We move your data from spreadsheets or your old system.",
          "**Training.** Each role learns its own view: the counter, inventory, finance and owners.",
          "**Go live.** You switch over without downtime.",
        ],
      },
      { t: "h2", text: "Try it before you decide" },
      {
        t: "p",
        text: "Finards Lite comes with a 14-day free trial, so you can see it working on your own products and branches first. If you would rather see it with someone, book a demo and we will walk through it with your setup in mind.",
      },
    ],
  },
];
