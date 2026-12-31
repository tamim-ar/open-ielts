import sample from "../../data/sample-reading.json";
export const sampleReading = sample;

// Catalog only — no user progress, bands, or counts are invented here.
// Real progress comes from the database (attempts / vocab_progress / users).
export const skills = [
  { slug: "listening", name: "Listening", desc: "40 questions · 4 parts · one-play audio", href: "/practice", color: "bg-sky-100 text-sky-800", bar: "bg-sky-500", grad: "from-sky-500 to-cyan-400" },
  { slug: "reading", name: "Reading", desc: "Academic + General · all question types", href: "/practice/reading", color: "bg-emerald-100 text-emerald-800", bar: "bg-emerald-500", grad: "from-emerald-600 to-teal-400" },
  { slug: "writing", name: "Writing", desc: "Task 1 + Task 2 · AI criterion feedback", href: "/writing", color: "bg-amber-100 text-amber-800", bar: "bg-amber-500", grad: "from-amber-500 to-orange-400" },
  { slug: "speaking", name: "Speaking", desc: "Part 1/2/3 · recorder · AI feedback", href: "/speaking", color: "bg-rose-100 text-rose-800", bar: "bg-rose-500", grad: "from-rose-500 to-pink-400" },
];
export const mocks = Array.from({ length: 8 }, (_, i) => ({
  n: i + 1, title: `Open Mock ${i + 1}`, type: i % 3 === 2 ? "General Training" : "Academic",
  mins: 165, level: ["Foundation", "Standard", "Standard", "Advanced"][i % 4],
  grad: ["from-pine-900 to-emerald-700", "from-sky-800 to-cyan-600", "from-violet-800 to-purple-600", "from-amber-700 to-orange-500"][i % 4],
}));
export const drills = [
  { name: "Matching Headings", skill: "Reading", mins: 15 },
  { name: "True / False / Not Given", skill: "Reading", mins: 12 },
  { name: "Multiple Choice", skill: "Reading", mins: 10 },
  { name: "Summary Completion", skill: "Reading", mins: 12 },
  { name: "Map Labelling", skill: "Listening", mins: 10 },
  { name: "Form Completion", skill: "Listening", mins: 8 },
  { name: "Sentence Completion", skill: "Listening", mins: 10 },
  { name: "Matching Features", skill: "Reading", mins: 12 },
  { name: "Yes / No / Not Given", skill: "Reading", mins: 12 },
  { name: "Diagram Labelling", skill: "Listening", mins: 10 },
  { name: "Note Completion", skill: "Listening", mins: 8 },
  { name: "Short Answers", skill: "Listening", mins: 8 },
];
// Suggested plan tasks (recommendations, not completed work).
export const suggestedTasks = [
  { t: "Reading: sample test — City Trees", meta: "20 min · Sample test", href: "/practice/reading" },
  { t: "Writing Task 2 practice", meta: "40 min · At least 250 words", href: "/writing" },
  { t: "Speaking Part 2 cue card recording", meta: "5 min · Record and listen back", href: "/speaking" },
  { t: "Vocabulary review", meta: "Spaced repetition", href: "/vocabulary" },
];
export const vocabCategories = [
  { name: "Education", color: "bg-sky-100 text-sky-800" },
  { name: "Environment", color: "bg-emerald-100 text-emerald-800" },
  { name: "Technology", color: "bg-violet-100 text-violet-800" },
  { name: "Health", color: "bg-rose-100 text-rose-800" },
  { name: "Work & Business", color: "bg-amber-100 text-amber-800" },
  { name: "Travel & Places", color: "bg-cyan-100 text-cyan-800" },
  { name: "Society & People", color: "bg-indigo-100 text-indigo-800" },
  { name: "Government & Law", color: "bg-zinc-200 text-zinc-800" },
  { name: "Arts & Culture", color: "bg-pink-100 text-pink-800" },
];
export const officialLinks = [
  { name: "IELTS.org sample questions", url: "https://ielts.org/take-a-test/preparation-resources/sample-test-questions", note: "Official Academic + General samples with answer keys" },
  { name: "British Council free practice", url: "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests", note: "Free practice tests for every skill" },
  { name: "British Council IELTS Ready (2 free mocks)", url: "https://takeielts.britishcouncil.org/prepare/ielts-ready", note: "25-min mock + 2 full mocks with AI feedback" },
  { name: "IDP familiarisation tests", url: "https://ielts.idp.com/about/ielts-familiarisation-tests", note: "Computer-test familiarisation, no account needed" },
  { name: "Cambridge Write & Improve", url: "https://writeandimprove.com/testzone-ielts", note: "Free Writing tasks with instant feedback" },
];
