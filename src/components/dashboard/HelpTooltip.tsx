"use client";

import { CircleHelp } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

interface HelpTooltipProps {
  text: string;
  subjectLabel: string;
  className?: string;
  /** Anclaje horizontal del globo respecto al botón `?`. */
  popoverAlign?: "left" | "right";
}

export function HelpTooltip({
  text,
  subjectLabel,
  className = "absolute right-1.5 top-1.5 z-10",
  popoverAlign = "right",
}: HelpTooltipProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tooltipId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  return (
    <div ref={rootRef} className={className}>
      <button
        type="button"
        className="inline-flex touch-manipulation rounded-full p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700 active:bg-neutral-200"
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        aria-label={`Información sobre ${subjectLabel}`}
        onClick={() => setOpen((current) => !current)}
      >
        <CircleHelp className="h-4 w-4 shrink-0" aria-hidden />
      </button>
      <div
        id={tooltipId}
        role="tooltip"
        aria-hidden={!open}
        className={`pointer-events-none absolute bottom-full z-30 mb-2 w-56 rounded-md bg-neutral-900 px-2.5 py-2 text-xs font-normal leading-snug text-white shadow-lg transition-opacity ${
          popoverAlign === "left" ? "left-0" : "right-0"
        } ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0 [@media(hover:hover)]:group-hover/card:visible [@media(hover:hover)]:group-hover/card:opacity-100"
        }`}
      >
        {text}
      </div>
    </div>
  );
}