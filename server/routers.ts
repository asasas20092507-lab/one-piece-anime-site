import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Anime procedures
  anime: router({
    list: publicProcedure
      .input(z.object({ limit: z.number().default(20), offset: z.number().default(0) }))
      .query(async ({ input }) => {
        return db.getAnimeList(input.limit, input.offset);
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        const animeData = await db.getAnimeById(input);
        if (!animeData) throw new TRPCError({ code: "NOT_FOUND" });
        return animeData;
      }),

    search: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.searchAnime(input);
      }),

    create: protectedProcedure
      .input(z.object({
        title: z.string(),
        description: z.string().optional(),
        posterUrl: z.string().optional(),
        genres: z.string().optional(),
        studio: z.string().optional(),
        rating: z.string().optional(),
        status: z.enum(["ongoing", "completed", "upcoming"]).optional(),
        year: z.number().optional(),
        totalEpisodes: z.number().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN" });
        }
        return db.createAnime(input);
      }),
  }),

  // Manga procedures
  manga: router({
    list: publicProcedure
      .input(z.object({ limit: z.number().default(20), offset: z.number().default(0) }))
      .query(async ({ input }) => {
        return db.getMangaList(input.limit, input.offset);
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        const mangaData = await db.getMangaById(input);
        if (!mangaData) throw new TRPCError({ code: "NOT_FOUND" });
        return mangaData;
      }),
  }),

  // Episode procedures
  episodes: router({
    getByAnimeId: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getEpisodesByAnimeId(input);
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        const episode = await db.getEpisodeById(input);
        if (!episode) throw new TRPCError({ code: "NOT_FOUND" });
        return episode;
      }),
  }),

  // Video source procedures
  videoSources: router({
    getByEpisodeId: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getVideoSourcesByEpisodeId(input);
      }),
  }),

  // Chapter procedures
  chapters: router({
    getByMangaId: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getChaptersByMangaId(input);
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        const chapter = await db.getChapterById(input);
        if (!chapter) throw new TRPCError({ code: "NOT_FOUND" });
        return chapter;
      }),
  }),

  // Manga page procedures
  mangaPages: router({
    getByChapterId: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getMangaPagesByChapterId(input);
      }),
  }),

  // Watchlist procedures
  watchlist: router({
    add: protectedProcedure
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
        return db.addToWatchlist(ctx.user.id, input);
      }),

    remove: protectedProcedure
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
        return db.removeFromWatchlist(ctx.user.id, input);
      }),

    getByUser: protectedProcedure
      .query(async ({ ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
        return db.getUserWatchlist(ctx.user.id);
      }),
  }),

  // Reading history procedures
  readingHistory: router({
    add: protectedProcedure
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
        return db.addToReadingHistory(ctx.user.id, input);
      }),

    getByUser: protectedProcedure
      .query(async ({ ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
        return db.getUserReadingHistory(ctx.user.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
