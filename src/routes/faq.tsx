import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  HelpCircle,
  ArrowLeft,
  Search,
  Sparkles,
  MessageCircle,
  Users,
  Sprout,
  ShieldCheck,
  Coins,
} from "lucide-react";

export const Route = createFileRoute("/faq")({
  component: FAQ,
  head: () => ({
    meta: [
      { title: "Veelgestelde Vragen (FAQ) — EcoHostay" },
      {
        name: "description",
        content:
          "Vind antwoorden op al je vragen over het traject van vrijwilliger tot mede-eigenaar bij EcoHostay.",
      },
      { property: "og:title", content: "Veelgestelde Vragen (FAQ) — EcoHostay" },
      {
        property: "og:description",
        content:
          "Alles wat je moet weten over Work & Exchange, Proefwonen en Mede-eigenaarschap.",
      },
    ],
  }),
});

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Algemeen" | "Work & Exchange" | "Proefwonen" | "Mede-eigenaarschap";
}

const faqData: FAQItem[] = [
  {
    id: "item-1",
    category: "Algemeen",
    question: "Wat is EcoHostay precies?",
    answer:
      "EcoHostay is een duurzaam leef- en werkinitiatief waarin we mensen de kans bieden om door te groeien van vrijwilliger tot mede-eigenaar van een ecologische gemeenschap. We combineren eco-housing, permacultuur en gedeeld ondernemerschap.",
  },
  {
    id: "item-2",
    category: "Algemeen",
    question: "Voor wie is EcoHostay bedoeld?",
    answer:
      "EcoHostay is gericht op gemotiveerde Workaway- en WWOOF-vrijwilligers, eco-pioniers, en iedereen die op zoek is naar een betekenisvol en duurzaam bestaan buiten het traditionele woonsysteem. Of je nu specifieke vaardigheden meeneemt of vooral leergierig bent, iedereen met de juiste drive is welkom.",
  },
  {
    id: "item-3",
    category: "Work & Exchange",
    question: "Hoe ziet een week als vrijwilliger (Fase 1: Work) eruit?",
    answer:
      "Als vrijwilliger werk je gemiddeld 20 tot 25 uur per week mee op het terrein. Denk aan tuinieren, ecologisch bouwen, onderhoud, koken of het beheren van de gastenverblijven. In ruil daarvoor krijg je een fijne accommodatie, maaltijden en neem je deel aan de gemeenschap.",
  },
  {
    id: "item-4",
    category: "Work & Exchange",
    question: "Hoe lang duurt de eerste fase van vrijwilligerswerk?",
    answer:
      "De minimale periode is 2 tot 4 weken, maar voor wie de ambitie heeft om door te stromen naar Fase 2 (Proefwonen) raden we aan minstens 1 tot 3 maanden mee te draaien om elkaar goed te leren kennen.",
  },
  {
    id: "item-5",
    category: "Work & Exchange",
    question: "Moet ik al ervaring hebben met permacultuur of klussen?",
    answer:
      "Nee, ervaring is een pré, maar enthousiasme en de wil om te leren zijn belangrijker. Wij bieden begeleiding en workshops aan alle deelnemers op het terrein.",
  },
  {
    id: "item-6",
    category: "Proefwonen",
    question: "Wat houdt Fase 2 (Try / Proefwonen) in?",
    answer:
      "Wanneer er een wederzijdse klik is na de vrijwilligersfase, kun je overstappen naar de proefwoonfase. Je woont dan zelfstandiger, draagt verantwoordelijkheid voor specifieke projecten en ervaart het dagelijkse leven en beheer van de gemeenschap over een langere periode (bijvoorbeeld 3 tot 6 maanden).",
  },
  {
    id: "item-7",
    category: "Proefwonen",
    question: "Hoe wordt bepaald of ik kan doorstromen naar Fase 3?",
    answer:
      "Aan het einde van de proefperiode vindt een uitgebreide evaluatie plaats met de huidige kernleden. We kijken naar de maatschappelijke en praktische bijdrage, onderlinge communicatie, visie-overeenstemming en toewijding.",
  },
  {
    id: "item-8",
    category: "Mede-eigenaarschap",
    question: "Hoe werkt het mede-eigenaarschap met winstdeling (Fase 3: Join)?",
    answer:
      "In Fase 3 word je officieel partner in de coöperatie of maatschap. Dit betekent dat je medezeggenschap hebt in besluitvorming, recht hebt op winstdeling uit de nevenactiviteiten (zoals ecotoerisme en workshops) en gunstige voorwaarden krijgt voor permanente huisvesting.",
  },
  {
    id: "item-9",
    category: "Mede-eigenaarschap",
    question: "Moet ik veel eigen kapitaal inbrengen om mede-eigenaar te worden?",
    answer:
      "Nee, we hebben ons model zo opgebouwd dat ook sweat equity (inzet van arbeid en vaardigheden) wordt gewaardeerd. Wel verwachten we toewijding en een eventuele geleidelijke financiële inleg, afhankelijk van de gekozen coöperatieve structuur.",
  },
  {
    id: "item-10",
    category: "Algemeen",
    question: "Hoe kan ik me aanmelden voor een kennismaking?",
    answer:
      "Je kunt direct solliciteren via het aanmeldformulier op onze homepage. Kies voor 'Start een pad' en geef aan in welke periode je graag wilt aansluiten.",
  },
];

const categories = [
  "Alles",
  "Algemeen",
  "Work & Exchange",
  "Proefwonen",
  "Mede-eigenaarschap",
] as const;

function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Alles");

  const filteredFaqs = faqData.filter((item) => {
    const matchesCategory =
      selectedCategory === "Alles" || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-brand font-body text-cream selection:bg-gold selection:text-brand">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-24 -left-20 size-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute top-1/2 -right-32 size-96 rounded-full bg-sage/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 size-80 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-8">
        {/* Navigation */}
        <nav className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-6 py-4 backdrop-blur-xl">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="grid size-9 place-items-center rounded-full bg-gold font-display text-lg font-semibold text-brand transition-transform group-hover:scale-105">
              E
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-cream">
              EcoHostay
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-cream hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="size-4" />
            <span>Terug naar Home</span>
          </Link>
        </nav>

        {/* Header section */}
        <div className="mt-12 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold backdrop-blur-xl">
            <HelpCircle className="size-3.5 text-gold" />
            Vragen & Antwoorden
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-cream md:text-5xl leading-tight">
            Veelgestelde Vragen
          </h1>
          <p className="mt-4 text-base text-cream/80 leading-relaxed">
            Alles wat je wilt weten over ons unieke selectietraject van
            vrijwilliger tot mede-eigenaar. Staat je vraag er niet tussen? Neem gerust contact op.
          </p>

          {/* Search bar */}
          <div className="relative mt-8 max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-cream/50" />
            <Input
              type="text"
              placeholder="Zoek een vraag of trefwoord..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-6 rounded-2xl border-white/20 bg-white/10 text-cream placeholder:text-cream/50 focus-visible:ring-gold backdrop-blur-xl shadow-lg"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-gold text-brand font-semibold shadow-md"
                  : "border border-white/20 bg-white/5 text-cream/80 hover:bg-white/15 hover:text-cream"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion Section */}
        <div className="mt-10 rounded-3xl border border-white/20 bg-white/10 p-6 md:p-8 backdrop-blur-xl shadow-2xl">
          {filteredFaqs.length > 0 ? (
            <Accordion type="single" collapsible className="w-full space-y-4">
              {filteredFaqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-2 transition-colors data-[state=open]:bg-white/10 data-[state=open]:border-gold/40"
                >
                  <AccordionTrigger className="text-left font-display text-lg font-medium text-cream hover:no-underline hover:text-gold py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-left">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-cream/85 leading-relaxed text-base pt-1 pb-4 border-t border-white/10 mt-2">
                    <p>{faq.answer}</p>
                    <div className="mt-3 inline-block">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-gold/20 text-gold font-medium">
                        {faq.category}
                      </span>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="py-12 text-center">
              <Sparkles className="mx-auto size-12 text-gold/60" />
              <h3 className="mt-4 font-display text-xl font-medium text-cream">
                Geen vragen gevonden
              </h3>
              <p className="mt-2 text-sm text-cream/70">
                Geen resultaten voor "{searchQuery}". Probeer een andere zoekterm of categorie.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("Alles");
                }}
                className="mt-6 rounded-full border-white/30 text-cream bg-white/10 hover:bg-white/20"
              >
                Reset filters
              </Button>
            </div>
          )}
        </div>

        {/* Highlights / Features Banner */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl">
            <div className="grid size-10 place-items-center rounded-xl bg-gold/20 text-gold">
              <Sprout className="size-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-cream">
              Fase 1: Work
            </h3>
            <p className="mt-2 text-sm text-cream/75 leading-relaxed">
              Ervaar het buitenleven en de community als vrijwilliger.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl">
            <div className="grid size-10 place-items-center rounded-xl bg-gold/20 text-gold">
              <Users className="size-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-cream">
              Fase 2: Try
            </h3>
            <p className="mt-2 text-sm text-cream/75 leading-relaxed">
              Proefwonen met eigen projecten en verdieping van de samenwerking.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl">
            <div className="grid size-10 place-items-center rounded-xl bg-gold/20 text-gold">
              <Coins className="size-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-cream">
              Fase 3: Join
            </h3>
            <p className="mt-2 text-sm text-cream/75 leading-relaxed">
              Mede-eigenaarschap met medezeggenschap en winstdeling.
            </p>
          </div>
        </div>

        {/* Contact Callout */}
        <div className="mt-12 rounded-3xl border border-gold/30 bg-gradient-to-r from-white/10 via-gold/10 to-white/10 p-8 text-center backdrop-blur-xl shadow-xl">
          <MessageCircle className="mx-auto size-10 text-gold" />
          <h2 className="mt-4 font-display text-2xl font-semibold text-cream">
            Nog vragen die onbeantwoord zijn?
          </h2>
          <p className="mt-2 text-sm text-cream/80 max-w-lg mx-auto">
            We staan je graag te woord. Neem direct contact met ons op of meld je aan voor een vrijblijvend kennismakingsgesprek.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-brand shadow-lg hover:bg-gold/90 transition-all"
            >
              Start je sollicitatie
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-white/15 pt-8 pb-12 text-center text-xs text-cream/60">
          <p>&copy; {new Date().getFullYear()} EcoHostay — Drie fasen van vrijwilliger tot mede-eigenaar.</p>
        </footer>
      </div>
    </div>
  );
}
