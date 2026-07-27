import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

// Helper to ensure user is admin
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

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

  // ============ SERVICES ============
  services: router({
    list: publicProcedure.query(async () => {
      return db.getAllServices();
    }),
    
    getById: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getServiceById(input);
    }),

    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        icon: z.string().optional(),
        displayOrder: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createService(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        displayOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateService(id, data);
      }),

    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        return db.deleteService(input);
      }),
  }),

  // ============ PORTFOLIO ============
  portfolio: router({
    list: publicProcedure.query(async () => {
      return db.getAllPortfolioItems();
    }),

    getById: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getPortfolioItemById(input);
    }),

    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        category: z.string().optional(),
        thumbnail: z.string().optional(),
        images: z.string().optional(), // JSON string
        beforeAfterImages: z.string().optional(), // JSON string
        caseStudyUrl: z.string().optional(),
        videoUrl: z.string().optional(),
        technologies: z.string().optional(),
        displayOrder: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createPortfolioItem(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        category: z.string().optional(),
        thumbnail: z.string().optional(),
        images: z.string().optional(),
        beforeAfterImages: z.string().optional(),
        caseStudyUrl: z.string().optional(),
        videoUrl: z.string().optional(),
        technologies: z.string().optional(),
        displayOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updatePortfolioItem(id, data);
      }),

    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        return db.deletePortfolioItem(input);
      }),
  }),

  // ============ BLOG ============
  blog: router({
    listPublished: publicProcedure.query(async () => {
      return db.getAllPublishedBlogPosts();
    }),

    listAll: adminProcedure.query(async () => {
      return db.getAllBlogPosts();
    }),

    getById: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getBlogPostById(input);
    }),

    getBySlug: publicProcedure.input(z.string()).query(async ({ input }) => {
      return db.getBlogPostBySlug(input);
    }),

    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        slug: z.string().min(1),
        excerpt: z.string().optional(),
        content: z.string().optional(),
        featuredImage: z.string().optional(),
        category: z.string().optional(),
        isPublished: z.boolean().optional(),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createBlogPost(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        slug: z.string().optional(),
        excerpt: z.string().optional(),
        content: z.string().optional(),
        featuredImage: z.string().optional(),
        category: z.string().optional(),
        isPublished: z.boolean().optional(),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateBlogPost(id, data);
      }),

    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        return db.deleteBlogPost(input);
      }),
  }),

  // ============ CONTACT ============
  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        company: z.string().optional(),
        subject: z.string().min(1),
        message: z.string().min(1),
        serviceInterest: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.createContactSubmission(input);
        // TODO: Send email notification to owner
        return { success: true }
      }),

    list: adminProcedure.query(async () => {
      return db.getAllContactSubmissions();
    }),

    getById: adminProcedure.input(z.number()).query(async ({ input }) => {
      return db.getContactSubmissionById(input);
    }),

    markAsRead: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        return db.markContactSubmissionAsRead(input);
      }),

    archive: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        return db.archiveContactSubmission(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
