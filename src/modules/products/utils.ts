import { Media, Product, Review, Tenant } from "@/payload-types";
import { PaginatedDocs } from "payload";

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatProductsData(products: PaginatedDocs<Product>) {
  return {
    ...products,
    docs: products.docs.map((product) => {
      const reviews = (product.reviews.docs || []) as Review[];

      const reviewCount = reviews.length;

      const averageRating =
        reviews?.length > 0
          ? reviews.reduce((acc, review) => acc + review.rating, 0) /
            reviewCount
          : 0;

      return {
        ...product,
        image: product.image as Media | null,
        tenant: product.tenant as Tenant & { image: Media | null },
        reviewCount,
        reviewRating: averageRating,
      };
    }),
  };
}
