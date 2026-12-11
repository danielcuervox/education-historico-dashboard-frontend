import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-10 text-center">
      <div className="mb-3 rounded-full bg-white p-3 text-neutral-400 shadow-sm">
        <Inbox className="h-6 w-6" aria-hidden />
      </div>
      <h3 className="text-sm font-semibold text-black">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-neutral-500">{description}</p>
    </div>
  );
}