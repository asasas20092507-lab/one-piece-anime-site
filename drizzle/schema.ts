import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, date } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Anime table
export const anime = mysqlTable("anime", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  posterUrl: varchar("posterUrl", { length: 512 }),
  genres: text("genres"), // JSON array stored as string
  studio: varchar("studio", { length: 255 }),
  rating: decimal("rating", { precision: 3, scale: 2 }),
  status: mysqlEnum("status", ["ongoing", "completed", "upcoming"]).default("upcoming"),
  year: int("year"),
  totalEpisodes: int("totalEpisodes"),
  nextEpisodeDate: timestamp("nextEpisodeDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Anime = typeof anime.$inferSelect;
export type InsertAnime = typeof anime.$inferInsert;

// Manga table
export const manga = mysqlTable("manga", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  posterUrl: varchar("posterUrl", { length: 512 }),
  genres: text("genres"), // JSON array stored as string
  author: varchar("author", { length: 255 }),
  rating: decimal("rating", { precision: 3, scale: 2 }),
  status: mysqlEnum("status", ["ongoing", "completed", "hiatus"]).default("ongoing"),
  totalChapters: int("totalChapters"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Manga = typeof manga.$inferSelect;
export type InsertManga = typeof manga.$inferInsert;

// Episodes table
export const episodes = mysqlTable("episodes", {
  id: int("id").autoincrement().primaryKey(),
  animeId: int("animeId").notNull(),
  episodeNumber: int("episodeNumber").notNull(),
  title: varchar("title", { length: 255 }),
  description: text("description"),
  airDate: date("airDate"),
  nextEpisodeDate: timestamp("nextEpisodeDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Episode = typeof episodes.$inferSelect;
export type InsertEpisode = typeof episodes.$inferInsert;

// Video sources table (for different dubbing/subtitle options)
export const videoSources = mysqlTable("videoSources", {
  id: int("id").autoincrement().primaryKey(),
  episodeId: int("episodeId").notNull(),
  sourceName: mysqlEnum("sourceName", ["AniDUB", "AniLibria", "Crunchyroll"]).notNull(),
  videoUrl: varchar("videoUrl", { length: 512 }).notNull(),
  subtitleUrl: varchar("subtitleUrl", { length: 512 }),
  language: varchar("language", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type VideoSource = typeof videoSources.$inferSelect;
export type InsertVideoSource = typeof videoSources.$inferInsert;

// Chapters table
export const chapters = mysqlTable("chapters", {
  id: int("id").autoincrement().primaryKey(),
  mangaId: int("mangaId").notNull(),
  chapterNumber: int("chapterNumber").notNull(),
  title: varchar("title", { length: 255 }),
  releaseDate: date("releaseDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Chapter = typeof chapters.$inferSelect;
export type InsertChapter = typeof chapters.$inferInsert;

// Manga pages table
export const mangaPages = mysqlTable("mangaPages", {
  id: int("id").autoincrement().primaryKey(),
  chapterId: int("chapterId").notNull(),
  pageNumber: int("pageNumber").notNull(),
  imageUrl: varchar("imageUrl", { length: 512 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MangaPage = typeof mangaPages.$inferSelect;
export type InsertMangaPage = typeof mangaPages.$inferInsert;

// User watchlist table
export const userWatchlist = mysqlTable("userWatchlist", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  animeId: int("animeId").notNull(),
  lastWatchedEpisode: int("lastWatchedEpisode").default(0),
  addedAt: timestamp("addedAt").defaultNow().notNull(),
});

export type UserWatchlist = typeof userWatchlist.$inferSelect;
export type InsertUserWatchlist = typeof userWatchlist.$inferInsert;

// User reading history table
export const userReadingHistory = mysqlTable("userReadingHistory", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  mangaId: int("mangaId").notNull(),
  lastReadChapter: int("lastReadChapter").default(0),
  lastReadPage: int("lastReadPage").default(0),
  addedAt: timestamp("addedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserReadingHistory = typeof userReadingHistory.$inferSelect;
export type InsertUserReadingHistory = typeof userReadingHistory.$inferInsert;