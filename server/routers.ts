import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { createFamily, getFamilyByToken, listFamilies, updateFamily, updateFamilyResponse } from "./db";
import { nanoid } from "nanoid";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  families: router({
    byToken: publicProcedure
      .input(z.object({ token: z.string().min(6).max(120) }))
      .query(async ({ input }) => {
        const family = await getFamilyByToken(input.token);
        if (!family) return null;
        return { familyName: family.familyName, status: family.status, guestNames: family.guestNames };
      }),
    submitResponse: publicProcedure
      .input(z.object({ token: z.string().min(6).max(120), status: z.enum(["confirmed", "declined"]), guestNames: z.string().max(2000).nullable() }))
      .mutation(async ({ input }) => {
        const family = await getFamilyByToken(input.token);
        if (!family) throw new Error("Convite familiar não encontrado");
        return updateFamilyResponse(input.token, input.status, input.guestNames);
      }),
    adminList: adminProcedure.query(async () => listFamilies()),
    adminCreate: adminProcedure
      .input(z.object({ familyName: z.string().min(2).max(180) }))
      .mutation(async ({ input }) => {
        const inviteToken = nanoid(14);
        return createFamily({ familyName: input.familyName, inviteToken, status: "pending" });
      }),
    adminUpdate: adminProcedure
      .input(z.object({ id: z.number().int().positive(), familyName: z.string().min(2).max(180), inviteToken: z.string().min(6).max(120) }))
      .mutation(async ({ input }) => updateFamily(input.id, { familyName: input.familyName, inviteToken: input.inviteToken })),
  }),
});

export type AppRouter = typeof appRouter;
