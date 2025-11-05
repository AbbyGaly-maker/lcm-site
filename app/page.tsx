"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Rocket, LineChart, Headphones, Ticket, Compass, HeartHandshake, PlayCircle, ChevronRight, Mail, Phone, MapPin } from "lucide-react";

// ---------
// LCM Landing Page — v1 single-file component
// TailwindCSS + shadcn/ui + framer-motion
// ---------

const SectionTitle = ({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle?: string }) => (
  <div className="max-w-3xl mx-auto text-center mb-10">
    {kicker && <p className="text-sm tracking-widest uppercase text-muted-foreground">{kicker}</p>}
    <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mt-2">{title}</h2>
    {subtitle && <p className="text-base md:text-lg text-muted-foreground mt-3">{subtitle}</p>}
  </div>
);

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-shadow">
    <CardHeader className="flex flex-row items-center gap-3">
      <div className="p-2 rounded-xl bg-primary/10">
        <Icon className="w-5 h-5" />
      </div>
      <CardTitle className="text-xl font-semibold">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </CardContent>
  </Card>
);

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
    {children}
  </a>
);

export default function LCMHomepage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="size-8 rounded-xl bg-gradient-to-br from-orange-500 via-red-500 to-yellow-400" />
            <span className="font-bold tracking-tight">Le Centre Magma</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="#formation">Formation</NavLink>
            <NavLink href="#agence">Growth Operator</NavLink>
            <NavLink href="#spectacle">Spectacle</NavLink>
            <NavLink href="#henchet">Henchet</NavLink>
            <NavLink href="#solidaire">Propriétaire Solidaire</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-xl">
              <a href="#contact">Réserver un appel</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[90vw] h-[90vw] rounded-full bg-gradient-to-tr from-orange-600/30 via-red-600/20 to-yellow-500/10 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <Sparkles className="w-4 h-4" /> Univers LCM · Abby Galy · Tigra
              </p>
              <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-[1.1]">
                Définir votre présent <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-yellow-300">pour avancer et vous épanouir</span>
              </h1>
              <p className="mt-5 text-muted-foreground max-w-xl">
                LCM est un écosystème qui unit formation, accompagnement et spectacle pour transformer la clarté intérieure en actions concrètes et durables.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-xl">
                  <a href="#formation" className="flex items-center gap-2"><PlayCircle className="w-5 h-5" /> Découvrir la formation</a>
                </Button>
                <Button asChild variant="secondary" size="lg" className="rounded-xl">
                  <a href="#agence" className="flex items-center gap-2"><Rocket className="w-5 h-5" /> Travailler avec un Growth Operator</a>
                </Button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <div className="aspect-[4/5] w-full rounded-3xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-white/10 p-4 flex items-end">
                <div className="w-full rounded-2xl bg-black/30 border border-white/10 p-6">
                  <p className="text-sm text-muted-foreground">Aperçu visuel</p>
                  <h3 className="text-xl font-semibold">Abby Galy & l’Univers Magma</h3>
                  <p className="text-sm text-muted-foreground mt-1">Placeholders d’images/illustrations à remplacer par vos visuels officiels (style cartoon LCM).</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Formation */}
      <section id="formation" className="py-16 md:py-24">
        <SectionTitle kicker="Programme MAGAMA" title="La Montée — Formation immersive" subtitle="Vidéos courtes (Abby Galy), audios guidés (Tigra) et illustrations pour apprendre en jouant et ancrer dans le présent." />
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <FeatureCard icon={PlayCircle} title="Fondamentaux" desc="Le présent · Le quotidien · L’effort. Base pour se centrer et agir." />
          <FeatureCard icon={LineChart} title="Ce que tu ES & AS" desc="Explorations guidées, 13 + 32 sujets, introspection et passage à l’action." />
          <FeatureCard icon={Rocket} title="Ce que tu VEUX" desc="Objectifs clairs, SMART, plan d’action et persévérance mesurable." />
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 text-center">
          <Button asChild size="lg" className="rounded-xl">
            <a href="#contact" className="inline-flex items-center gap-2">Obtenir le programme détaillé <ChevronRight className="w-4 h-4" /></a>
          </Button>
        </div>
      </section>

      {/* Agence / Growth Operator */}
      <section id="agence" className="py-16 md:py-24 bg-white/5 border-y border-white/10">
        <SectionTitle kicker="Agence LCM" title="Growth Operator — Système prévisible de croissance" subtitle="On structure, on automatise, on suit les données → vous progressez en continu." />
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <FeatureCard icon={LineChart} title="Organisation & Priorités" desc="Tableaux de bord, roadmap, priorisation par impact et effort." />
          <FeatureCard icon={Rocket} title="Leviers de croissance" desc="Funnels, contenu, CRM, email, automatisations n8n/Zapier, analytics." />
          <FeatureCard icon={Sparkles} title="Itération continue" desc="Mesure, A/B tests, ajustements hebdos, gain de temps & résultats." />
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 text-center">
          <Button asChild variant="secondary" size="lg" className="rounded-xl">
            <a href="#contact" className="inline-flex items-center gap-2">Discuter de votre écosystème <ChevronRight className="w-4 h-4" /></a>
          </Button>
        </div>
      </section>

      {/* Spectacle */}
      <section id="spectacle" className="py-16 md:py-24">
        <SectionTitle kicker="Pédagogie par le divertissement" title="Spectacle — La Montée" subtitle="Histoire d’Abby Galy : humour, magie grecque et savoir-faire LCM pour ancrer les fondamentaux." />
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <FeatureCard icon={Ticket} title="Billetterie" desc="Ventes en ligne, accès replays et bonus pédagogiques." />
          <FeatureCard icon={Headphones} title="Guides Tigra" desc="Expériences audio immersives pour prolonger l’apprentissage." />
          <FeatureCard icon={Sparkles} title="Univers visuel" desc="Style cartoon LCM, cohérent et mémorable (noir, rouge, or)." />
        </div>
      </section>

      {/* Henchet */}
      <section id="henchet" className="py-16 md:py-24 bg-white/5 border-y border-white/10">
        <SectionTitle kicker="Terrain & exploration" title="Henchet — Expériences à Vannes" subtitle="Balades guidées reliant territoire, culture et connaissance de soi." />
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <FeatureCard icon={Compass} title="Parcours immersifs" desc="Jeux, narration et ancrage présent au cœur du Morbihan." />
          <FeatureCard icon={PlayCircle} title="Pédagogie vivante" desc="On expérimente, on ressent, on retient — pour de vrai." />
          <FeatureCard icon={Sparkles} title="Souvenirs utiles" desc="Des repères concrets pour le quotidien et l’effort." />
        </div>
      </section>

      {/* Solidaire */}
      <section id="solidaire" className="py-16 md:py-24">
        <SectionTitle kicker="Impact social" title="Propriétaire Solidaire" subtitle="Aider propriétaires et locataires via des cadres durables (Loc’Avantages, partenaires locaux, accompagnement)." />
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <FeatureCard icon={HeartHandshake} title="Mise en relation" desc="Accompagnement administratif et social, réseau local fiable." />
          <FeatureCard icon={LineChart} title="Valorisation durable" desc="Projets d’insertion, suivi, bénéfices partagés et mesurables." />
          <FeatureCard icon={Sparkles} title="Cadre clair" desc="Processus, documents et interlocuteurs identifiés (SIAO, CCAS, etc.)." />
        </div>
      </section>

      {/* CTA band */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Card className="rounded-3xl border-white/15 bg-gradient-to-r from-zinc-900 to-zinc-950">
            <CardContent className="p-8 md:p-10 flex flex-col md:flex-row items-center md:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold">Prêt à structurer votre écosystème ?</h3>
                <p className="text-muted-foreground mt-1">On clarifie, on met en place, on suit — et on vous fait gagner du temps.</p>
              </div>
              <Button asChild size="lg" className="rounded-xl">
                <a href="#contact" className="inline-flex items-center gap-2">Parler à un Growth Operator <ChevronRight className="w-4 h-4" /></a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 bg-white/5 border-y border-white/10">
        <SectionTitle kicker="Contact" title="Parlons de votre projet" subtitle="Dites-nous où vous en êtes et ce que vous voulez accomplir. On vous répond rapidement." />
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3"><Mail className="w-5 h-5" /><span>abbiegael.robert@magma-coach.pro</span></div>
              <div className="flex items-center gap-3"><Phone className="w-5 h-5" /><span>+33 · · · · · · · ·</span></div>
              <div className="flex items-center gap-3"><MapPin className="w-5 h-5" /><span>Vannes, Bretagne</span></div>
              <p className="text-muted-foreground text-sm">Connectez vos formulaires (Tally/Typeform), Calendly et CRM pour l’automatisation.</p>
              <Button className="rounded-xl w-full">Ouvrir le formulaire</Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>• Intégration Calendly pour prise de rendez-vous</li>
                <li>• Formulaire prospect → CRM (Notion/Sheets) via n8n/Zapier</li>
                <li>• Email d’accueil + séquence onboarding</li>
                <li>• Pixel Meta + Google Analytics 4</li>
                <li>• Billetterie & Boutique (Stripe/Beacon/Beacons)</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Le Centre Magma — Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground">Mentions légales</a>
            <a href="#" className="hover:text-foreground">Politique de confidentialité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
