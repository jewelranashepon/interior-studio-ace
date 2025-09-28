"use client";
import * as React from "react";
import { Search, ChevronRight } from "lucide-react";

type ServiceSidebarProps = {
  title?: string;
  items?: string[];
  onSelect?: (item: string) => void;
  onSearch?: (query: string) => void;
  className?: string;
};

const DEFAULT_ITEMS = [
  "Architectural Design",
  "Home Interior",
  "Office Interior",
  "Healthcare Interior",
  "Shop Interior",
  "Religious Interior",
  "Industrial Interior",
  "Exterior Design",
];

export default function ServiceSidebar({
  title = "Our Services",
  items = DEFAULT_ITEMS,
  onSelect,
  onSearch,
  className = "",
}: ServiceSidebarProps) {
  const [q, setQ] = React.useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (query) onSearch?.(query);
  }

  return (
    <aside
      className={`w-full max-w-sm ${className}`}
      aria-labelledby="service-sidebar-title"
    >
      {/* Title */}
      <h2
        id="service-sidebar-title"
        className="mb-3 text-lg font-semibold tracking-wide text-slate-200"
      >
        {title}
      </h2>

      {/* Card */}
      <div className="overflow-hidden rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.3)]">
        {/* Search */}
        <form
          onSubmit={handleSubmit}
          role="search"
          aria-label="Service keyword search"
          className="border-b border-slate-700 bg-gradient-to-r from-slate-800 to-slate-900/80 p-3"
        >
          <div className="flex items-center rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 shadow-inner focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 transition">
            <Search className="mr-2 h-4 w-4 text-slate-400" aria-hidden />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Keyword search"
              aria-label="Search keywords"
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-400 outline-none"
            />
            <button
              type="submit"
              className="ml-2 inline-flex items-center rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 shadow hover:bg-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 border border-slate-600 transition-all"
            >
              Go
            </button>
          </div>
        </form>

        {/* List */}
        <nav aria-label="Service categories">
          <ul className="divide-y divide-slate-700">
            {items.map((item) => (
              <li key={item}>
                <button
                  onClick={() => onSelect?.(item)}
                  className="
                    group flex w-full items-center justify-between
                    px-4 py-3 text-left text-[13px] font-medium
                    bg-gradient-to-r from-transparent to-transparent hover:from-slate-800 hover:to-slate-700
                    text-slate-300 hover:text-white
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500
                    transition-all duration-200
                  "
                >
                  <span className="truncate">{item}</span>
                  <ChevronRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-amber-400" />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Subtle footer accent */}
        <div className="h-1 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700" />
      </div>
    </aside>
  );
}