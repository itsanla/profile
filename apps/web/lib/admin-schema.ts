// Skema form panel admin untuk tiap section konten. Bentuknya harus sama dengan validasi API
// (apps/api/src/routes/content.ts) dan tipe di lib/content.ts.

export type Field =
  | { key: string; label: string; type: "text" | "textarea" | "url"; help?: string; placeholder?: string }
  | { key: string; label: string; type: "bool"; help?: string }
  | { key: string; label: string; type: "lines"; help?: string }
  | { key: string; label: string; type: "image"; help?: string }
  | { key: string; label: string; type: "group"; fields: Field[] }
  | { key: string; label: string; type: "list"; item: string; title: string; fields: Field[] };

export interface SectionSchema {
  key: string;
  label: string;
  description: string;
  /** isi section berupa daftar (highlights), bukan objek */
  root?: { item: string; title: string; fields: Field[] };
  fields?: Field[];
}

const LINES_HELP = "One item per line.";

export const SECTION_SCHEMAS: SectionSchema[] = [
  {
    key: "hero",
    label: "Hero",
    description: "The headline at the top of the home page.",
    fields: [
      { key: "title", label: "Headline", type: "textarea", help: "Press Enter to break the line where you want it." },
      { key: "subtitle", label: "Subtitle", type: "textarea" },
      { key: "cta", label: "CV button label", type: "text" },
    ],
  },
  {
    key: "highlights",
    label: "Highlights",
    description: "The row of numbers right below the hero.",
    root: {
      item: "highlight",
      title: "value",
      fields: [
        { key: "value", label: "Number or short fact", type: "text", placeholder: "10+" },
        { key: "label", label: "Label", type: "text", placeholder: "proof-of-concept apps" },
      ],
    },
  },
  {
    key: "about",
    label: "About",
    description: "Who you are: summary, skills, and education.",
    fields: [
      { key: "eyebrow", label: "Small label", type: "text" },
      { key: "heading", label: "Heading", type: "text" },
      { key: "summary", label: "Summary", type: "textarea" },
      { key: "name", label: "Full name", type: "text" },
      { key: "role", label: "Role", type: "text" },
      { key: "location", label: "Location", type: "text" },
      {
        key: "skills",
        label: "Skill groups",
        type: "list",
        item: "skill group",
        title: "group",
        fields: [
          { key: "group", label: "Group name", type: "text" },
          { key: "items", label: "Skills", type: "lines", help: LINES_HELP },
        ],
      },
      {
        key: "education",
        label: "Education",
        type: "group",
        fields: [
          { key: "degree", label: "Degree", type: "text" },
          { key: "school", label: "School", type: "text" },
          { key: "period", label: "Period", type: "text", placeholder: "2023 - 2027" },
          { key: "note", label: "Note", type: "text", placeholder: "GPA 3.76" },
        ],
      },
    ],
  },
  {
    key: "experience",
    label: "Experience",
    description: "The work timeline. The first item shows at the top.",
    fields: [
      { key: "heading", label: "Heading", type: "text" },
      { key: "intro", label: "Intro", type: "textarea" },
      {
        key: "items",
        label: "Positions",
        type: "list",
        item: "position",
        title: "role",
        fields: [
          { key: "role", label: "Role", type: "text" },
          { key: "org", label: "Organization", type: "text" },
          { key: "place", label: "City", type: "text" },
          { key: "start", label: "Start", type: "text", placeholder: "Jul 2026" },
          { key: "end", label: "End", type: "text", placeholder: "Present" },
          { key: "current", label: "Current position (shows the Now badge)", type: "bool" },
          { key: "points", label: "What you did", type: "lines", help: LINES_HELP },
        ],
      },
    ],
  },
  {
    key: "publications",
    label: "Publications",
    description: "Journal papers, newest first.",
    fields: [
      { key: "heading", label: "Heading", type: "text" },
      { key: "intro", label: "Intro", type: "textarea" },
      {
        key: "items",
        label: "Papers",
        type: "list",
        item: "paper",
        title: "title",
        fields: [
          { key: "title", label: "Title", type: "textarea" },
          { key: "authors", label: "Authors", type: "lines", help: "One author per line, in order. Your name is shown in bold." },
          { key: "venue", label: "Journal", type: "text" },
          { key: "detail", label: "Volume, issue, pages", type: "text", placeholder: "Vol. 7 No. 3" },
          { key: "year", label: "Year", type: "text" },
          { key: "url", label: "Link (DOI or article page)", type: "url" },
        ],
      },
    ],
  },
  {
    key: "recognition",
    label: "Awards & certifications",
    description: "The colored tiles. Four items fill one row.",
    fields: [
      { key: "heading", label: "Heading", type: "text" },
      {
        key: "items",
        label: "Items",
        type: "list",
        item: "item",
        title: "title",
        fields: [
          { key: "title", label: "Title", type: "text" },
          { key: "by", label: "Issued by", type: "text" },
          { key: "year", label: "Year", type: "text" },
        ],
      },
    ],
  },
  {
    key: "contact",
    label: "Contact",
    description: "Email, links, CV, and the closing call to action.",
    fields: [
      { key: "status", label: "Status in the navbar", type: "text", placeholder: "Open to opportunities" },
      { key: "heading", label: "Closing heading", type: "text" },
      { key: "highlight", label: "Highlighted word", type: "text" },
      { key: "text", label: "Closing text", type: "textarea" },
      { key: "email", label: "Email", type: "text" },
      { key: "linkedin", label: "LinkedIn URL", type: "url" },
      { key: "github", label: "GitHub URL", type: "url" },
      { key: "cv", label: "CV (PDF) URL", type: "text", help: "A path on this site such as /CVPersonal.pdf, or a full URL." },
    ],
  },
  {
    key: "images",
    label: "Images",
    description: "Every picture on the site. Upload a new file or paste a link; Remove hides the picture.",
    fields: [
      { key: "photo", label: "Profile photo (About)", type: "image", help: "Square works best." },
      { key: "sky", label: "Hero background", type: "image", help: "Removing it falls back to the sunset gradient." },
      { key: "experience", label: "Experience illustration", type: "image" },
      { key: "publications", label: "Publications illustration", type: "image" },
      { key: "contact", label: "Contact illustration", type: "image" },
      { key: "projectsPage", label: "Projects page illustration", type: "image" },
      { key: "blogPage", label: "Blog page illustration", type: "image" },
    ],
  },
];

export function schemaFor(key: string): SectionSchema | undefined {
  return SECTION_SCHEMAS.find((s) => s.key === key);
}

/** nilai kosong untuk item baru dalam daftar */
export function kosong(fields: Field[]): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  for (const f of fields) {
    if (f.type === "bool") o[f.key] = false;
    else if (f.type === "lines" || f.type === "list") o[f.key] = [];
    else if (f.type === "group") o[f.key] = kosong(f.fields);
    else o[f.key] = "";
  }
  return o;
}
