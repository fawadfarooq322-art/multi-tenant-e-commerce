export const SORT_OPTIONS = [
  {
    label: "Newest",
    value: "-createdAt",
  },
  {
    label: "Oldest",
    value: "+createdAt",
  },
  {
    label: "Price: Low to High",
    value: "+price",
  },
  {
    label: "Price: High to Low",
    value: "-price",
  },
] as const;
