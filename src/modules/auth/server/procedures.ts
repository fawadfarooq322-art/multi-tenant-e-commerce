import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { TRPCError } from "@trpc/server";

import { loginSchema, registerSchema } from "../schemas";
import { setAuthCookie } from "../utils";

import { headers as getHeaders } from "next/headers";
import { stripe } from "@/integrations/stripe/stripe.server";
import { randomUUID } from "crypto";
import { buyerRegisterSchema } from "../schemas";

export const authRouter = createTRPCRouter({
  register: baseProcedure
    .input(registerSchema)
    .mutation(async ({ ctx, input }) => {
      const { email, password, username } = input;

      let existingUser = await ctx.db.find({
        collection: "users",
        where: {
          username: {
            equals: username,
          },
        },
      });

      if (existingUser.docs.length > 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Username already exists",
        });
      }

      existingUser = await ctx.db.find({
        collection: "users",
        where: {
          email: {
            equals: email,
          },
        },
      });

      if (existingUser.docs.length > 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Email already exists",
        });
      }

      const stripeAccount = await stripe.accounts.create({});

      if (!stripeAccount.id) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create Stripe account",
        });
      }

      const tenant = await ctx.db.create({
        collection: "tenants",
        data: {
          name: username,
          slug: username,
          stripeAccountId: stripeAccount.id,
        },
      });

      await ctx.db.create({
        collection: "users",
        data: {
          username,
          email,
          password, // Password is automatically hashed by Payload
          tenants: [{ tenant: tenant.id }],
        },
      });

      const data = await ctx.db.login({
        collection: "users",
        data: {
          email,
          password,
        },
      });

      if (!data.token) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid email or password",
        });
      }

      await setAuthCookie({
        prefix: ctx.db.config.cookiePrefix,
        value: data.token,
      });

      return data;
    }),

  registerBuyer: baseProcedure
    .input(buyerRegisterSchema)
    .mutation(async ({ ctx, input }) => {
      const { email, password } = input;

      const existingUser = await ctx.db.find({
        collection: "users",
        limit: 1,
        where: {
          email: {
            equals: email,
          },
        },
      });

      if (existingUser.docs.length > 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Email already exists",
        });
      }

      await ctx.db.create({
        collection: "users",
        data: {
          username: `buyer-${randomUUID()}`,
          email,
          password,
        },
      });

      const data = await ctx.db.login({
        collection: "users",
        data: {
          email,
          password,
        },
      });

      if (!data.token) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Could not sign in with the new account",
        });
      }

      await setAuthCookie({
        prefix: ctx.db.config.cookiePrefix,
        value: data.token,
      });

      return data;
    }),

  login: baseProcedure.input(loginSchema).mutation(async ({ ctx, input }) => {
    const { email, password } = input;

    const data = await ctx.db.login({
      collection: "users",
      data: {
        email,
        password,
      },
    });

    if (!data.token) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Invalid email or password",
      });
    }

    await setAuthCookie({
      prefix: ctx.db.config.cookiePrefix,
      value: data.token,
    });

    return data;
  }),

  session: baseProcedure.query(async ({ ctx }) => {
    const headers = await getHeaders();
    const session = await ctx.db.auth({ headers });

    return session;
  }),
});
