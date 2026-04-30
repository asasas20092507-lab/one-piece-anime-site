import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, anime, InsertAnime, manga, InsertManga, episodes, InsertEpisode, videoSources, chapters, mangaPages, userWatchlist, userReadingHistory } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Anime queries
export async function getAnimeList(limit: number = 20, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(anime).limit(limit).offset(offset);
}

export async function getAnimeById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(anime).where(eq(anime.id, id)).limit(1);
  return result[0];
}

export async function searchAnime(query: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(anime).where(
    query ? undefined : undefined
  ).limit(20);
}

export async function createAnime(data: InsertAnime) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(anime).values(data);
  return result;
}

// Manga queries
export async function getMangaList(limit: number = 20, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(manga).limit(limit).offset(offset);
}

export async function getMangaById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(manga).where(eq(manga.id, id)).limit(1);
  return result[0];
}

// Episode queries
export async function getEpisodesByAnimeId(animeId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(episodes).where(eq(episodes.animeId, animeId));
}

export async function getEpisodeById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(episodes).where(eq(episodes.id, id)).limit(1);
  return result[0];
}

// Video source queries
export async function getVideoSourcesByEpisodeId(episodeId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(videoSources).where(eq(videoSources.episodeId, episodeId));
}

// Chapter queries
export async function getChaptersByMangaId(mangaId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(chapters).where(eq(chapters.mangaId, mangaId));
}

export async function getChapterById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(chapters).where(eq(chapters.id, id)).limit(1);
  return result[0];
}

// Manga page queries
export async function getMangaPagesByChapterId(chapterId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(mangaPages).where(eq(mangaPages.chapterId, chapterId));
}

// Watchlist queries
export async function addToWatchlist(userId: number, animeId: number) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(userWatchlist).values({ userId, animeId });
}

export async function removeFromWatchlist(userId: number, animeId: number) {
  const db = await getDb();
  if (!db) return undefined;
  return db.delete(userWatchlist).where(
    and(eq(userWatchlist.userId, userId), eq(userWatchlist.animeId, animeId))
  );
}

export async function getUserWatchlist(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userWatchlist).where(eq(userWatchlist.userId, userId));
}

// Reading history queries
export async function addToReadingHistory(userId: number, mangaId: number) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(userReadingHistory).values({ userId, mangaId });
}

export async function getUserReadingHistory(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userReadingHistory).where(eq(userReadingHistory.userId, userId));
}
