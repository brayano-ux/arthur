import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { createPreRegistration, createContactMessage, getPublishedArticles, getInternalArticles, getAllCirculars, getSchoolReportsByEmail } from "./db";
import { notifyOwner } from "./_core/notification";
import { storagePut } from "./storage";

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

  // Pre-registration procedure
  preRegistration: router({
    submit: publicProcedure
      .input(z.object({
        studentFirstName: z.string().min(1),
        studentLastName: z.string().min(1),
        dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        parentFirstName: z.string().min(1),
        parentLastName: z.string().min(1),
        parentEmail: z.string().email(),
        parentPhone: z.string().min(1),
        cycle: z.enum(["maternelle", "primaire", "secondaire"]),
        currentLevel: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        try {
          const result = await createPreRegistration({
            ...input,
            status: "pending",
          });

          // Send notification email to admin
          await notifyOwner({
            title: "Nouvelle pré-inscription COSBA",
            content: `${input.studentFirstName} ${input.studentLastName} (${input.cycle}) - Parent: ${input.parentFirstName} ${input.parentLastName} (${input.parentEmail})`,
          });

          return {
            success: true,
            message: "Pré-inscription soumise avec succès. Nous vous contacterons bientôt.",
          };
        } catch (error) {
          console.error("Pre-registration error:", error);
          throw new Error("Erreur lors de la soumission. Veuillez réessayer.");
        }
      }),
  }),

  // Contact message procedure
  contact: router({
    submit: publicProcedure
      .input(z.object({
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        subject: z.string().min(1),
        message: z.string().min(10),
      }))
      .mutation(async ({ input }) => {
        try {
          await createContactMessage({
            ...input,
            status: "new",
          });

          // Send notification email to admin
          await notifyOwner({
            title: `Nouveau message de contact: ${input.subject}`,
            content: `De: ${input.firstName} ${input.lastName} (${input.email})\n\n${input.message}`,
          });

          return {
            success: true,
            message: "Votre message a été envoyé avec succès. Nous vous répondrons bientôt.",
          };
        } catch (error) {
          console.error("Contact message error:", error);
          throw new Error("Erreur lors de l'envoi du message. Veuillez réessayer.");
        }
      }),
  }),

  // Articles and news
  articles: router({
    list: publicProcedure
      .input(z.object({
        limit: z.number().default(20),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        return await getPublishedArticles(input.limit, input.offset);
      }),

    internal: protectedProcedure
      .input(z.object({
        limit: z.number().default(20),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        return await getInternalArticles(input.limit, input.offset);
      }),
  }),

  // Family space - circulars and documents
  family: router({
    circulars: protectedProcedure
      .input(z.object({
        limit: z.number().default(20),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        return await getAllCirculars(input.limit, input.offset);
      }),

    schoolReports: protectedProcedure
      .query(async ({ ctx }) => {
        if (!ctx.user?.email) {
          throw new Error("Email not found in user context");
        }
        return await getSchoolReportsByEmail(ctx.user.email);
      }),
  }),
});

export type AppRouter = typeof appRouter;
