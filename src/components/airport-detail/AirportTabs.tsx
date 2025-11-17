"use client";

import { useState } from "react";

export default function AirportTabs({
  tabs,
}: {
  tabs: { id: string; label: string; content: React.ReactNode }[];
}) {
  const [active, setActive] = useState(tabs[0].id);

  return (
    <div className="flex flex-col items-center mb-6">

      <div className="flex bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-white/20">
        {tabs.map((tab) => {
          const isActive = active === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={
                `px-6 py-2 text-sm font-semibold transition-all ` +
                (isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-200 hover:bg-white/10")
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Contenido */}
      <div className="w-full mt-6">
        {tabs.find((t) => t.id === active)?.content}
      </div>
    </div>
  );
}
