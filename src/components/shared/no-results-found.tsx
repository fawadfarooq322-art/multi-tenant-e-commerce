import { InboxIcon } from "lucide-react";

interface Props {
  message: string;
}

export function NoResultsFound({ message }: Props) {
  return (
    <div className="border border-black border-dashed flex items-center justify-center p-8 flex-col gap-y-4 bg-white w-full rounded-lg">
      <InboxIcon />
      <p className="font-medium">{message}</p>
    </div>
  );
}
