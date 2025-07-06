import type { CollectionConfig } from "payload";

export const Tenants: CollectionConfig = {
  slug: "tenants",
  admin: {
    useAsTitle: "slug",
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
    },
    {
      name: "stripeDetailsSubmitted",
      type: "checkbox",
      admin: {
        readOnly: true,
        description:
          "You cannot create products until you have submitted your Stripe details",
      },
    },
  ],
};
