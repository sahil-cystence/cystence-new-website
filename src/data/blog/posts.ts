/*
 * Blog articles for /[lang]/blog. The English text is here; translations are in i18n/<lang>.json, in the same block
 * order, and localize.ts merges them. Editing an article here means editing all three translations. Interface text is in the dictionaries (blogPage).
 * Facts come only from what the site already says about Cystence; keep it that way when editing.
 * Inline **bold** is supported in paragraphs, list items and callouts.
 */

import type { Dictionary } from "@/utils/getDictionary";
import { TOPIC_POSTS } from "./topics";

export type BlogCategory = "Product" | "Compliance" | "Enterprise" | "Engineering" | "Industries";

export type CoverKind = "invoice" | "modules" | "branches" | "nova" | "lock" | "audit";

export type BlogBlock =
  | { t: "p"; text: string }
  | { t: "h2"; text: string; id?: string } // id: set on translated posts so links to a section work in every language
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "quote"; text: string }
  | { t: "callout"; title: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string; // ISO yyyy-mm-dd
  author: string;
  cover: CoverKind;
  body: BlogBlock[];
};

/* Blog interface text (titles, buttons, categories) lives in the dictionaries under "blogPage". */
export type BlogUI = Dictionary["blogPage"];

/* Fallback for the blog index metadata when a dictionary has no metadata.blog entry. */
export const BLOG_META = {
  title: "Blog · Cystence",
  description:
    "Notes from the Cystence team on Finards Lite, FBR digital invoicing, multi-branch operations, NOVA enterprise ERP and Cystence IoT.",
};

const AUTHOR = "Cystence team";
const DATE = "2026-12-14";

const CORE_POSTS: BlogPost[] = [
  {
    slug: "fbr-digital-invoicing-explained",
    title: "FBR digital invoicing, explained",
    excerpt:
      "What digital invoicing asks of a business in Pakistan, in plain terms, and how Finards Lite handles each invoice from the counter to FBR IRIS.",
    category: "Compliance",
    date: DATE,
    author: AUTHOR,
    cover: "invoice",
    body: [
      {
        t: "p",
        text: "If you sell in Pakistan, you have probably heard that invoices now need to “talk to FBR”. The phrase covers a simple idea with a lot of detail behind it. This guide walks through the idea in plain terms, then shows how Finards Lite handles it at the counter. It is a general overview, not tax advice: the rules are set by the authorities, they change over time, and the specifics for your business are worth confirming with your tax adviser.",
      },
      { t: "h2", text: "What digital invoicing means" },
      {
        t: "p",
        text: "Traditionally an invoice was a document between a seller and a buyer. The tax authority saw a summary later, in a return. Digital invoicing changes the timing. Each invoice is reported electronically to the Federal Board of Revenue (FBR) as it is issued, and the buyer’s copy carries proof that it was reported.",
      },
      {
        t: "p",
        text: "In practice that proof is usually a QR code and a reference printed on the invoice. Anyone holding the invoice can see that it exists in FBR’s records, not only in the seller’s books.",
      },
      { t: "h2", text: "Who is involved" },
      {
        t: "ul",
        items: [
          "**FBR**, which administers federal sales tax and runs IRIS, its online system for taxpayers.",
          "**Provincial revenue authorities**, such as the Punjab Revenue Authority (PRA) and the Sindh Revenue Board (SRB), which administer sales tax on services in their provinces.",
          "**The seller**, who issues the invoice and is responsible for what it says.",
          "**The buyer**, who receives a copy that can be checked.",
        ],
      },
      {
        t: "p",
        text: "Which businesses must report invoices, through which channel and from what date is decided by these authorities and announced in their own notifications. Coverage can widen over time, so a business that was outside the scope one year may be inside it the next. Check the current position for your sector rather than relying on what applied to someone else.",
      },
      {
        t: "callout",
        title: "Not tax advice",
        text: "This article explains the general idea of digital invoicing. It does not say whether a specific rule applies to your business. For that, read the latest notifications from FBR, PRA or SRB, or ask your tax adviser.",
      },
      { t: "h2", text: "What changes at the counter" },
      {
        t: "p",
        text: "The biggest practical change is that mistakes become visible sooner. When invoices are reported one by one, a wrong tax rate, a missing buyer registration number or a quantity that doesn’t match stock is no longer something to tidy up at month end. It is on record the moment the invoice goes out.",
      },
      {
        t: "p",
        text: "That puts the weight on the point of sale. The person at the counter needs software that gets the details right the first time, without having to become a tax specialist.",
      },
      { t: "h2", text: "How Finards Lite handles it" },
      {
        t: "p",
        text: "Finards Lite is Cystence’s AI-powered ERP and digital invoicing app. Digital invoicing is built into how a sale is recorded, not added as a separate step at the end of the day.",
      },
      {
        t: "ol",
        items: [
          "**Check.** Each invoice is checked before it leaves the counter: for example, that the buyer’s NTN is valid, that sales tax has been applied and that quantities match stock.",
          "**Sign.** The invoice is signed with a QR code.",
          "**Sync.** It is synced with FBR IRIS in real time, and the IRIS reference comes back to the invoice.",
          "**Post.** Stock is deducted and the ledger is posted from the same sale, so the books and the tax record tell the same story.",
        ],
      },
      {
        t: "p",
        text: "PRA and SRB invoicing work the same way, so a business that deals with federal and provincial sales tax uses one flow rather than three.",
      },
      { t: "quote", text: "An invoice should be right before it is printed, not corrected after it is filed." },
      { t: "h2", text: "Keeping records ready" },
      {
        t: "p",
        text: "Reporting each invoice is half the job. The other half is being able to show your records when someone asks. In Finards Lite, FBR, PRA and SRB records are kept ready alongside the ledger, and audit logs show who changed what, and when. If a return needs preparing or a question comes back from an authority, the trail from sale to invoice to ledger entry is already there.",
      },
      { t: "h2", text: "Questions to ask any invoicing system" },
      { t: "p", text: "Whether or not you use Finards Lite, these questions help when you compare options:" },
      {
        t: "ul",
        items: [
          "Does it check an invoice before it is issued, or only report it afterwards?",
          "Does the IRIS reference come back and stay attached to the invoice?",
          "Are federal and provincial invoices handled in one place?",
          "Do stock and ledger update from the same sale, or does someone re-enter it?",
          "Can you see who changed an invoice, and when?",
        ],
      },
      { t: "h2", text: "Where to start" },
      {
        t: "p",
        text: "If you want to see digital invoicing working on your own products and branches, you can try Finards Lite free for 14 days, or book a demo and the Cystence team will walk through it with you.",
      },
    ],
  },
  {
    slug: "inside-finards-lite",
    title: "Inside Finards Lite",
    excerpt:
      "A tour of Cystence’s live product: how a sale moves from the counter into stock, the ledger and FBR, and what Finards AI does along the way.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "modules",
    body: [
      {
        t: "p",
        text: "Finards Lite is the product Cystence runs today. It is an AI-powered ERP with FBR, PRA and SRB digital invoicing and point of sale built in, made for growing businesses in Pakistan. This post is a tour of what that means day to day.",
      },
      { t: "h2", text: "The problem it is built for" },
      {
        t: "p",
        text: "Sales, stock, bills and payroll come at a growing business from every branch. Keeping them straight becomes a job of its own: one person reconciles the bank, another counts stock, someone else chases payments, and the owner waits until month end to see whether it all adds up.",
      },
      {
        t: "p",
        text: "Finards Lite records it all as it happens and keeps the books and tax filings in order, so the numbers are ready when you need them rather than weeks later.",
      },
      { t: "h2", text: "One sale, followed through" },
      { t: "p", text: "The easiest way to understand Finards Lite is to follow a single sale." },
      {
        t: "ol",
        items: [
          "A customer buys at the POS counter. The invoice is checked before it leaves the counter, signed with a QR code and synced with FBR IRIS in real time.",
          "Stock for the items sold is deducted at that branch.",
          "The ledger is posted, with the customer, branch, tax and stock details attached to the entry.",
          "When the payment shows up in the bank feed, the deposit is matched and the invoice closes.",
        ],
      },
      { t: "p", text: "Nobody re-keys the sale into a second system. Each step works from the same record." },
      { t: "h2", text: "The modules" },
      { t: "p", text: "Around that flow sit the modules a growing business uses every week:" },
      {
        t: "ul",
        items: [
          "**Finance:** ledger, accounts and reports, with bank reconciliation and month-end close.",
          "**Sales and POS:** QR invoices at the counter, customer credit, returns and daily close.",
          "**Inventory:** stock levels per item and per branch, reorder alerts, transfers between branches and stock counts.",
          "**HR and payroll:** salaries, attendance, leave and staff records.",
          "**BI dashboards:** sales and stock insights across the business.",
        ],
      },
      {
        t: "callout",
        title: "Try it on your own numbers",
        text: "Finards Lite comes with a **14-day free trial**, so you can see it working on your products and branches before you decide.",
      },
      { t: "h2", text: "Where Finards AI comes in" },
      {
        t: "p",
        text: "Finards AI is the part of the product that watches the numbers so people don’t have to. It flags anomalies early and keeps track of overdue invoices, low stock and month-end tasks. When something needs attention, it nudges the right person and follows up.",
      },
      {
        t: "p",
        text: "The important word is “flags”. Finards AI prepares the work and explains why; the decision stays with you. Approvals wait for a person, with the numbers and history beside them, so a decision takes seconds instead of a hunt through files.",
      },
      { t: "quote", text: "Finards does the work the way you would. You approve, and it finishes the job across your branches." },
      { t: "h2", text: "Built for different roles" },
      {
        t: "p",
        text: "Different people need different slices of the same data. An owner wants a daily sales summary, live profit and loss, the cash position and the approvals waiting for them. Finance wants journals posted as sales and bills happen, and tax records kept ready. The counter wants fast QR invoices and a quick daily close. Inventory wants reorder alerts before a shelf runs empty.",
      },
      { t: "p", text: "Finards Lite gives each role its own view, and roles and permissions decide who can see and change what." },
      { t: "h2", text: "Connected to what you already use" },
      {
        t: "p",
        text: "A business rarely starts from nothing. Finards Lite connects bank feeds, spreadsheets, POS hardware and the tools your teams already use. The more it can see, the more it can finish.",
      },
      { t: "h2", text: "Private and secure" },
      {
        t: "p",
        text: "Books are sensitive. Finards Lite uses role-based access and SSO so each person sees only what their job needs, encrypts data with TLS/SSL in transit and AES-256 at rest, keeps audit logs of every change and backs up automatically to the cloud.",
      },
      { t: "h2", text: "Getting started" },
      {
        t: "p",
        text: "Start the 14-day free trial, or book a demo and the Cystence team will walk you through Finards Lite with your own setup in mind.",
      },
    ],
  },
  {
    slug: "running-every-branch-from-one-place",
    title: "Running every branch from one place",
    excerpt:
      "When a business opens its second, third or sixth branch, the hard part is keeping one set of numbers. Here is how Finards Lite approaches multi-branch work.",
    category: "Product",
    date: DATE,
    author: AUTHOR,
    cover: "branches",
    body: [
      {
        t: "p",
        text: "Opening a new branch is a good problem to have. It also changes how the business is run. With one shop, the owner can see the stock and count the cash. With several, the picture arrives in pieces: a phone call from one manager, a spreadsheet from another, a day-close slip from a third.",
      },
      { t: "p", text: "This post looks at what goes wrong as branches multiply, and how Finards Lite keeps them on one set of books, so the business can grow without the back office growing at the same pace." },
      { t: "h2", text: "Where multi-branch businesses struggle" },
      {
        t: "ul",
        items: [
          "**Numbers that don’t agree.** Each branch keeps its own records, and the totals only meet at month end, if they meet at all.",
          "**Stock in the wrong place.** One branch runs out of an item that another has sitting on the shelf.",
          "**Transfers that disappear.** Goods leave one branch and arrive at another, but the records don’t move with them.",
          "**Slow answers.** A simple question, like today’s sales across the business, needs several people to answer it.",
        ],
      },
      { t: "h2", text: "One ledger, many branches" },
      {
        t: "p",
        text: "In Finards Lite every branch posts to the same books. A sale in one city and a supplier bill in another land in one ledger, each tagged with its branch. Because the totals come from the same records, they always add up, and a consolidated profit and loss is a report rather than a project.",
      },
      { t: "quote", text: "The numbers you act on should be the numbers your managers see." },
      { t: "h2", text: "A live view of sales, stock and cash" },
      {
        t: "p",
        text: "Sales, stock and cash from every branch roll into one live view. An owner can look at the whole business, or at a single branch, without waiting for anyone to send a file. Branch managers see their own numbers, and head office sees all of them.",
      },
      { t: "h2", text: "Stock that moves with the goods" },
      {
        t: "p",
        text: "Stock is tracked per item and per branch in real time. When one branch transfers stock to another, the transfer updates both branches the moment it ships, so the system and the shelves stay in step. Reorder alerts are raised per branch before a shelf runs empty, and low stock is sorted by urgency so the most pressing items come first.",
      },
      {
        t: "callout",
        title: "Ask about any branch",
        text: "Because every branch shares one ledger, you can ask about sales, stock or cash for one branch or all of them, and get the same answer the reports would give.",
      },
      { t: "h2", text: "Catching mismatches early" },
      {
        t: "p",
        text: "Even with one ledger, things go wrong: a count is entered twice, or a delivery is received at the wrong branch. Finards flags differences before they reach your reports, and Finards AI points out anomalies so someone can look while the details are still fresh.",
      },
      { t: "h2", text: "Who sees what" },
      {
        t: "p",
        text: "More branches means more people in the system. Roles and permissions keep that manageable. A cashier works at their own counter, a branch manager sees their branch, and finance and owners see across the company. Audit logs record who changed what, and when, so a question about an entry can be answered from the record rather than from memory.",
      },
      { t: "h2", text: "A checklist for going multi-branch" },
      { t: "p", text: "If you are about to open another branch, these are worth settling first:" },
      {
        t: "ol",
        items: [
          "Decide which numbers each branch is responsible for, and who signs off its daily close.",
          "Agree how stock transfers are requested, approved and received.",
          "Set roles so each person sees what their job needs and no more.",
          "Pick the few figures you want to see across all branches every morning.",
          "Make sure every branch issues invoices the same way, including FBR, PRA or SRB reporting where it applies.",
        ],
      },
      { t: "h2", text: "Try it across your branches" },
      {
        t: "p",
        text: "Finards Lite is built for exactly this. You can try it free for 14 days, or book a demo to see how it would map onto your branches, your stock and your daily close.",
      },
    ],
  },
  {
    slug: "meet-nova-an-erp-for-the-whole-enterprise",
    title: "Meet NOVA: an ERP for the whole enterprise",
    excerpt:
      "NOVA is Cystence’s complete enterprise ERP, being built to bring finance, operations, production and people onto one platform. Here is what it is designed to cover.",
    category: "Enterprise",
    date: DATE,
    author: AUTHOR,
    cover: "nova",
    body: [
      {
        t: "p",
        text: "Finards Lite was built for growing businesses that need their books, stock and invoicing in order. Larger organisations need more: more departments, more processes and more people depending on the same data. NOVA is the Cystence ERP for them.",
      },
      {
        t: "p",
        text: "NOVA is being built to cover the full feature set that large organisations expect from a complete enterprise ERP suite. This post explains what that scope looks like, and why we are building it as one platform.",
      },
      { t: "h2", text: "Why one platform matters" },
      {
        t: "p",
        text: "In many large organisations each department runs its own system. Finance closes the books in one place, the warehouse counts stock in another, HR runs payroll in a third. Every hand-off between them is a file, an import or a person re-typing numbers, and each one is a chance for the figures to drift apart.",
      },
      {
        t: "p",
        text: "NOVA is designed so those departments work from the same data. A purchase order, the goods received against it, the supplier invoice and the payment become steps in one process, not four records in four systems.",
      },
      { t: "quote", text: "An enterprise ERP is only as useful as the agreement between its modules." },
      { t: "h2", text: "What NOVA is being built to cover" },
      { t: "p", text: "The scope is broad by design. NOVA’s modules are planned to span:" },
      {
        t: "ul",
        items: [
          "**Finance:** the ledger, payables, receivables and financial reporting.",
          "**Controlling:** budgets, cost tracking and the internal view of where money is made and spent.",
          "**Sales and distribution:** orders, deliveries and billing.",
          "**Procurement and inventory:** purchasing, suppliers, goods received and stock.",
          "**Warehouse management:** where goods are stored and how they move inside a warehouse.",
          "**Production planning:** what to make, when, and with which materials.",
          "**Quality management:** inspections and quality records tied to the goods they concern.",
          "**Plant maintenance:** equipment and the work needed to keep it running.",
          "**Projects:** planning, costs and progress for project work.",
          "**Human capital management:** HRM, from staff records to payroll.",
        ],
      },
      {
        t: "callout",
        title: "Where NOVA stands",
        text: "NOVA is under active development, and we are not announcing dates here. If your organisation is weighing an enterprise ERP, talk to us and we will tell you where things stand for the modules you need.",
      },
      { t: "h2", text: "People are part of the system" },
      {
        t: "p",
        text: "HRM is often treated as separate from the “real” ERP. In NOVA it is part of the same platform. Staff records, attendance and payroll sit next to the budgets, projects and production work that people spend their days on, so labour costs show up where decisions are made.",
      },
      { t: "h2", text: "Built on what we learned from Finards Lite" },
      {
        t: "p",
        text: "NOVA shares a philosophy with Finards Lite. Every transaction should carry its context. Every change should be on record. Each person should see what their job needs. And the software should do the routine work, flag what looks wrong and leave decisions with people.",
      },
      {
        t: "p",
        text: "Finards Lite already does this for growing businesses: one ledger across branches, invoices checked before they leave the counter, audit logs and role-based access. NOVA applies the same thinking to the processes of a large organisation.",
      },
      { t: "h2", text: "Finards Lite or NOVA?" },
      { t: "p", text: "The short answer is size and scope." },
      {
        t: "ul",
        items: [
          "**Finards Lite** is for growing businesses that want ERP, digital invoicing and POS working together today, with a 14-day free trial.",
          "**NOVA** is for organisations that need the full set of enterprise modules, from finance and controlling to production, maintenance and payroll, on one platform.",
        ],
      },
      {
        t: "p",
        text: "Many businesses start with Finards Lite. The point at which NOVA makes sense is less about headcount than about how many departments need to work from the same numbers, and how much it costs when they don’t. If your finance, operations and HR teams spend their month reconciling each other’s spreadsheets, that is a sign.",
      },
      { t: "h2", text: "Talk to us" },
      {
        t: "p",
        text: "If NOVA sounds like the shape of what your organisation needs, book a conversation with the Cystence team. We will listen to how you run today and tell you plainly where NOVA can help.",
      },
    ],
  },
  {
    slug: "from-screens-to-devices-cystence-iot",
    title: "From screens to devices: Cystence IoT",
    excerpt:
      "Cystence has always built software for screens. With Cystence IoT we are taking it onto physical devices, starting with a digital lock for PSO under the Asaan Safar scheme.",
    category: "Engineering",
    date: DATE,
    author: AUTHOR,
    cover: "lock",
    body: [
      {
        t: "p",
        text: "For most of its life, Cystence software has lived on screens: the counter where an invoice is printed, the laptop where the books are closed, the phone where an owner checks today’s sales. Cystence IoT is where that changes. We are now building software that runs on, and talks to, physical devices.",
      },
      { t: "h2", text: "What we are building" },
      {
        t: "p",
        text: "The first Cystence IoT project is a digital lock for PSO under the Asaan Safar scheme. It is in development, and this post is not the place for details we can’t share yet. What we can share is how we think about moving from screens to devices, and why it fits with everything else we build.",
      },
      {
        t: "callout",
        title: "In development",
        text: "The digital lock for PSO is being built now. We will share more about it when there is more to share.",
      },
      { t: "h2", text: "Why devices are different" },
      {
        t: "p",
        text: "Software on a screen lives in a forgiving environment. If a page fails to load, the user refreshes it. If a report is wrong, it can be run again. Devices don’t get that luxury:",
      },
      {
        t: "ul",
        items: [
          "**They live in the real world.** Heat, dust and power cuts are normal conditions, not edge cases.",
          "**Connectivity comes and goes.** A device has to behave sensibly when the network is slow or missing, and catch up when it returns.",
          "**Actions are physical.** When a lock opens or stays shut, there is no undo button.",
          "**They are hard to reach.** Fixing a device can mean someone travelling to it, so updates and diagnostics need to work remotely.",
        ],
      },
      { t: "h2", text: "The principles we carry over" },
      { t: "p", text: "The habits that shape Finards Lite apply even more strongly once software touches the physical world." },
      { t: "h3", text: "Every action on record" },
      {
        t: "p",
        text: "In Finards Lite, audit logs show who changed what, and when. A device that controls access needs the same idea: a dependable record of events, kept even when the device is offline and delivered once it reconnects.",
      },
      { t: "h3", text: "The right people, and only them" },
      {
        t: "p",
        text: "Roles and permissions decide who can do what in Finards Lite. On a physical device the same question carries more weight, because the action happens in the real world rather than on a screen.",
      },
      { t: "h3", text: "Check before acting" },
      {
        t: "p",
        text: "Finards Lite checks each invoice before it leaves the counter. Devices should validate a request before they act on it, and fail safely when something doesn’t add up.",
      },
      { t: "quote", text: "When software can open a lock, “check before acting” stops being good practice and becomes the whole job." },
      { t: "h2", text: "How we approach hardware-facing software" },
      { t: "p", text: "A few rules of thumb guide the work:" },
      {
        t: "ol",
        items: [
          "**Start from the failure cases.** Decide what should happen when power, network or a component fails before designing the happy path.",
          "**Keep the device simple.** The device does what must happen locally; everything else lives in software that can be updated.",
          "**Treat logs as a feature.** Without good logs, a remote device is a black box.",
          "**Respect the person using it.** Whoever stands in front of the device should understand what it is doing and why.",
        ],
      },
      { t: "h2", text: "Where devices meet the rest of Cystence" },
      {
        t: "p",
        text: "Devices are most useful when they connect to the systems a business already runs. Cystence builds ERP, digital invoicing and POS today; IoT extends that to the physical points where work happens. IoT integration for access control and AI CCTV is also on our list of what comes next.",
      },
      {
        t: "p",
        text: "The same team that builds Finards Lite builds Cystence IoT, so the lessons travel both ways. Working with devices makes us more careful about offline behaviour and clear records, and those habits find their way back into the software our customers use every day.",
      },
      { t: "h2", text: "More to come" },
      {
        t: "p",
        text: "Cystence IoT sits alongside Finards Lite, NOVA and our hotel management software, which is also in development. If you are working on a project where software needs to meet physical devices, we would like to hear about it.",
      },
    ],
  },
  {
    slug: "why-audit-trails-and-roles-matter",
    title: "Why audit trails and roles matter",
    excerpt:
      "Two features that rarely make a demo exciting, and that matter most when something goes wrong. How audit logs and role-based access protect your books.",
    category: "Compliance",
    date: DATE,
    author: AUTHOR,
    cover: "audit",
    body: [
      {
        t: "p",
        text: "Ask a business owner what they want from accounting software and you will hear about invoices, stock and reports. Audit trails and user roles rarely come up. They are quiet features, and they matter most on the day something goes wrong.",
      },
      { t: "h2", text: "A familiar story" },
      {
        t: "p",
        text: "A stock count doesn’t match. A customer’s balance looks wrong. An invoice total changed after it was printed. In a business without an audit trail, the investigation starts with questions to staff and ends with a best guess. In a business with one, it starts with the record.",
      },
      { t: "h2", text: "What an audit trail is" },
      {
        t: "p",
        text: "An audit trail, or audit log, is a record of changes: who changed what, and when. It doesn’t replace the data; it sits beside it and tells its history. A useful audit trail is:",
      },
      {
        t: "ul",
        items: [
          "**Complete.** Changes are recorded as they happen, not only the ones someone remembered to note down.",
          "**Attributed.** Each change is tied to a named person, not a shared login.",
          "**Time-stamped.** You can put events in order and see what happened first.",
          "**Readable.** Someone who wasn’t there can follow what happened.",
        ],
      },
      { t: "h2", text: "Roles and permissions" },
      {
        t: "p",
        text: "Roles decide what each person can see and do. A cashier needs to issue invoices at their counter. A branch manager needs to see their branch. Finance needs the ledger. The owner needs the whole picture, including approvals.",
      },
      {
        t: "p",
        text: "Without roles, everyone sees everything and can change anything. That is convenient until it isn’t. With roles, each person sees what their job needs, mistakes stay contained and sensitive figures stay with the people responsible for them.",
      },
      { t: "quote", text: "Roles decide who can change a record. The audit trail shows who did." },
      { t: "h2", text: "Why they work best together" },
      {
        t: "p",
        text: "Roles and audit trails answer different questions. Roles are about prevention: who is allowed to do what. Audit trails are about evidence: what actually happened. Each is weaker without the other. Roles without an audit trail leave you unable to explain a change. An audit trail without roles records problems that should never have been possible.",
      },
      {
        t: "p",
        text: "Together they also make day-to-day work calmer. People can act without worrying that a mistake will be blamed on the wrong person, and owners can delegate without losing sight of what is being done in their name.",
      },
      { t: "h2", text: "Why this matters more with digital invoicing" },
      {
        t: "p",
        text: "When invoices are reported to FBR as they are issued, the record outside your business is fixed early. Your internal records need to be just as clear. If a question comes back about an invoice, you want to show who issued it, what it said and what happened to it afterwards.",
      },
      {
        t: "callout",
        title: "A simple test",
        text: "Pick any invoice from last month. Can you say who created it, who changed it and when, **without asking anyone**? If not, your audit trail has gaps.",
      },
      { t: "h2", text: "How Finards Lite handles it" },
      {
        t: "ul",
        items: [
          "**Role-based access and SSO**, so each person sees only what their job needs.",
          "**Audit logs** that show who changed what, and when.",
          "**Approvals** that wait for the right person, so big purchases wait for the owner’s yes.",
          "**Encryption** with TLS/SSL in transit and AES-256 at rest, plus **automated cloud backups**.",
        ],
      },
      { t: "h2", text: "Getting your own house in order" },
      { t: "p", text: "Whatever software you use, a few habits make roles and audit trails pay off:" },
      {
        t: "ol",
        items: [
          "Give everyone their own login. Shared accounts make an audit trail meaningless.",
          "Map roles to jobs, not to people, and review them when someone changes jobs or leaves.",
          "Decide which actions need an approval, and who gives it.",
          "Look at the audit log regularly, not only when something has gone wrong.",
        ],
      },
      {
        t: "p",
        text: "None of this needs a large IT team. It needs a decision that the record matters, and software that keeps it without extra effort from the people doing the work.",
      },
      {
        t: "p",
        text: "If you would like to see how roles, approvals and audit logs work in practice, try Finards Lite free for 14 days or book a demo with the Cystence team.",
      },
    ],
  },
];

/* Topic posts (industries, solutions, ...) come after the articles. */
export const BLOG_POSTS: BlogPost[] = [...CORE_POSTS, ...TOPIC_POSTS];

/** Order of the three cards in the featured block on the index (first is the large one). */
export const FEATURED_SLUGS = [
  "fbr-digital-invoicing-explained",
  "meet-nova-an-erp-for-the-whole-enterprise",
  "inside-finards-lite",
];

export const BLOG_CATEGORIES: BlogCategory[] = ["Product", "Compliance", "Enterprise", "Engineering", "Industries"];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

const plain = (s: string) => s.replace(/\*\*/g, "");

function blockText(b: BlogBlock): string {
  if (b.t === "ul" || b.t === "ol") return b.items.join(" ");
  if (b.t === "callout") return `${b.title} ${b.text}`;
  return b.text;
}

export function wordCount(post: BlogPost): number {
  return post.body.reduce((n, b) => n + plain(blockText(b)).split(/\s+/).filter(Boolean).length, 0);
}

/** Minutes at ~220 words a minute, at least 1. */
export function readingTime(post: BlogPost): number {
  return Math.max(1, Math.round(wordCount(post) / 220));
}

const MONTHS: Record<string, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  ur: ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"],
};

/** "2026-12-14" -> "Dec 14, 2026" without Date/timezone so server and client agree. */
export function formatDate(iso: string, lang = "en"): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = (MONTHS[lang] ?? MONTHS.en)[m - 1];
  if (lang === "fr" || lang === "ar") return `${d} ${month} ${y}`;
  if (lang === "ur") return `${d} ${month}، ${y}`;
  return `${month} ${d}, ${y}`;
}

export function slugify(s: string): string {
  return plain(s)
    .toLowerCase()
    .replace(/[’'“”]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** h2 headings of a post, with the ids the post template gives them. */
export function getHeadings(post: BlogPost): { id: string; text: string }[] {
  return post.body.filter((b): b is Extract<BlogBlock, { t: "h2" }> => b.t === "h2").map((b) => ({ id: b.id ?? slugify(b.text), text: b.text }));
}

/** Up to n other posts, same category first. */
export function getRelated(post: BlogPost, posts: BlogPost[] = BLOG_POSTS, n = 3): BlogPost[] {
  const others = posts.filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, n);
}
