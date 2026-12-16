import { InboxIcon } from "lucide-react";

interface Props {
  message: string;
}

export function NoResultsFound({ message }: Props) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-y-4 rounded-3xl border border-dashed border-[#d6d4ca] bg-white px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-[#f1f0e9] text-[#53554c]">
        <InboxIcon className="size-5" />
      </span>
      <div>
        <p className="font-semibold text-[#292a24]">{message}</p>
        {message === "No products found" && (
          <p className="mt-1 text-sm text-[#7b7c73]">
            Try a different search or adjust your filters.
          </p>
        )}
      </div>
    </div>
  );
}
