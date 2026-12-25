export interface Study {
  title: string;
  role: string;
  brief: string;
  decision: string;
  steps: [string, string][];
  lesson: string;
  context?: string;
  source?: string;
}
export const studies: Record<string, Study> = {
  "mark-day": {
    title: "A workday in two taps.",
    role: "Web portal, Android app and REST APIs",
    brief:
      "A check-in takes seconds. Explaining a missing entry several weeks later can take much longer. Employees need to see what was recorded, while managers need a way to review a whole month without piecing together separate messages and photos.",
    decision:
      "I treated the daily action and the monthly record as two views of the same workday. The phone handles the moment of arrival or departure. The calendar gives employees somewhere to return when the question changes from “Did I check in?” to “How many hours did I work?”",
    steps: [
      [
        "Capture",
        "The Android app captures a photo and location with a check-in or check-out. The employee can see which action comes next.",
      ],
      [
        "Calculate",
        "The API connects those events to the employee record. The web portal uses the recorded times to present hours and attendance by date.",
      ],
      [
        "Review",
        "Leave requests go to a manager for approval. The calendar gives the employee a way to review the month alongside those requests.",
      ],
    ],
    lesson:
      "The useful part of an attendance app is the history it leaves behind. A worker can open a date and check the record that contributed to their total.",
    context: "Athratech’s Mark Day overview",
    source: "https://www.athratech.com/projects/markday",
  },
  "construct-ability": {
    title: "One inventory, different responsibilities.",
    role: "ERP and inventory development",
    brief:
      "People looking at the same materials list may have different jobs. Someone checking availability needs an answer quickly. Someone responsible for maintaining stock needs access to the controls that change it. The software has to respect that distinction.",
    decision:
      "I connected the React and Next.js dashboards to a shared Node.js API backed by PostgreSQL. Role-based access determined which dashboard areas a staff member could use. That kept the inventory system tied to the wider ERP without giving every account the same access.",
    steps: [
      [
        "Identify",
        "Start from the signed-in staff member and the role assigned to their account.",
      ],
      [
        "Read",
        "Request inventory records through a REST endpoint. The dashboard presents the data in the context of a team’s work.",
      ],
      [
        "Restrict",
        "Use role permissions to limit access to dashboard functions. A shared inventory does not require everyone to have identical privileges.",
      ],
    ],
    lesson:
      "The first question I ask when designing a dashboard is who can change a record. The answer shapes the API, the navigation and the controls that belong on screen.",
  },
  fastresponse: {
    title: "What happens after you book?",
    role: "React Native app and administration dashboard",
    brief:
      "Booking a technician answers one question and immediately raises another. When will someone arrive? For a customer waiting at home, a confirmation message alone leaves the most important part of the experience unresolved.",
    decision:
      "I connected the mobile booking journey to live provider tracking in Google Maps. The customer can move from choosing a service to following the person assigned to it. A separate dashboard gives staff a place to manage bookings without putting operational controls into the customer app.",
    steps: [
      [
        "Choose",
        "The customer signs in and selects a household service, such as electrical repair or plumbing.",
      ],
      [
        "Coordinate",
        "Staff manage the booking from a role-based dashboard. That gives the operations team its own view of the work.",
      ],
      [
        "Follow",
        "The mobile app shows the provider’s location on a map so the customer can follow the journey to their address.",
      ],
    ],
    lesson:
      "The final screen in a booking flow is often where the waiting begins. Making that wait visible gives the customer a reason to return to the app after confirmation.",
    context: "Athratech’s FastResponse overview",
    source: "https://www.athratech.com/projects/fastresponse",
  },
  "inner-harmony": {
    title: "From a chosen time to a confirmed visit.",
    role: "WordPress customization and integration",
    brief:
      "The practice offers different programmes for new and returning patients. The appointment, deposit and follow-up message each live in a different system. A cancellation adds another complication. What should happen to the next scheduled reminder?",
    decision:
      "I adapted the Amelia booking screens to the practice’s design using WordPress hooks, PHP and page-specific styles. I mapped booking and cancellation events to GoHighLevel workflows and worked through how a deposit collected in Square should relate to the appointment.",
    steps: [
      [
        "Schedule",
        "Amelia manages services, locations and staff availability. Custom navigation guides visitors between appointment steps.",
      ],
      [
        "Collect",
        "Square handles payment collection. A deposit and the full programme balance are separate amounts, so the payment step needs to distinguish them.",
      ],
      [
        "Follow up",
        "Booking events feed customer workflows in GoHighLevel. I designed cancellation routing and investigated how to reconcile later payments.",
      ],
    ],
    lesson:
      "An appointment can be confirmed while a balance remains open. I kept those states separate in the design. Recurring installments and automatic payment reconciliation remained under investigation.",
  },
  athratech: {
    title: "A publishing system behind the company site.",
    role: "Next.js development, CMS and deployment",
    brief:
      "The site has two audiences. A prospective client needs a clear path from a service to an example of the work. The people maintaining the site need to publish new articles without changing layouts or asking a developer to edit a page.",
    decision:
      "I built reusable layouts in the Next.js App Router and connected content through the WordPress REST API. A shared template can render many services while each page keeps its own title, description and canonical address. I also worked on the custom blog publishing system.",
    steps: [
      [
        "Structure",
        "Represent services, projects and articles as separate types of content. Each needs different fields and a different reading order.",
      ],
      [
        "Render",
        "Use the route and its content to populate the page, metadata and structured data together. Shared React components keep layouts consistent.",
      ],
      [
        "Release",
        "Keep staging settings separate from production on Vercel. Check canonical addresses, sitemap entries and analytics configuration during release.",
      ],
    ],
    lesson:
      "Publishing continues after launch. The important test for a reusable template is whether the next article can go live with the right URL, metadata and layout without another code change.",
  },
  testtube: {
    title: "Testing a website from inside the browser.",
    role: "Frontend contribution at MoreTasks",
    brief:
      "TestTube is a Chrome extension for people who want to automate browser tests without writing scripts. The interface has to explain a sequence of actions while leaving the site under test in view. A long list of steps can quickly become difficult to scan in an extension panel.",
    decision:
      "The example here is a concept walkthrough of a checkout test. It illustrates how a task can be broken into readable steps in a compact space.",
    steps: [
      [
        "Describe",
        "Give the test a recognizable name, such as “Checkout test”. A short title tells the next person what the sequence is meant to check.",
      ],
      [
        "Sequence",
        "Put actions in reading order. Opening the storefront, selecting a product and entering the basket should be easy to follow one step at a time.",
      ],
      [
        "Inspect",
        "Pair each action with its result. A tester looking for the first failed step should be able to scan the list without reading a long log.",
      ],
    ],
    lesson:
      "A browser extension competes with the page beside it. The most valuable space in that small panel belongs to the current action and its result.",
  },
  mealeats: {
    title: "A different entrance for a different appetite.",
    role: "Next.js frontend and API integration",
    brief:
      "Browsing food and asking for a meal idea are different activities. A menu invites comparison. A person with a few ingredients in the kitchen needs a place to ask a question. Those two starting points called for different navigation.",
    decision:
      "I gave the AI experience a dedicated /ai route and its own header. Shared typography and the product’s green palette connect it to the rest of MealEats. Route-specific navigation can change independently of the wider application.",
    steps: [
      [
        "Route",
        "Direct the AI entry point to a separate Next.js layout so the header fits the task.",
      ],
      [
        "Connect",
        "Send requests from the frontend to the Node.js backend on Render. Treat the API address as part of the deployment configuration.",
      ],
      [
        "Deploy",
        "Host the frontend on Vercel and test communication with the separate backend. A working local route still needs a reachable production service.",
      ],
    ],
    lesson:
      "A small routing decision clarified the product. The AI view has its own point of entry, and the design system still makes it recognizable as MealEats.",
  },
  wowrx: {
    title: "A storefront that still reads on a phone.",
    role: "Responsive frontend at MoreTasks",
    brief:
      "A wide storefront can show navigation, category links and a product grid at the same time. On a phone, each of those elements competes for the first few lines of the screen. The challenge was to keep the route into the catalogue clear at both sizes.",
    decision:
      "The concept view below shows a typical design question from that work. Which elements deserve space before the customer starts scrolling?",
    steps: [
      [
        "Orient",
        "Use a recognizable site name and a clear starting point for browsing categories.",
      ],
      [
        "Prioritize",
        "Give the category action space beside the introductory copy. On a smaller screen, preserve that reading order as the layout stacks.",
      ],
      [
        "Check",
        "Review the layout with longer labels and smaller widths. Product names should stay readable and the path into the catalogue should remain visible.",
      ],
    ],
    lesson:
      "Responsive storefront work is a series of decisions about reading order. A shopper should be able to find the same destination even when the entire page changes shape.",
  },
  sankalpsetu: {
    title: "A clearer route into community programmes.",
    role: "Website contribution and design reflection",
    brief:
      "SankalpSetu Foundation works across education, health and skills development. A visitor arriving for the first time might be looking for a specific programme, trying to understand the organization or considering a donation. Each question needs a clear place to start.",
    decision:
      "The central idea is to let visitors start with the kind of support they are interested in and then discover the wider mission.",
    steps: [
      [
        "Introduce",
        "Give the foundation a short introduction and make its main areas of work visible immediately.",
      ],
      [
        "Explore",
        "Organize programme information around recognizable topics such as education and healthcare. A parent and a potential volunteer may start from the same topic.",
      ],
      [
        "Connect",
        "Keep events, contact details and donation options easy to distinguish so a visitor can choose how to participate.",
      ],
    ],
    lesson:
      "A nonprofit homepage has to serve people who need help as well as people offering it. Clear topic labels make room for both journeys.",
    context: "SankalpSetu’s programmes",
    source: "https://sankalpsetufoundation.org/what-we-do",
  },
};
