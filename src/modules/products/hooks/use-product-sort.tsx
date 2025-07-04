import { useQueryStates } from "nuqs";
import { createLoader, parseAsStringLiteral } from "nuqs/server";

import { SORT_OPTIONS } from "../constants";

const params = {
  sort: parseAsStringLiteral(SORT_OPTIONS.map((option) => option.value))
    .withDefault(SORT_OPTIONS[0].value)
    .withOptions({
      clearOnDefault: true,
    }),
};

export function useProductSortOptions() {
  return useQueryStates(params);
}

export const loadProductSortOptions = createLoader(params);
