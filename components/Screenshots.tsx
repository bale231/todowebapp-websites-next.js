"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AppleIcon, AndroidIcon } from "@/components/PlatformIcons";

type Screen = { label: string; image?: string; video?: string };

const shot = (label: string, name: string): Screen => ({ label, image: `/screenshots/ios-${name}.jpg` });
const clip = (label: string, name: string): Screen => ({ label, video: `/clips/${name}.mp4`, image: `/clips/${name}.jpg` });

/** Un'unica fila: schermate e animazioni alternate. */
const SCREENS: Screen[] = [
  clip("Il saluto del giorno", "greeting"),
  shot("Home", "home"),
  clip("Guida interattiva", "tour"),
  clip("Spunta i ToDo", "toggle"),
  clip("Tieni premuta una lista", "preview"),
  clip("Assistente vocale", "voice"),
  clip("Chiedi all'assistente", "chat"),
  shot("Condividi una lista", "share"),
  shot("Amici", "friends"),
  shot("Notifiche", "notifications"),
  shot("Nuova lista", "form"),
  clip("Tema chiaro e scuro", "theme"),
  shot("Archivio", "archive"),
  shot("Profilo", "profile"),
];

/** Pixel al secondo dello scorrimento automatico. */
const SPEED = 38;
/** Oltre questo spostamento è un trascinamento, non un clic. */
const DRAG_THRESHOLD = 6;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Media({ screen, eager = false }: { screen: Screen; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  // Le clip girano solo quando si vedono: sono tante, e ripetute nella fila.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let pause: ReturnType<typeof setTimeout>;
    let visible = false;
    const play = () => video.play().catch(() => {});
    const onEnded = () => {
      pause = setTimeout(() => {
        video.currentTime = 0;
        if (visible) play();
      }, 1400);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else video.pause();
    });
    video.addEventListener("ended", onEnded);
    observer.observe(video);
    return () => {
      clearTimeout(pause);
      observer.disconnect();
      video.removeEventListener("ended", onEnded);
    };
  }, []);

  if (screen.video) {
    return (
      <video
        ref={ref}
        src={screen.video}
        poster={screen.image}
        muted
        playsInline
        preload={eager ? "auto" : "none"}
        className="w-full h-full object-cover block pointer-events-none"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={screen.image}
      alt=""
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      className="w-full h-full object-cover block pointer-events-none"
    />
  );
}

function Phone({ screen, eager, blurred = false }: { screen: Screen; eager?: boolean; blurred?: boolean }) {
  return (
    <div className="relative rounded-[2.4rem] p-[7px] bg-zinc-900 border border-white/15 shadow-2xl shadow-black/50">
      {screen.video && (
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap rounded-full bg-slate-900/70 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-white">
          Animazione
        </span>
      )}
      <div className="relative overflow-hidden rounded-[2rem] aspect-[1206/2622] bg-[#f5f3ef]">
        <div className={`w-full h-full ${blurred ? "blur-md scale-105" : ""}`}>
          <Media screen={screen} eager={eager} />
        </div>
        {/* Gli screenshot non hanno l'isola, le clip sì. */}
        {!screen.video && (
          <span className="absolute top-[1.6%] left-1/2 -translate-x-1/2 w-[31%] h-[3.9%] rounded-full bg-black" />
        )}
      </div>
    </div>
  );
}

/** Ingrandimento: lo schermo parte da dove si è cliccato e ci ritorna. */
function Lightbox({
  index,
  source,
  onStep,
  onClose,
}: {
  index: number;
  source: HTMLElement | null;
  onStep: (delta: number) => void;
  onClose: () => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const [size, setSize] = useState({ width: 0, left: 0, top: 0 });

  useLayoutEffect(() => {
    const place = () => {
      const height = Math.min(window.innerHeight - 110, 760, ((window.innerWidth - 32) * 2712) / 1296);
      const width = (height * 1296) / 2712;
      setSize({ width, left: (window.innerWidth - width) / 2, top: (window.innerHeight - height) / 2 - 14 });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  const fromSource = useCallback(() => {
    const thumb = source?.getBoundingClientRect();
    if (!thumb || !source?.isConnected || thumb.right < 0 || thumb.left > window.innerWidth) {
      return "translate(0px, 30px) scale(0.92)";
    }
    return `translate(${thumb.left - size.left}px, ${thumb.top - size.top}px) scale(${thumb.width / size.width})`;
  }, [source, size]);

  const opened = useRef(false);
  useLayoutEffect(() => {
    if (!size.width || opened.current) return;
    opened.current = true;
    const duration = reducedMotion() ? 0 : 460;
    boxRef.current?.animate([{ transform: fromSource() }, { transform: "none" }], {
      duration,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
    for (const el of [shadeRef.current, controlsRef.current]) {
      el?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration * 0.8, easing: "ease-out" });
    }
  }, [size, fromSource]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const options: KeyframeAnimationOptions = {
      duration: reducedMotion() ? 0 : 380,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    };
    for (const el of [shadeRef.current, controlsRef.current]) el?.animate([{ opacity: 1 }, { opacity: 0 }], options);
    const move = boxRef.current?.animate([{ transform: "none" }, { transform: fromSource() }], options);
    if (move) move.onfinish = onClose;
    else onClose();
  }, [fromSource, onClose]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [close, onStep]);

  const screen = SCREENS[index];
  const control =
    "absolute w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer";

  return createPortal(
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={screen.label}>
      <div ref={shadeRef} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xl" onClick={close} />
      <div ref={boxRef} className="absolute origin-top-left" style={size}>
        {size.width > 0 && <Phone key={index} screen={screen} eager />}
      </div>
      <div ref={controlsRef}>
        <button onClick={close} aria-label="Chiudi" className={`${control} top-4 right-4`}>
          <X className="w-5 h-5" />
        </button>
        <button onClick={() => onStep(-1)} aria-label="Precedente" className={`${control} left-3 top-1/2 -translate-y-1/2`}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={() => onStep(1)} aria-label="Successivo" className={`${control} right-3 top-1/2 -translate-y-1/2`}>
          <ChevronRight className="w-6 h-6" />
        </button>
        <p className="absolute inset-x-0 bottom-3 text-center text-white text-sm font-semibold pointer-events-none">
          {screen.label}
        </p>
      </div>
    </div>,
    document.body
  );
}

/** Fila che scorre all'infinito: si trascina, va col trackpad e si ferma sotto il mouse. */
function Marquee({ paused, onOpen }: { paused: boolean; onOpen: (index: number, source: HTMLElement) => void }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  const state = useRef({ x: 0, velocity: 0, down: false, moved: false, hover: false, focus: false, startX: 0, lastX: 0, lastT: 0 });

  // Abbastanza copie da coprire sempre lo schermo, anche largo.
  useEffect(() => {
    const fit = () => setCopies(Math.max(2, Math.ceil(window.innerWidth / (SCREENS.length * 256)) + 1));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    const track = trackRef.current;
    if (!row || !track) return;
    const s = state.current;
    let frame = 0;
    let last = performance.now();
    const still = reducedMotion();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.down) {
        if (Math.abs(s.velocity) > 4) {
          s.x += s.velocity * dt;
          s.velocity *= Math.pow(0.05, dt);
        } else if (!s.hover && !s.focus && !pausedRef.current && !still) {
          s.x -= SPEED * dt;
        }
      }
      const first = track.children[0] as HTMLElement | undefined;
      const again = track.children[SCREENS.length] as HTMLElement | undefined;
      const width = first && again ? again.offsetLeft - first.offsetLeft : 0;
      if (width) {
        s.x %= width;
        if (s.x > 0) s.x -= width;
      }
      track.style.transform = `translate3d(${s.x}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Non passivo: lo scorrimento orizzontale non deve far tornare indietro il browser.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      s.x -= e.deltaX;
    };
    row.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("wheel", onWheel);
    };
  }, []);

  const release = () => {
    const s = state.current;
    if (!s.down) return;
    s.down = false;
    rowRef.current?.removeAttribute("data-dragging");
    if (performance.now() - s.lastT > 80) s.velocity = 0;
    // Il clic arriva subito dopo il rilascio: prima si azzera il trascinamento.
    setTimeout(() => (s.moved = false), 0);
  };

  return (
    <div
      ref={rowRef}
      className="group/row overflow-hidden pt-3 pb-2 select-none touch-pan-y cursor-grab data-[dragging]:cursor-grabbing [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
      onPointerEnter={(e) => e.pointerType === "mouse" && (state.current.hover = true)}
      onPointerLeave={() => (state.current.hover = false)}
      onPointerDown={(e) => {
        if (e.button) return;
        const s = state.current;
        Object.assign(s, { down: true, moved: false, velocity: 0, startX: e.clientX, lastX: e.clientX, lastT: performance.now() });
      }}
      onPointerMove={(e) => {
        const s = state.current;
        if (!s.down) return;
        if (!s.moved) {
          if (Math.abs(e.clientX - s.startX) < DRAG_THRESHOLD) return;
          s.moved = true;
          e.currentTarget.setAttribute("data-dragging", "");
          e.currentTarget.setPointerCapture(e.pointerId);
        }
        const now = performance.now();
        const dx = e.clientX - s.lastX;
        s.x += dx;
        s.velocity = (dx / Math.max(1, now - s.lastT)) * 1000;
        s.lastX = e.clientX;
        s.lastT = now;
      }}
      onPointerUp={release}
      onPointerCancel={release}
      // Il focus da tastiera non deve spostare la fila per conto suo.
      onScroll={(e) => (e.currentTarget.scrollLeft = 0)}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {Array.from({ length: copies }, (_, copy) =>
          SCREENS.map((screen, index) => (
            <button
              key={`${copy}-${screen.label}`}
              type="button"
              tabIndex={copy === 0 ? 0 : -1}
              aria-hidden={copy > 0}
              aria-label={`Ingrandisci: ${screen.label}`}
              className="group flex-none w-[230px] mr-[26px] text-center cursor-pointer group-data-[dragging]/row:cursor-grabbing"
              onClick={(e) => {
                if (!state.current.moved) onOpen(index, e.currentTarget.firstElementChild as HTMLElement);
              }}
              onFocus={(e) => {
                if (!e.currentTarget.matches(":focus-visible")) return;
                const s = state.current;
                s.focus = true;
                s.x = (rowRef.current?.clientWidth ?? 0) / 2 - e.currentTarget.offsetLeft - e.currentTarget.offsetWidth / 2;
              }}
              onBlur={() => (state.current.focus = false)}
            >
              <div className="transition-transform duration-300 ease-out group-hover:-translate-y-2">
                <Phone screen={screen} />
              </div>
              <span className="block text-slate-400 text-sm mt-4">{screen.label}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export default function Screenshots() {
  const [tab, setTab] = useState<"ios" | "android">("ios");
  const [open, setOpen] = useState<{ index: number; source: HTMLElement | null } | null>(null);

  const onOpen = useCallback((index: number, source: HTMLElement) => setOpen({ index, source }), []);
  const onClose = useCallback(() => setOpen(null), []);
  const onStep = useCallback(
    (delta: number) =>
      setOpen((current) => current && { index: (current.index + delta + SCREENS.length) % SCREENS.length, source: null }),
    []
  );

  return (
    <div>
      {/* Switcher */}
      <div className="flex justify-center mb-8">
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
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 ${
                tab === id ? "bg-blue-500/20 text-blue-200 border border-blue-400/25" : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "ios" ? (
        <Marquee paused={open !== null} onOpen={onOpen} />
      ) : (
        <div className="relative">
          <div className="flex justify-center gap-6 overflow-hidden px-6 pt-3 pb-2 pointer-events-none select-none" aria-hidden>
            {SCREENS.filter((s) => !s.video)
              .slice(0, 5)
              .map((screen) => (
                <div key={screen.label} className="flex-none w-[230px]">
                  <Phone screen={screen} blurred />
                  <p className="text-center text-slate-400 text-sm mt-4">{screen.label}</p>
                </div>
              ))}
          </div>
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
        </div>
      )}

      {open && <Lightbox index={open.index} source={open.source} onStep={onStep} onClose={onClose} />}
    </div>
  );
}
