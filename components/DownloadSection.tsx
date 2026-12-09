import Link from "next/link";
import { Download, Github, Clock } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import TestFlightRequest from "@/components/TestFlightRequest";
import { AndroidIcon } from "@/components/PlatformIcons";

export default function DownloadSection() {
  return (
    <section id="download" className="relative px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <AnimateIn animation="scale">
          <div className="glass-strong rounded-3xl p-10 glow-blue relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600 opacity-10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative text-center">
              <div className="inline-flex w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-400/30 items-center justify-center mx-auto mb-6">
                <Download className="w-8 h-8 text-blue-400" />
              </div>

              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Prova <span className="gradient-text">Taskly</span>
              </h2>

              <p className="text-slate-400 max-w-lg mx-auto mb-10 text-lg leading-relaxed">
                Su iPhone puoi provarla subito tramite TestFlight: lasciami l&apos;email del tuo Apple ID e ti
                aggiungo ai tester. La versione Android è in arrivo.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <div className="flex flex-col items-center gap-1.5">
                  <TestFlightRequest />
                  <p className="text-slate-500 text-xs">iPhone · iOS 26+ · TestFlight</p>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div
                    aria-disabled="true"
                    className="flex items-center gap-2.5 px-8 py-4 bg-white/5 border border-white/10 text-slate-400 font-semibold rounded-2xl cursor-not-allowed text-sm md:text-base"
                  >
                    <AndroidIcon className="w-5 h-5" />
                    Android
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-2.5 py-1">
                      <Clock className="w-3 h-3" />
                      In arrivo
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs">APK in preparazione</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 flex-wrap">
                <a
                  href="https://github.com/bale231/taskly"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 glass hover:bg-white/10 text-slate-300 hover:text-white font-medium rounded-xl transition-all duration-200 text-sm"
                >
                  <Github className="w-4 h-4" />
                  Codice sorgente
                </a>
                <Link
                  href="/contacts"
                  className="inline-flex items-center gap-2 px-6 py-2.5 glass hover:bg-white/10 text-slate-400 hover:text-white font-medium rounded-xl transition-all duration-200 text-sm"
                >
                  Hai domande?
                </Link>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
