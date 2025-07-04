import { Checkbox } from "@/components/ui/checkbox";
import { DEFAULT_LIMIT } from "@/constants";
import { useTRPC } from "@/trpc/client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2Icon } from "lucide-react";

interface TagsFilterProps {
  selectedTags: string[];
  onChange: (tags: string[]) => void;
}

export function TagsFilter({ selectedTags, onChange }: TagsFilterProps) {
  const trpc = useTRPC();

  const {
    data: tags,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery(
    trpc.tags.getMany.infiniteQueryOptions(
      {
        limit: DEFAULT_LIMIT,
      },
      {
        getNextPageParam: (lastPage) =>
          lastPage.hasNextPage ? lastPage.nextPage : undefined,
      }
    )
  );

  const flattenedTags = tags?.pages.flatMap((page) => page.docs);

  const handleTagChange = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      onChange(selectedTags.filter((id) => id !== tagId));
    } else {
      onChange([...selectedTags, tagId]);
    }
  };

  return (
    <div className="flex flex-col gap-y-2 mt-2">
      {isLoading ? (
        <div className="flex items-center justify-center p-4">
          <Loader2Icon className="w-4 h-4 animate-spin" />
        </div>
      ) : (
        flattenedTags?.map((tag) => (
          <div
            key={tag.id}
            className="flex items-center justify-between cursor-pointer"
            onClick={() => handleTagChange(tag.id)}
          >
            <p className="font-medium text-sm">{tag.name}</p>
            <Checkbox
              checked={selectedTags.includes(tag.id)}
              onCheckedChange={() => handleTagChange(tag.id)}
            />
          </div>
        ))
      )}

      {hasNextPage && (
        <button
          type="button"
          className="text-sm flex justify-center w-full hover:underline cursor-pointer disabled:cursor-not-allowed"
          disabled={isFetchingNextPage}
          onClick={() => fetchNextPage()}
        >
          {isFetchingNextPage ? (
            <Loader2Icon className="w-4 h-4 animate-spin" />
          ) : (
            "Load more"
          )}
        </button>
      )}
    </div>
  );
}
