import { useEffect, useState } from "react";

import { cn } from "../../lib/cn";

const navItems = [
  { label: "Dashboard", path: "dashboard" },
  { label: "History", path: "history" },
  { label: "Settings", path: "settings" },
];

export function Sidebar() {
  const [activePage, setActivePage] = useState(
    window.location.hash.replace("#", "") || "dashboard",
  );

  useEffect(() => {
    const onHashChange = () =>
      setActivePage(window.location.hash.replace("#", "") || "dashboard");

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const brand = (
    <div className="flex items-center gap-3">
      <svg
        aria-hidden="true"
        className="h-11 w-11 shrink-0 drop-shadow-sm lg:h-12 lg:w-12"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="200" height="200" rx="40" fill="#4F46E5" />
        <path
          d="M100 50V100L130 115"
          stroke="white"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="100"
          cy="100"
          r="70"
          stroke="white"
          strokeWidth="12"
          strokeOpacity="0.2"
        />
      </svg>
      <div className="min-w-0">
        <p className="text-[19px] font-semibold leading-6 text-on-surface">
          Time Tracker
        </p>
        <p className="text-body-sm font-medium text-on-surface-variant">
          Productivity Suite
        </p>
      </div>
    </div>
  );

  const navigation = (
    <nav className="flex gap-2 overflow-x-auto lg:block lg:space-y-2 lg:overflow-visible">
      {navItems.map((item) => (
        <button
          key={item.path}
          type="button"
          onClick={() => {
            window.location.hash = item.path;
          }}
          className={cn(
            "shrink-0 rounded-md px-3 py-2 text-left text-body-base transition-colors lg:w-full",
            activePage === item.path
              ? "bg-primary/10 font-medium text-primary"
              : "text-on-surface-variant hover:bg-surface-container-low",
          )}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-outline-variant bg-surface-container-lowest/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-4 pb-3">
          {brand}
        </div>
        <div className="h-px bg-outline-variant/70" />
        <div className="mt-3">{navigation}</div>
      </header>

      <aside className="sticky top-0 hidden h-screen w-sidebar shrink-0 flex-col border-r border-outline-variant bg-surface-container-lowest p-6 lg:flex">
        <div className="mb-6 pb-6">
          {brand}
          <div className="mt-6 h-px bg-outline-variant/70" />
        </div>

        {navigation}
      </aside>
    </>
  );
}
