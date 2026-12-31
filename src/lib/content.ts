import sample from "../../data/sample-reading.json";
export const sampleReading = sample;

// NOTE: numbers below are demo/sample UI data until real attempts are saved to the DB.
export const skills = [
  { slug: "listening", name: "Listening", band: 6.5, progress: 62, tests: 76, desc: "40 questions · 4 parts · one-play audio", href: "/practice", color: "bg-sky-100 text-sky-800", bar: "bg-sky-500", grad: "from-sky-500 to-cyan-400" },
  { slug: "reading", name: "Reading", band: 7.0, progress: 74, tests: 76, desc: "Academic + General · all question types", href: "/practice/reading", color: "bg-emerald-100 text-emerald-800", bar: "bg-emerald-500", grad: "from-emerald-600 to-teal-400" },
  { slug: "writing", name: "Writing", band: 6.0, progress: 48, tests: 75, desc: "Task 1 + Task 2 · AI criterion feedback", href: "/writing", color: "bg-amber-100 text-amber-800", bar: "bg-amber-500", grad: "from-amber-500 to-orange-400" },
  { slug: "speaking", name: "Speaking", band: 6.5, progress: 55, tests: 75, desc: "Part 1/2/3 · recorder · AI feedback", href: "/speaking", color: "bg-rose-100 text-rose-800", bar: "bg-rose-500", grad: "from-rose-500 to-pink-400" },
];
export const mocks = Array.from({ length: 8 }, (_, i) => ({
  n: i + 1, title: `Open Mock ${i + 1}`, type: i % 3 === 2 ? "General Training" : "Academic",
  mins: 165, level: ["Foundation", "Standard", "Standard", "Advanced"][i % 4],
  done: i < 2, best: i === 0 ? 6.5 : i === 1 ? 7.0 : null, progress: i === 2 ? 35 : i < 2 ? 100 : 0,
  grad: ["from-pine-900 to-emerald-700", "from-sky-800 to-cyan-600", "from-violet-800 to-purple-600", "from-amber-700 to-orange-500"][i % 4],
}));
export const drills = [
  { name: "Matching Headings", skill: "Reading", mins: 15, acc: 58 },
  { name: "True / False / Not Given", skill: "Reading", mins: 12, acc: 71 },
  { name: "Multiple Choice", skill: "Reading", mins: 10, acc: 80 },
  { name: "Summary Completion", skill: "Reading", mins: 12, acc: 64 },
  { name: "Map Labelling", skill: "Listening", mins: 10, acc: 55 },
  { name: "Form Completion", skill: "Listening", mins: 8, acc: 86 },
  { name: "Sentence Completion", skill: "Listening", mins: 10, acc: 73 },
  { name: "Matching Features", skill: "Reading", mins: 12, acc: 61 },
  { name: "Yes / No / Not Given", skill: "Reading", mins: 12, acc: 69 },
  { name: "Diagram Labelling", skill: "Listening", mins: 10, acc: 52 },
  { name: "Note Completion", skill: "Listening", mins: 8, acc: 78 },
  { name: "Short Answers", skill: "Listening", mins: 8, acc: 75 },
];
export const week = [{ d: "Sat", m: 22 }, { d: "Sun", m: 35 }, { d: "Mon", m: 12 }, { d: "Tue", m: 40 }, { d: "Wed", m: 28 }, { d: "Thu", m: 18 }, { d: "Fri", m: 45 }];
export const tasks = [
  { t: "Reading: Matching Headings drill", meta: "15 min · Weak area", xp: 40, done: true },
  { t: "Vocabulary: Environment topic (20 words)", meta: "10 min · SRS review", xp: 30, done: true },
  { t: "Writing Task 2 + AI feedback", meta: "40 min · Band 6.0 → 6.5", xp: 80, done: false },
  { t: "Speaking Part 2 cue card recording", meta: "5 min · Fluency", xp: 40, done: false },
];
export const leaders: [string, number, number][] = [
  ["Ayesha R.", 7.5, 4820], ["Tanvir H.", 7.0, 4510], ["Mehedi S.", 7.0, 4305],
  ["Nusrat J.", 6.5, 3980], ["Rifat K.", 6.5, 3650], ["Sharmin A.", 6.0, 3310], ["You", 6.5, 1240],
];
export const vocabTopics = [
  { name: "Education", topics: 12, words: 240, done: 68, color: "bg-sky-100 text-sky-800" },
  { name: "Environment", topics: 10, words: 210, done: 45, color: "bg-emerald-100 text-emerald-800" },
  { name: "Technology", topics: 10, words: 200, done: 30, color: "bg-violet-100 text-violet-800" },
  { name: "Health", topics: 8, words: 160, done: 82, color: "bg-rose-100 text-rose-800" },
  { name: "Work & Business", topics: 10, words: 220, done: 22, color: "bg-amber-100 text-amber-800" },
  { name: "Travel & Places", topics: 8, words: 150, done: 57, color: "bg-cyan-100 text-cyan-800" },
  { name: "Society & People", topics: 11, words: 230, done: 12, color: "bg-indigo-100 text-indigo-800" },
  { name: "Government & Law", topics: 9, words: 180, done: 8, color: "bg-zinc-200 text-zinc-800" },
  { name: "Arts & Culture", topics: 9, words: 170, done: 36, color: "bg-pink-100 text-pink-800" },
];
export const officialLinks = [
  { name: "IELTS.org sample questions", url: "https://ielts.org/take-a-test/preparation-resources/sample-test-questions", note: "Official Academic + General samples with answer keys" },
  { name: "British Council free practice", url: "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests", note: "Free practice tests for every skill" },
  { name: "British Council IELTS Ready (2 free mocks)", url: "https://takeielts.britishcouncil.org/prepare/ielts-ready", note: "25-min mock + 2 full mocks with AI feedback" },
  { name: "IDP familiarisation tests", url: "https://ielts.idp.com/about/ielts-familiarisation-tests", note: "Computer-test familiarisation, no account needed" },
  { name: "Cambridge Write & Improve", url: "https://writeandimprove.com/testzone-ielts", note: "Free Writing tasks with instant feedback" },
];
