/**
 * Public activity copy.
 *
 * Changelog entries are visitor-visible portfolio changes that are still true.
 * Daily contribution-graph commits and unpublished drafts stay out.
 *
 * Timeline entries are milestones that already have a public page or repository.
 * Resume lines whose titles or dates still disagree stay on the resume.
 *
 * A month-only date sorts as the first of that month. The visible label is the claim.
 * The timeline Gantt chart draws each bar from `date` to `end`, or to the build date
 * when there is no `end`. Keep both in step with the label.
 */

/** A dated step inside a timeline entry, drawn as a thin bar under its parent. */
export type DatedTask = { title: string; date: string; end?: string; dateLabel: string };

export type DatedEntry = {
  id: string;
  date: string;
  /** Last day of a finished span. Leave it out while the work is still running. */
  end?: string;
  dateLabel: string;
  title: string;
  details: string[];
  href?: string;
  hrefLabel?: string;
  external?: boolean;
  /** Optional sub-steps for the Gantt chart. Add one only when it has a public source. */
  tasks?: DatedTask[];
};

const isoDate = /^\d{4}-\d{2}(?:-\d{2})?$/;

function byDateDescending(entries: DatedEntry[]): DatedEntry[] {
  const sortKey = (date: string) => (date.length === 7 ? `${date}-01` : date);
  return [...entries].sort((a, b) => {
    const byDate = sortKey(b.date).localeCompare(sortKey(a.date));
    return byDate === 0 ? a.id.localeCompare(b.id) : byDate;
  });
}

function publish(entries: DatedEntry[]): DatedEntry[] {
  const ids = new Set<string>();
  for (const entry of entries) {
    if (!isoDate.test(entry.date)) throw new Error(`Activity entry ${entry.id} needs an ISO date`);
    if (entry.end && (!isoDate.test(entry.end) || entry.end < entry.date)) {
      throw new Error(`Activity entry ${entry.id} needs an ISO end date on or after its start`);
    }
    if (ids.has(entry.id)) throw new Error(`Duplicate activity id ${entry.id}`);
    ids.add(entry.id);
    for (const task of entry.tasks ?? []) {
      if (!task.title.trim() || !task.dateLabel.trim() || !isoDate.test(task.date) || (task.end && (!isoDate.test(task.end) || task.end < task.date))) {
        throw new Error(`Activity entry ${entry.id} has a task with a missing title, label or ISO date`);
      }
    }
    if (!entry.title.trim() || entry.details.length === 0 || entry.details.some((detail) => !detail.trim())) {
      throw new Error(`Activity entry ${entry.id} is missing copy`);
    }
    if (entry.href && !entry.hrefLabel?.trim()) throw new Error(`Activity entry ${entry.id} is missing a link label`);
  }
  return byDateDescending(entries);
}

const changelogSource: DatedEntry[] = [
  {
    id: "patches-12-16-2026",
    date: "2025-12-16",
    dateLabel: "December 2116026",
    title: "Patching security vulnerabilities",
    details: [
      "Patched 1 critical and 5 high severity vulnerabilities.",
      "Omitted 3 low severity vulnerabilities as they are not supported by the current Node.js version.",
    ],
  },
  {
    id: "gantt-content",
    date: "2026-12-02",
    dateLabel: "December 2, 2026",
    title: "Adding content to Gantt chart",
    details: [
      "Added more content to the Gantt chart.",
      "Added Olympus Kubernetes cluster and Pantheon Agentic Environment as subtasks to my homelab",
      "Added teaching assistant role and open-source contributing",
      "Nested Panoptes as a subtask under Awetomaton internship.",
    ],
    href: "/activity/timeline",
    hrefLabel: "Timeline"
  },
  {
    id: "activity-analytics",
    date: "2026-10-24",
    dateLabel: "October 24, 2026",
    title: "Activity analytics",
    details: [
      "The GitHub page shows contribution totals, month and weekday bars, language share, and recent public commits.",
      "The timeline lists the published milestones. The changelog stays a release log.",
    ],
    href: "/activity/github",
    hrefLabel: "GitHub analytics",
  },
  {
    id: "contact-page",
    date: "2026-10-23",
    dateLabel: "October 23, 2026",
    title: "Contact page",
    details: [
      "The contact page is four icon cards: LinkedIn, GitHub, email, and the resume PDF. It has no form and no phone number.",
      "The homepage contact button opens that page. The footer email remains a mailto link.",
    ],
    href: "/contact",
    hrefLabel: "Contact",
  },
  {
    id: "theme-color",
    date: "2026-10-23",
    dateLabel: "October 23, 2026",
    title: "Theme color and GitHub handle",
    details: [
      "The browser theme-color follows the active dark, light, or Matrix background.",
      "On the homepage, the GitHub handle and its arrow stay on one line.",
    ],
  },
  {
    id: "digital-card",
    date: "2026-10-12",
    dateLabel: "October 12, 2026",
    title: "Digital business card",
    details: [
      "The headerless card can be saved or shared, and the vCard can be downloaded.",
      "The command palette can open the card. The footer version is read from package.json.",
    ],
    href: "/card",
    hrefLabel: "Digital card",
  },
  {
    id: "panoptes-case-study",
    date: "2026-10-02",
    dateLabel: "October 2, 2026",
    title: "Panoptes case study",
    details: [
      "The Panoptes write-up is the published project case study. Project pages can be filtered by category.",
      "The header can switch between light and dark. The command palette shows five matches and wraps with the arrow keys.",
    ],
    href: "/work/projects/panoptes",
    hrefLabel: "Panoptes",
  },
  {
    id: "section-hubs",
    date: "2026-09-30",
    dateLabel: "September 30, 2026",
    title: "Section hubs and web resume",
    details: [
      "Work, Activity, and About each have a section hub.",
      "The web resume is generated from typed data and links the PDF download.",
    ],
    href: "/work/resume",
    hrefLabel: "Resume",
  },
  {
    id: "matrix-theme",
    date: "2026-09-28",
    dateLabel: "September 28, 2026",
    title: "Matrix theme and command palette",
    details: [
      "Matrix is an opt-in theme, opened from the footer rabbit through the command palette.",
      "Light and dark remain the everyday themes.",
    ],
  },
  {
    id: "contribution-graph",
    date: "2026-09-19",
    dateLabel: "September 19, 2026",
    title: "Contribution graph",
    details: [
      "The homepage shows a GitHub contribution graph. A scheduled workflow refreshes the SVG.",
      "Those routine graph commits are not listed in this changelog.",
    ],
    href: "/activity/github",
    hrefLabel: "GitHub activity",
  },
  {
    id: "astro-site",
    date: "2026-09-18",
    dateLabel: "September 18, 2026",
    title: "Astro homepage",
    details: [
      "The homepage, site navigation, and footer shipped on Astro.",
    ],
    href: "/",
    hrefLabel: "Home",
  },
];

const timelineSource: DatedEntry[] = [
  {
    id: "phishnet",
    date: "2025-08-14",
    end: "2025-12-11",
    dateLabel: "Fall 2025",
    title: "Corporate Phishing Simulation (Operation PhishNet)",
    details: [
      "Led a six-person project team in developing PhishNet, a corporate phishing training and cybersecurity awareness platform.",
      "Managed project requirements, team coordination, deliverables, and iterative user testing throughout the development lifecycle.",
      "Delivered the final product presentation, earning first place among competing class projects.",
    ],
    href: "/work/projects/phishnet",
    hrefLabel: "PhishNet",
  },
  {
    id: "uc-techops",
    date: "2026-08-24",
    dateLabel: "August 24, 2026 – Present",
    title: "UC TechOps Founder",
    details: [
      "Designing lab infrastructure and curriculum to give students hands-on experience with enterprise networking equipment.",
      "Building a student organization from the ground up to expand the initiative beyond the classroom.",
    ],
    href: "/work/projects/uc-techops",
    hrefLabel: "UC TechOps",
  },
  {
    id: "oss",
    date: "2026-07-01",
    dateLabel: "July 2026",
    title: "Open Source Contributor",
    details: [
      "I contribute to the Grafana Helm charts because the tooling is central to the Kubernetes observability work I build.",
      "Working with the charts in real clusters gives me a practical view of the rough edges people hit when deploying Grafana at scale.",
      "I focus on making useful, reviewable contributions while growing my experience in collaborative software development.",
    ],
    href: "https://github.com/grafana-community/helm-charts",
    hrefLabel: "Grafana Community Helm Charts",
    external: true,
  },
  {
    id: "teaching-assistant",
    date: "2026-08-24",
    end: "2026-12-11",
    dateLabel: "Fall 2026",
    title: "Teaching Assistant",
    details: [
      "Supported 143 students across four sections of both Fundamentals of Information Technology and Computer Networking.",
      "Independently designed and instructed 4 labs and one lecture.",
      "Specifically assigned to Assist in FYE courses to bring enthusiasm and engagement to the first-year students.",
    ],
  },
  {
    id: "awetomaton",
    date: "2026-05-18",
    end: "2026-08-14",
    dateLabel: "Summer 2026",
    title: "Awetomaton",
    details: [
      "Awetomaton is a defense contractor in Beavercreek, Ohio supporting work at Wright Patterson Air Force Base (WPAFB).",
      "As a Platform Engineer Intern, I helped aide in building the observability platform for the Overhead Persistent Infrared (OPIR) contract.",
      "See Panoptes for the full story.",
    ],
    href: "/work/projects/panoptes",
    hrefLabel: "Read the Panoptes case study",
    tasks: [
      {
        title: "Panoptes",
        date: "2026-05-18",
        end: "2026-08-14",
        dateLabel: "Summer 2026",
      }
    ]
  },
  {
    id: "homelab",
    date: "2025-12",
    dateLabel: "December 2025 – Present",
    title: "Personal infrastructure lab",
    details: [
      "The resume lists this lab as owner and operator from December 2025 onward. The public repository holds the notes.",
      "This page does not add network detail beyond that listing.",
    ],
    href: "https://github.com/tyler-dalton/homelab-infra",
    hrefLabel: "homelab-infra",
    external: true,
    tasks: [
      {
        title: "Enterprise k8s Cluster",
        date: "2026-02-01",
        dateLabel: "Ongoing",
      },
      {
        title: "Pantheon Agentic Environment",
        date: "2026-06-01",
        dateLabel: "Ongoing",
      }
    ]
  },
];

export const changelog = publish(changelogSource);
export const timeline = publish(timelineSource);
