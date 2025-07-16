import { LoaderIcon } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="border border-black border-dashed flex items-center justify-center p-8 flex-col gap-y-4 bg-white w-full rounded-lg">
      <LoaderIcon className="text-muted-foreground animate-spin" />
    </div>
  );
}
