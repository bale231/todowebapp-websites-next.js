"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import emailjs from "@emailjs/browser";
import { X, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { AppleIcon } from "@/components/PlatformIcons";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

type Status = "idle" | "sending" | "success" | "error";

export default function TestFlightRequest({
  className = "",
  label = "Richiedi l'accesso al test",
}: {
  className?: string;
  label?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [appleId, setAppleId] = useState("");
  const [mounted, setMounted] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  // La card cresce dal pulsante premuto e alla chiusura ci rientra.
  const fromTrigger = () => {
    const button = triggerRef.current?.getBoundingClientRect();
    const card = cardRef.current;
    if (!button || !card) return "scale(0.9)";
    const x = button.left + button.width / 2 - window.innerWidth / 2;
    const y = button.top + button.height / 2 - window.innerHeight / 2;
    const sx = Math.max(0.2, button.width / card.offsetWidth);
    const sy = Math.max(0.1, button.height / card.offsetHeight);
    return `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;
  };
  const duration = (ms: number) => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms);

  useLayoutEffect(() => {
    if (!open) return;
    closing.current = false;
    cardRef.current?.animate(
      [
        { transform: fromTrigger(), opacity: 0 },
        { opacity: 1, offset: 0.35 },
        { transform: "none", opacity: 1 },
      ],
      { duration: duration(500), easing: "cubic-bezier(0.34, 1.3, 0.5, 1)" }
    );
    shadeRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration(380), easing: "ease-out" });
  }, [open]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const done = () => {
      setOpen(false);
      if (status === "success") {
        setStatus("idle");
        setName("");
        setAppleId("");
      }
    };
    const options: KeyframeAnimationOptions = {
      duration: duration(260),
      easing: "cubic-bezier(0.4, 0, 1, 1)",
      fill: "forwards",
    };
    shadeRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], options);
    const move = cardRef.current?.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: fromTrigger(), opacity: 0 },
      ],
      options
    );
    if (move) move.onfinish = done;
    else done();
  }, [status]);

  // Il modal va nel body: dentro il hero c'è un antenato con transform (animazione)
  // che rende "fixed" relativo a lui invece che alla finestra, soprattutto su Safari.
  useEffect(() => setMounted(true), []);

  // Blocca lo scroll della pagina dietro al modal
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ||
          "flex items-center gap-2.5 px-8 py-4 bg-white hover:bg-slate-100 text-slate-900 font-semibold rounded-2xl transition-all duration-200 hover:shadow-xl hover:shadow-white/10 hover:-translate-y-0.5 text-sm md:text-base"
        }
      >
        <AppleIcon className="w-5 h-5" />
        {label}
      </button>

      {open && mounted && createPortal(
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            ref={shadeRef}
            className="absolute inset-0 bg-slate-950/35"
            style={{ backdropFilter: "blur(18px) saturate(1.2)", WebkitBackdropFilter: "blur(18px) saturate(1.2)" }}
            onClick={close}
          />
          <div
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            className="rounded-3xl p-8 max-w-md w-full relative max-h-[90dvh] overflow-y-auto overscroll-contain border border-white/20 shadow-2xl shadow-black/50"
            style={{
              background:
                "linear-gradient(145deg, rgba(59,130,246,0.22) 0%, rgba(30,27,75,0.78) 45%, rgba(88,28,135,0.45) 100%)",
              backdropFilter: "blur(30px) saturate(1.4)",
              WebkitBackdropFilter: "blur(30px) saturate(1.4)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25), 0 24px 80px rgba(0,0,0,0.5)",
            }}
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              aria-label="Chiudi"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <div className="inline-flex w-14 h-14 rounded-2xl bg-zinc-800 border border-white/10 items-center justify-center mb-4">
                <AppleIcon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-white font-bold text-xl">Prova Taskly su iPhone</h3>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                Taskly è in test su TestFlight. Lasciami l&apos;email del tuo Apple ID e ti aggiungo ai tester:
                riceverai l&apos;invito da Apple per installare l&apos;app.
              </p>
            </div>

            {status === "success" ? (
              <div className="text-center py-4">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <p className="text-white font-semibold mb-1">Richiesta inviata!</p>
                <p className="text-slate-400 text-sm mb-6">
                  Appena ti aggiungo ricevi l&apos;invito TestFlight sull&apos;email che hai indicato.
                </p>
                <button
                  onClick={close}
                  className="px-6 py-2.5 glass hover:bg-white/10 text-slate-200 font-medium rounded-xl text-sm transition-all"
                >
                  Chiudi
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} className="space-y-4">
                <input type="hidden" name="subject" value="Richiesta test Taskly su TestFlight" />
                <input
                  type="hidden"
                  name="message"
                  value={`Richiesta di accesso al test iOS di Taskly.\nNome: ${name}\nEmail Apple ID: ${appleId}`}
                />
                <div>
                  <label htmlFor="tf-name" className="block text-sm text-slate-300 mb-1.5">
                    Nome
                  </label>
                  <input
                    id="tf-name"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Il tuo nome"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 text-base focus:outline-none focus:border-blue-400/50"
                  />
                </div>
                <div>
                  <label htmlFor="tf-email" className="block text-sm text-slate-300 mb-1.5">
                    Email del tuo Apple ID
                  </label>
                  <input
                    id="tf-email"
                    name="email"
                    type="email"
                    required
                    value={appleId}
                    onChange={(e) => setAppleId(e.target.value)}
                    placeholder="nome@icloud.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 text-base focus:outline-none focus:border-blue-400/50"
                  />
                  <p className="text-slate-500 text-xs mt-1.5">
                    Deve essere la stessa email con cui sei collegato all&apos;App Store sul tuo iPhone.
                  </p>
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    Invio non riuscito. Riprova tra poco o scrivimi dalla pagina Contatti.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold rounded-2xl transition-all duration-200"
                >
                  {status === "sending" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {status === "sending" ? "Invio…" : "Invia richiesta"}
                </button>
              </form>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
