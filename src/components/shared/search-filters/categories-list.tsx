import { Category } from "@/payload-types";

interface CategoriesListProps {
  categories: Category[];
}

export function CategoriesList({ categories }: CategoriesListProps) {
  return <div>{JSON.stringify(categories, null, 2)}</div>;
}