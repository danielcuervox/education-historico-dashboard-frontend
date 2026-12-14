"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { DASHBOARD_SECTION_IDS } from "@/lib/dashboard/section-ids";
import type { DashboardView } from "./DashboardViewTabs";

interface DashboardFloatingNavProps {
  activeView: DashboardView;
  onViewChange: (view: DashboardView) => void;
}

const NAV_GROUPS = [
  {
    view: "education" as const,
    title: "Education",
    items: [{ label: "Milán", sectionId: DASHBOARD_SECTION_IDS.educationMilan }],
  },
  {
    view: "ortopalma" as const,
    title: "Ortopalma",
    items: [
      {
        label: "Google Analytics",
        sectionId: DASHBOARD_SECTION_IDS.ortopalmaGa4,
      },
      {
        label: "Notez-Nous",
        sectionId: DASHBOARD_SECTION_IDS.ortopalmaNotez,
      },
    ],
  },
] as const;

function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function DashboardFloatingNav({
  activeView,
  onViewChange,
}: DashboardFloatingNavProps) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [navExpanded, setNavExpanded] = useState(true);
  const pendingScrollRef = useRef<string | null>(null);

  const navigate = useCallback(
    (view: DashboardView, sectionId: string) => {
      setOpen(false);
      if (activeView === view) {
        scrollToSection(sectionId);
        return;
      }
      pendingScrollRef.current = sectionId;
      onViewChange(view);
    },
    [activeView, onViewChange],
  );

  useEffect(() => {
    const sectionId = pendingScrollRef.current;
    if (!sectionId) {
      return;
    }
    const timer = window.setTimeout(() => {
      scrollToSection(sectionId);
      pendingScrollRef.current = null;
    }, 50);
    return () => window.clearTimeout(timer);
  }, [activeView]);

  useEffect(() => {
    if (!open) {
      return;
    }
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-3 right-3 z-[99999] flex flex-col-reverse items-end gap-2 sm:bottom-4 sm:right-4"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-haspopup="menu"
        aria-label={
          open ? "Cerrar menú del dashboard" : "Abrir menú del dashboard"
        }
        onClick={() => setOpen((value) => !value)}
        className="flex h-[52px] w-[52px] items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-black shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition hover:shadow-[0_6px_18px_rgba(0,0,0,0.3)]"
      >
        <Image
          src="/susana-palma-icon.png"
          alt=""
          width={52}
          height={52}
          className="h-full w-full object-cover"
          aria-hidden
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Menú del dashboard"
          className="mb-1 w-[min(100vw-1.5rem,17.5rem)] overflow-hidden rounded-2xl border border-neutral-200 bg-white py-1.5 text-black shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
        >
          <button
            type="button"
            className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm font-medium transition hover:bg-neutral-100"
            aria-expanded={navExpanded}
            onClick={() => setNavExpanded((value) => !value)}
          >
            <span>Navegación</span>
            <ChevronRight
              className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform ${
                navExpanded ? "rotate-90" : ""
              }`}
              aria-hidden
            />
          </button>

          {navExpanded ? (
            <ul className="border-t border-neutral-100 pb-1">
              {NAV_GROUPS.map((group) => (
                <li key={group.view}>
                  <p className="px-4 pt-2 pb-0.5 text-xs font-medium text-neutral-500">
                    {group.title}
                  </p>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.sectionId}>
                        <button
                          type="button"
                          role="menuitem"
                          className="flex w-full items-center gap-1.5 py-2 pr-4 pl-7 text-left text-sm text-neutral-800 transition hover:bg-neutral-100"
                          onClick={() => navigate(group.view, item.sectionId)}
                        >
                          <span
                            className="text-neutral-400"
                            aria-hidden
                          >
                            ›
                          </span>
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}