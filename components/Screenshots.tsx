"use client";

import { useState } from "react";
import { AppleIcon, AndroidIcon } from "@/components/PlatformIcons";

const IOS_SCREENS = [
  { label: "Home", src: "/screenshots/ios-home.png" },
  { label: "Dettaglio lista", src: "/screenshots/ios-list.png" },
  { label: "Anteprima rapida", src: "/screenshots/ios-preview.png" },
  { label: "Assistente AI", src: "/screenshots/ios-chat.png" },
  { label: "Profilo", src: "/screenshots/ios-profile.png" },
];

function Phone({ src, label, blurred = false }: { src: string; label: string; blurred?: boolean }) {
  return (
    <div className="flex-shrink-0 w-[230px] snap-center">
      <div className="rounded-[2.4rem] p-[7px] bg-zinc-900 border border-white/15 shadow-2xl shadow-black/50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`Taskly — ${label}`}
          loading="lazy"
          className={`w-full rounded-[2rem] block ${blurred ? "blur-md scale-105" : ""}`}
        />
      </div>
      <p className="text-center text-slate-400 text-sm mt-4">{label}</p>
    </div>
  );
}

export default function Screenshots() {
  const [tab, setTab] = useState<"ios" | "android">("ios");

  return (
    <div>
      {/* Switcher */}
      <div className="flex justify-center mb-10">
        <div className="glass rounded-2xl p-1.5 flex gap-1" role="tablist" aria-label="Piattaforma">
          {(
            [
              { id: "ios", label: "iOS", Icon: AppleIcon },
              { id: "android", label: "Android", Icon: AndroidIcon },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                tab === id ? "bg-blue-500/20 text-blue-200 border border-blue-400/25" : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <div
          className={`flex gap-6 overflow-x-auto snap-x px-6 pb-4 lg:justify-center ${
            tab === "android" ? "pointer-events-none select-none" : ""
          }`}
          style={{ scrollbarWidth: "none" }}
          aria-hidden={tab === "android"}
        >
          {IOS_SCREENS.map((s) => (
            <Phone key={s.src} src={s.src} label={s.label} blurred={tab === "android"} />
          ))}
        </div>

        {tab === "android" && (
          <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-black/80 backdrop-blur-xl">
            <div className="text-center px-6">
              <div className="inline-flex w-14 h-14 rounded-2xl bg-white/10 border border-white/15 items-center justify-center mb-4">
                <AndroidIcon className="w-7 h-7 text-green-400" />
              </div>
              <p className="text-white text-2xl md:text-3xl font-bold mb-2">In arrivo</p>
              <p className="text-slate-400 text-sm max-w-xs mx-auto">
                La versione Android di Taskly è in lavorazione. Gli screenshot arriveranno con il rilascio.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
