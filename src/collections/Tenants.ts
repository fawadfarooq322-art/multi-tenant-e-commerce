import { isSuperAdmin } from "@/lib/access";
import type { CollectionConfig } from "payload";

export const Tenants: CollectionConfig = {
  slug: "tenants",
  access: {
    create: ({ req }) => isSuperAdmin(req?.user),
    delete: ({ req }) => isSuperAdmin(req?.user),
  },
  admin: {
    useAsTitle: "slug",
    hidden: ({ user }) => !isSuperAdmin(user),
  },
  fields: [
    {
      name: "name",
      required: true,
      type: "text",
      label: "Store Name",
      admin: {
        description: "The name of the store",
      },
    },
    {
      name: "slug",
      required: true,
      unique: true,
      index: true,
      type: "text",
      admin: {
        description:
          "This is the domain of the store (e.g. '[slug].funroad.com')",
      },
      access: {
        update: ({ req }) => isSuperAdmin(req?.user),
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "stripeAccountId",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description:
          "The Stripe account ID for this tenant. Used for payments and subscriptions.",
      },
      access: {
        update: ({ req }) => isSuperAdmin(req?.user),
      },
    },
    {
      name: "stripeDetailsSubmitted",
      type: "checkbox",
      admin: {
        description:
          "You cannot create products until you have submitted your Stripe details",
      },
      access: {
        update: ({ req }) => isSuperAdmin(req?.user),
      },
    },
  ],
};
