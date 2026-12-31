import { pgTable, pgEnum, text, integer, real, boolean, timestamp, jsonb, uniqueIndex } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["STUDENT","CONTRIBUTOR","REVIEWER","ADMIN"]);
export const examTypeEnum = pgEnum("exam_type", ["ACADEMIC","GENERAL_TRAINING"]);
export const skillEnum = pgEnum("skill", ["LISTENING","READING","WRITING","SPEAKING"]);
export const statusEnum = pgEnum("content_status", ["DRAFT","IN_REVIEW","PUBLISHED","REJECTED"]);

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"), image: text("image"),
  role: roleEnum("role").notNull().default("STUDENT"),
  examType: examTypeEnum("exam_type").notNull().default("ACADEMIC"),
  targetBand: real("target_band"), examDate: timestamp("exam_date"),
  dailyMinutes: integer("daily_minutes").notNull().default(30),
  language: text("language").notNull().default("en"), // en | bn
  xp: integer("xp").notNull().default(0),
  streakDays: integer("streak_days").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const tests = pgTable("tests", {
  id: text("id").primaryKey(), slug: text("slug").notNull().unique(), title: text("title").notNull(),
  skill: skillEnum("skill").notNull(), examType: examTypeEnum("exam_type").notNull().default("ACADEMIC"),
  isFullMock: boolean("is_full_mock").notNull().default(false), durationMin: integer("duration_min").notNull(),
  status: statusEnum("status").notNull().default("DRAFT"),
  source: text("source").notNull().default("original"), // original | cc-by | cc-by-sa
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const sections = pgTable("sections", {
  id: text("id").primaryKey(),
  testId: text("test_id").notNull().references(() => tests.id, { onDelete: "cascade" }),
  title: text("title").notNull(), passage: text("passage"), audioUrl: text("audio_url"),
  order: integer("order").notNull(),
});

export const questions = pgTable("questions", {
  id: text("id").primaryKey(),
  sectionId: text("section_id").notNull().references(() => sections.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // mcq | tfng | ynng | matching-headings | summary | form | cue-card | essay
  prompt: text("prompt").notNull(), options: jsonb("options"),
  answer: text("answer").notNull(), explanation: text("explanation"), explanationBn: text("explanation_bn"),
  order: integer("order").notNull(),
});

export const attempts = pgTable("attempts", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  testId: text("test_id").notNull().references(() => tests.id),
  score: real("score"), band: real("band"), feedback: jsonb("feedback"),
  startedAt: timestamp("started_at").notNull().defaultNow(), submittedAt: timestamp("submitted_at"),
});

export const answers = pgTable("answers", {
  id: text("id").primaryKey(),
  attemptId: text("attempt_id").notNull().references(() => attempts.id, { onDelete: "cascade" }),
  questionId: text("question_id").notNull(), value: text("value").notNull(), correct: boolean("correct"),
});

export const vocabTopics = pgTable("vocab_topics", {
  id: text("id").primaryKey(), slug: text("slug").notNull().unique(),
  title: text("title").notNull(), category: text("category").notNull(),
});
export const vocabWords = pgTable("vocab_words", {
  id: text("id").primaryKey(),
  topicId: text("topic_id").notNull().references(() => vocabTopics.id, { onDelete: "cascade" }),
  word: text("word").notNull(), meaning: text("meaning").notNull(),
  meaningBn: text("meaning_bn"), example: text("example"),
});
export const vocabProgress = pgTable("vocab_progress", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  wordId: text("word_id").notNull().references(() => vocabWords.id, { onDelete: "cascade" }),
  ease: real("ease").notNull().default(2.5), intervalDays: integer("interval_days").notNull().default(0),
  dueAt: timestamp("due_at").notNull().defaultNow(),
}, t => [uniqueIndex("vocab_progress_user_word").on(t.userId, t.wordId)]);

export const contributions = pgTable("contributions", {
  id: text("id").primaryKey(),
  authorId: text("author_id").notNull().references(() => users.id),
  kind: text("kind").notNull(), title: text("title").notNull(), payload: jsonb("payload").notNull(),
  status: statusEnum("status").notNull().default("IN_REVIEW"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
