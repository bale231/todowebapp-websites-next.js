import {
  ListTodo,
  Users,
  Sparkles,
  WifiOff,
  Mic,
  Palette,
  Github,
  UserCheck,
  Share2,
  CheckCheck,
  Clock,
} from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import DownloadSection from "@/components/DownloadSection";
import Screenshots from "@/components/Screenshots";
import TestFlightRequest from "@/components/TestFlightRequest";
import { AndroidIcon } from "@/components/PlatformIcons";

const features = [
  {
    icon: ListTodo,
    color: "blue",
    title: "Liste colorate e categorie",
    description:
      "Organizza ogni cosa in liste con il proprio colore, raggruppale per categoria e tieni sott'occhio i progressi con una barra per ogni lista.",
  },
  {
    icon: Sparkles,
    color: "purple",
    title: "Assistente AI integrato",
    description:
      "Chiedi aiuto all'assistente direttamente dall'app: ti spiega come fare le cose, ti suggerisce domande e, se serve, puoi scrivere al supporto.",
  },
  {
    icon: WifiOff,
    color: "green",
    title: "Funziona anche offline",
    description:
      "Le tue liste restano sul telefono: puoi aggiungere e spuntare anche senza rete e Taskly sincronizza tutto da solo appena torni online.",
  },
  {
    icon: Users,
    color: "yellow",
    title: "Amici e liste condivise",
    description:
      "Aggiungi amici, condividi una lista e decidi chi può modificarla. Perfetta per la spesa di casa o per un progetto di gruppo.",
  },
  {
    icon: Mic,
    color: "red",
    title: "Siri e scorciatoie",
    description:
      "Aggiungi un todo con la voce o da una scorciatoia, senza nemmeno aprire l'app.",
  },
  {
    icon: Palette,
    color: "orange",
    title: "Pensata per iOS, con il Liquid Glass",
    description:
      "Interfaccia nativa con effetti vetro, animazioni fluide, tema chiaro e scuro, menu di sistema e feedback aptico quando completi un'attività.",
  },
];

const steps = [
  {
    icon: UserCheck,
    step: "01",
    title: "Richiedi l'accesso",
    description: "Lasciami l'email del tuo Apple ID: ti aggiungo ai tester su TestFlight.",
  },
  {
    icon: Share2,
    step: "02",
    title: "Installa da TestFlight",
    description: "Ricevi l'invito da Apple, scarichi TestFlight e installi Taskly in un tap.",
  },
  {
    icon: ListTodo,
    step: "03",
    title: "Crea le tue liste",
    description: "Registrati, crea le liste, aggiungi i todo e dai a ognuna il suo colore.",
  },
  {
    icon: CheckCheck,
    step: "04",
    title: "Condividi e completa",
    description: "Invita gli amici sulle liste condivise e spunta tutto, anche offline.",
  },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  purple: "bg-purple-500/10 border-purple-500/20 text-purple-400",
  yellow: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
  green: "bg-green-500/10 border-green-500/20 text-green-400",
  red: "bg-red-500/10 border-red-500/20 text-red-400",
  orange: "bg-orange-500/10 border-orange-500/20 text-orange-400",
};

export default function HomePage() {
  return (
    <div className="bg-gradient-animated min-h-screen relative">
      <div className="orb w-96 h-96 bg-blue-600 top-20 -left-32" />
      <div className="orb w-80 h-80 bg-purple-600 top-40 right-0" />
      <div className="orb w-64 h-64 bg-blue-500 top-[60%] left-1/2 -translate-x-1/2" />

      {/* ─── HERO ─── */}
      <section className="relative pt-40 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="anim-fade-in inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm text-slate-300">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            In test su TestFlight · Open Source
          </div>

          <h1 className="anim-fade-in-up delay-100 text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-white">
            Le tue liste,
            <br />
            <span className="gradient-text">belle da usare.</span>
          </h1>

          <p className="anim-fade-in-up delay-200 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Taskly è l&apos;app per gestire liste e todo con un&apos;interfaccia Liquid Glass nativa su iPhone,
            assistente AI, condivisione con gli amici e sincronizzazione che funziona anche senza rete.
          </p>

          <div className="anim-fade-in-up delay-300 flex flex-col items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <TestFlightRequest label="Richiedi l'accesso su iOS" />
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
            </div>
            <a
              href="https://github.com/bale231/taskly"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2.5 glass hover:bg-white/10 text-slate-300 hover:text-white font-medium rounded-2xl transition-all duration-200 text-sm"
            >
              <Github className="w-4 h-4" />
              Codice sorgente
            </a>
          </div>
        </div>
      </section>

      {/* ─── SCREENSHOTS ─── */}
      <section id="anteprima" className="relative px-0 py-16">
        <div className="max-w-6xl mx-auto">
          <AnimateIn className="text-center mb-12 px-6" animation="fade">
            <p className="text-green-400 font-semibold text-sm uppercase tracking-widest mb-3">Anteprima</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Vedi Taskly in azione</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Gli screenshot mostrano dati di esempio. Cambia piattaforma con il selettore qui sotto.
            </p>
          </AnimateIn>
          <Screenshots />
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="relative px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <AnimateIn className="text-center mb-16" animation="fade">
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Funzionalità</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Tutto quello che ti serve</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Poche cose, fatte bene: liste, condivisione e un assistente che ti dà una mano.
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <AnimateIn key={feature.title} delay={i * 80} animation="up">
                  <div className="glass rounded-2xl p-6 hover:bg-white/[0.07] transition-all duration-300 hover:-translate-y-1 h-full">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${colorMap[feature.color]}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="relative px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <AnimateIn className="text-center mb-16" animation="fade">
            <p className="text-purple-400 font-semibold text-sm uppercase tracking-widest mb-3">Come iniziare</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Operativo in pochi minuti</h2>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <AnimateIn key={step.step} delay={i * 100} animation="up">
                  <div className="glass rounded-2xl p-6 h-full">
                    <div className="text-5xl font-black text-white/5 mb-2 select-none">{step.step}</div>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── DOWNLOAD ─── */}
      <DownloadSection />

      {/* ─── TECH STACK ─── */}
      <section className="relative px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <AnimateIn animation="scale">
            <div className="glass-strong rounded-3xl p-10 text-center glow-purple">
              <p className="text-slate-400 text-sm uppercase tracking-widest mb-3">Stack tecnologico</p>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-8">Strumenti moderni, basi solide</h2>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "Expo", "React Native", "TypeScript", "Liquid Glass",
                  "Reanimated", "MMKV", "Django REST", "Python", "JWT Auth", "EAS / TestFlight",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 glass rounded-xl text-sm text-slate-300 font-medium border border-white/5 hover:border-blue-400/30 hover:text-blue-300 transition-all duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ─── CTA FINALE ─── */}
      <section className="relative px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateIn animation="up">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Pronto a <span className="gradient-text">organizzarti?</span>
            </h2>
            <p className="text-slate-400 mb-10 text-lg">
              Richiedi l&apos;accesso al test, oppure dai un&apos;occhiata al codice e contribuisci.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <TestFlightRequest label="Richiedi l'accesso su iOS" />
              <a
                href="https://github.com/bale231/taskly"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 glass hover:bg-white/10 text-slate-300 hover:text-white font-semibold rounded-2xl transition-all duration-200"
              >
                <Github className="w-5 h-5" />
                Repo dell&apos;app
              </a>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
