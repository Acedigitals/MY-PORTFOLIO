/* Edit this file to update projects, programs, learning notes, and social links. */
window.portfolioData = {
  programs: [
    { name: "DSA 2.0", start: "2026-09-01", end: "2026-12-31" },
    { name: "TS Academy", start: "2026-10-31", end: "2027-03-31" }
  ],
  milestones: [
    { date: "September 2026", text: "Started software development, joined DSA 2.0" },
    { date: "October 2026", text: "Joined TS Academy (runs until March 2027)" },
    { date: "November 2026", text: "Shipped Daily Task Checker" },
    { date: "November 2026", text: "Shipped Sorting Visualizer" },
    { date: "November 2026", text: "Built SewPay, a USDC invoice app on Arc, and won Track 2 at the Arc Prompt Battle" },
    { date: "Today", text: "Building an event-ticketing REST API in DSA 2.0 and learning full-stack development with DSA 2.0 and TS Academy" },
    { date: "Next", text: "Finish the event-ticketing API, write case studies for my projects, and keep building with React" }
  ],
  skills: [
    { group: "Languages", items: ["JavaScript", "HTML", "CSS"] },
    { group: "Backend and data", items: ["Node.js", "SQLite", "REST API design"] },
    { group: "Browser and PWA", items: ["localStorage", "Service Worker and Cache API", "Web App Manifest"] },
    { group: "Tools and practice", items: ["Git and GitHub", "Automated testing", "Deploying on Vercel"] },
    { group: "Learning", items: ["Full-stack development", "React (just started)"] }
  ],
  learningLog: [
    { date: "September 2026", title: "Started DSA 2.0", note: "Beginning a focused study of full-stack software development." },
    { date: "October 2026", title: "Joined TS Academy", note: "Starting a structured learning program and documenting the journey." },
    { date: "November 2026", title: "Shipped Daily Task Checker", note: "An offline-capable installable task app." },
    { date: "November 2026", title: "Building the event ticketing API (in progress)", note: "Core API, mock payments, SQLite persistence in progress." },
    { date: "November 2026", title: "Shipped Sorting Visualizer", note: "Built a visualizer for Bubble, Selection and Insertion sort." },
    { date: "November 2026", title: "Built SewPay", note: "Created a USDC invoice app on Arc and won Track 2 at the Arc Prompt Battle." }
  ],
  social: {
    x: "https://x.com/AceTheSchema",
    linkedin: "https://ng.linkedin.com/in/isreal-olawale-a229403a8",
    github: "https://github.com/Acedigitals",
    email: "11isrealolawale@gmail.com"
  },
  projects: [
    {
      id: "daily-task-checker",
      title: "Daily Task Checker",
      summary: "A browser-based daily task checker for managing, completing, reordering, and saving personal daily tasks.",
      status: "Live",
      tech: [
        "HTML",
        "CSS",
        "JavaScript",
        "localStorage",
        "Service Worker API",
        "Web App Manifest"
      ],
      liveUrl: "https://daily-task-checker-app.vercel.app/",
      githubUrl: "https://github.com/Acedigitals/Daily-Task-Checker-App",
      problem: "Provides a simple way to organize recurring daily tasks, track completion progress, and preserve task data in the user's browser.",
      built: "Built a responsive, installable daily task checker with task management, progress tracking, customizable default tasks, local persistence, themes, timezone-aware daily resets, mobile reorder controls, offline support, and PWA installation support.",
      decisions: "Used plain HTML, CSS, and JavaScript with localStorage instead of a backend. Used local calendar dates for daily resets, visibility checks for mobile background behavior, stable task IDs, and a network-first service-worker strategy for safer updates.",
      learned: "Learned DOM manipulation, arrays of objects, event listeners, rendering functions, localStorage, date and timezone handling, responsive CSS, accessibility, service workers, offline caching, and PWA installation.",
      differently: "Add backend synchronization, task editing, data export and import, custom accessible dialogs, automated browser tests, and potentially a more structured cache-versioning strategy.",
      cover: {
        type: "image",
        image: {
          src: "assets/daily-task-checker-cover.webp",
          alt: "Daily Task Checker app interface shown in a promotional cover.",
          width: 1229,
          height: 768
        }
      },
      screenshots: ["assets/task_manager_1.jpg", "assets/task_manager_2.jpg"]
    },
    {
      id: "sorting-visualizer",
      title: "Sorting Visualizer",
      summary: "An interactive visualizer that animates Bubble, Selection and Insertion sort step by step.",
      status: "Live",
      tech: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://sorting-visualizer-app-sigma.vercel.app/",
      githubUrl: "https://github.com/Acedigitals/sorting-visualizer",
      problem: "Sorting algorithms can be difficult to follow from code alone. This project makes each comparison and movement visible.",
      built: "Built an interactive visualizer for Bubble, Selection and Insertion sort, with custom number input, adjustable animation speed, a stop button, comparison counts and algorithm complexity information.",
      decisions: "Used plain HTML, CSS and JavaScript with asynchronous sorting steps so the bars can update as each algorithm runs.",
      learned: "Learned how to animate sorting algorithms step by step, handle cancellation during asynchronous work, and make the visualizer responsive and accessible.",
      differently: "I would continue improving the visual explanations and add more sorting algorithms.",
      cover: {
        type: "image",
        image: {
          src: "assets/sorting-visualizer-cover.webp",
          alt: "Sorting Visualizer app interface with controls for running sorting algorithms.",
          width: 1229,
          height: 768
        }
      },
      screenshots: []
    },
    {
      id: "sewpay",
      title: "SewPay",
      summary: "A USDC invoice app on the Arc blockchain for tailors. The tailor creates an invoice and shares a pay link, the customer pays onchain, and the invoice shows Paid with a receipt.",
      status: "Live",
      award: "Won Track 2, Arc Prompt Battle",
      tech: ["JavaScript", "TypeScript", "React", "Arc", "USDC", "Web3", "Built with Arc Studio"],
      liveUrl: "https://arc-studio-0929761f0b84412eb486c91c.vercel.app",
      githubUrl: "https://github.com/Acedigitals/sewpay-arc-confluence2.0",
      cover: {
        type: "image",
        image: {
          src: "assets/sewpay-cover.webp",
          alt: "SewPay invoice dashboard, customer payment page, and paid receipt.",
          width: 1229,
          height: 768
        }
      },
      problem: "",
      built: "",
      decisions: "",
      learned: "",
      differently: "",
      caseStudySections: [
        { heading: "The problem", body: "Tailors can spend time chasing payments and may have no clear proof of who paid." },
        { heading: "Who it's for", body: "A tailor in Ogbomoso and her customers." },
        { heading: "What I built", body: "SewPay supports invoices, a shareable pay link with a QR code and WhatsApp sharing, USDC payment on Arc, a Paid receipt, an Insights dashboard, a live Naira rate, and Yoruba and English support." },
        { heading: "How it works", body: "The tailor creates an invoice and shares it. The customer opens the link and pays. The app confirms the payment onchain, then the invoice changes to Paid." },
        { heading: "Challenges and fixes", body: "I worked through Arc's minimum gas fee, wallets that label USDC gas as \"ETH\", link previews, and text getting cut off on mobile." },
        { heading: "Result", body: "SewPay won Track 2 at the Arc Prompt Battle." },
        { heading: "How I built it", body: "I built the app in Arc Studio from my prompts, then tested, debugged and deployed it myself." },
        { heading: "Next steps", body: "Add permanent invoice storage and payment reminders." }
      ],
      screenshots: [
        { src: "assets/images/sewpay/dashboard.png", alt: "SewPay tailor dashboard showing invoices and payment status.", width: 1132, height: 1360 },
        { src: "assets/images/sewpay/pay-page.png", alt: "SewPay customer payment page with invoice details and USDC payment option.", width: 1018, height: 1318 },
        { src: "assets/images/sewpay/receipt.png", alt: "SewPay payment receipt confirming an invoice was paid.", width: 1048, height: 1424 },
        { src: "assets/images/sewpay/insights-kpis.png", alt: "SewPay Insights dashboard with key performance indicators.", width: 1156, height: 1194 },
        { src: "assets/images/sewpay/insights-charts.png", alt: "SewPay Insights dashboard showing invoice and payment charts.", width: 1088, height: 1360 }
      ]
    },
    /*
    {
      id: "my-project",
      title: "Project title",
      summary: "One-line project summary.",
      status: "Planned",
      tech: ["JavaScript", "HTML", "CSS"],
      liveUrl: "",
      githubUrl: "",
      cover: null,
      problem: "The problem this project addresses.",
      built: "What I built and how it works.",
      decisions: "The key technical decisions I made.",
      learned: "What I learned while making it.",
      differently: "What I would change next time.",
      screenshots: ["assets/project-screen.png"]
    }
    */
    {
      id: "event-ticketing-system",
      title: "Event Ticketing System",
      summary: "A Node.js REST API for creating and publishing events, searching, booking tickets, mock payments and cancelling unpaid bookings, with SQLite persistence and 26 automated tests.",
      status: "In progress",
      tech: ["Node.js", "SQLite", "REST API", "node:test", "OpenAPI"],
      liveUrl: "",
      githubUrl: "https://github.com/Acedigitals/MY-DSA-PROJECT",
      cover: {
        type: "image",
        image: {
          src: "assets/event-ticketing-cover.webp",
          alt: "Event Ticketing System project cover showing its event, booking, and payment features.",
          width: 1229,
          height: 768
        }
      },
      problem: "",
      built: "",
      decisions: "",
      learned: "",
      differently: "",
      screenshots: []
    }
  ]
};
