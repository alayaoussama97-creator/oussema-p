/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Globe, 
  Database, 
  ShieldCheck,
  MessageCircle,
  ArrowUpRight,
  ChevronRight,
  ChevronLeft,
  User,
  Quote,
  FileDown,
  MessageSquare,
  Send,
  Share2,
  Check
} from "lucide-react";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { AnimatePresence, useScroll, useTransform } from "motion/react";
import Chatbot from "./components/Chatbot";

const stats = [
  { label: "Ans d'expérience", value: "2+" },
  { label: "Stages & postes", value: "5" },
  { label: "Certifications Salesforce", value: "6" },
  { label: "Langues", value: "3" },
];

const skills = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-accent" />,
    name: "Salesforce Ecosystem",
    desc: "Administration, configuration, Apex, Lightning Web Components (LWC), et intégrations.",
    progress: 92,
  },
  {
    icon: <Globe className="w-6 h-6 text-accent" />,
    name: "HTML5 / CSS3 / SASS",
    desc: "Balises sémantiques, responsive design, animations CSS, architecture SCSS modulaire.",
    progress: 95,
  },
  {
    icon: <Code2 className="w-6 h-6 text-accent" />,
    name: "JavaScript ES6+",
    desc: "Manipulation du DOM, appels API fetch/AJAX, programmation orientée objet, Bootstrap 5.",
    progress: 88,
  },
  {
    icon: <Terminal className="w-6 h-6 text-accent" />,
    name: "Laravel / PHP",
    desc: "Framework MVC, routes, contrôleurs, Eloquent ORM, Blade Templates, middleware.",
    progress: 85,
  },
  {
    icon: <Database className="w-6 h-6 text-accent" />,
    name: "MySQL / Bases de données",
    desc: "Modélisation relationnelle, gestion de formulaires, sessions, cookies.",
    progress: 80,
  },
  {
    icon: <Github className="w-6 h-6 text-accent" />,
    name: "Git / GitHub & API REST",
    desc: "Suivi de version, gestion des branches, collaboration, consommation d'APIs REST.",
    progress: 82,
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-accent" />,
    name: "Réseaux / CCNA & Fibre",
    desc: "Configuration routeurs/commutateurs, protocoles TCP/IP, IPv4/IPv6, sécurité réseau.",
    progress: 75,
  },
];

const experiences = [
  {
    date: "Janvier 2024 — Présent",
    company: "Salesforce Ecosystem",
    role: "Consultant & Développeur Salesforce",
    desc: "Expertise approfondie dans l'administration et le développement Salesforce. Conception de solutions personnalisées, automatisation des processus (Flows), développement Apex et Lightning Web Components (LWC).",
    tags: ["Salesforce", "Apex", "LWC", "Flow Builder", "Admin"],
    active: true,
  },
  {
    date: "Novembre 2023 — Présent",
    company: "Mehdi Skills (M-IT)",
    role: "Développeur Web",
    desc: "Développement full-stack au sein de la société de services informatiques. Conception et développement d'applications web avec Laravel, PHP et les technologies modernes du front-end.",
    tags: ["Laravel", "PHP", "JavaScript", "HTML5/CSS3", "Bootstrap 5"],
    active: true,
  },
  {
    date: "Février 2024 — Présent",
    company: "Zara / Koton — TEXNOR",
    role: "Conseiller de Vente & Caissier",
    desc: "Direction d'une équipe de représentants des ventes. Développement et mise en œuvre de stratégies commerciales. Préparation de rapports de performances.",
    tags: ["Leadership", "Gestion d'équipe", "Analyse", "Reporting"],
    active: true,
  },
  {
    date: "Juillet 2024 — Présent",
    company: "Stage Laravel / PHP",
    role: "Stagiaire Développeur Back-end",
    desc: "Développement d'applications web avec Laravel et PHP. Définition des besoins, rédaction des spécifications techniques et étude d'architecture.",
    tags: ["Laravel", "PHP", "Spécifications"],
    active: false,
  },
];

const certifications = [
  { issuer: "Cisco Networking Academy", name: "CCNAv7 — Introduction aux Réseaux", date: "✓ Certifié — 02/03/2024" },
  { issuer: "Institut des Nouvelles Technologies (INT)", name: "BTP Informatique de Gestion", date: "✓ Mention Très Bien — 2022-2024" },
  { issuer: "INT / Centre Sectoriel Télécoms (CSFT)", name: "Fibre Optique D1, D2, D3", date: "✓ Certifié Professionnel" },
  { issuer: "M-IT Centre de Formation", name: "Développement Web — HTML5, CSS3, Bootstrap 5, JavaScript, SASS", date: "✓ 100h — 05/07 au 30/10/2023" },
  { issuer: "INT — Institut des Nouvelles Technologies", name: "Anglais B1 – B2", date: "✓ Certifié — Juin 2024" },
  { issuer: "INT / Cyber Security", name: "BTS Réseau et Sécurité", date: "⏳ En cours — 2024-Present" },
];

const projects = [
  {
    title: "Gestion Immobilière",
    desc: "Plateforme complète sous Laravel pour la gestion locative et de vente avec tableau de bord analytique.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1073&auto=format&fit=crop",
    link: "https://github.com/oussema-alaya",
    demoLink: "https://github.com/oussema-alaya",
    tags: ["Laravel", "MySQL", "Bootstrap"]
  },
  {
    title: "Portail Salesforce LWC",
    desc: "Composants Lightning Web personnalisés pour l'optimisation des flux de travail CRM.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1115&auto=format&fit=crop",
    link: "https://github.com/oussema-alaya",
    tags: ["Apex", "LWC", "Salesforce"]
  },
  {
    title: "E-commerce Moderne",
    desc: "Boutique en ligne performante avec panier dynamique et design minimaliste.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1170&auto=format&fit=crop",
    link: "https://github.com/oussema-alaya",
    demoLink: "https://github.com/oussema-alaya",
    tags: ["JavaScript", "SASS", "HTML5"]
  },
  {
    title: "Monitoring Réseau",
    desc: "Tableau de bord de surveillance réseau exploitant les protocoles SNMP et visualisations D3.js.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=1073&auto=format&fit=crop",
    link: "https://github.com/oussema-alaya",
    demoLink: "https://github.com/oussema-alaya",
    tags: ["React", "CCNA", "D3.js"]
  }
];

const testimonials = [
  {
    name: "Jean Dupont",
    role: "Directeur Technique @ TechCorp",
    content: "Oussema est un développeur exceptionnel. Sa maîtrise du développement web et sa capacité à résoudre des problèmes complexes ont été un atout majeur pour notre projet.",
    avatar: "https://picsum.photos/seed/jean/100/100"
  },
  {
    name: "Marie Laurent",
    role: "Chef de Projet @ Innovate",
    content: "Une collaboration fluide et efficace. Oussema comprend parfaitement les besoins métier et les traduit en solutions techniques robustes.",
    avatar: "https://picsum.photos/seed/marie/100/100"
  },
  {
    name: "Ahmed Ben Ali",
    role: "CEO @ StartUp TN",
    content: "Professionnalisme et rigueur sont les mots qui définissent le mieux le travail d'Oussema. Je le recommande vivement pour tout projet web ambitieux.",
    avatar: "https://picsum.photos/seed/ahmed/100/100"
  }
];

function ProjectCard(props: any) {
  const { project, index } = props;
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(project.link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1.2]);
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.div 
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-bg border border-border flex flex-col h-full hover:border-accent/50 transition-all duration-500"
    >
      <div className="aspect-video overflow-hidden relative">
        <motion.img 
          style={{ scale, y }}
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-transparent to-transparent opacity-60" />
        
        {/* Floating Tags on Image */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <span key={tag} className="px-2 py-1 bg-bg/80 backdrop-blur-md border border-border/50 text-[0.5rem] tracking-[0.15em] uppercase text-accent-2">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="font-display text-2xl mb-4 group-hover:text-accent transition-colors duration-300">{project.title}</h3>
        <p className="text-[0.75rem] text-muted leading-relaxed mb-8 flex-grow">
          {project.desc}
        </p>
        
        <div className="pt-6 border-t border-border/50 flex flex-wrap gap-3">
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group/btn relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-surface border border-border overflow-hidden transition-all duration-300 hover:border-accent flex-grow"
          >
            <div className="absolute inset-0 bg-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10 text-[0.65rem] tracking-[0.2em] uppercase font-medium group-hover/btn:text-white transition-colors duration-300">
              Voir le Projet
            </span>
            <Github className="relative z-10 w-4 h-4 group-hover/btn:text-white transition-colors duration-300" />
          </a>

          {project.demoLink && (
            <a 
              href={project.demoLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group/demo relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gold/10 border border-gold/30 overflow-hidden transition-all duration-300 hover:border-gold flex-grow"
            >
              <div className="absolute inset-0 bg-gold translate-y-full group-hover/demo:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 text-[0.65rem] tracking-[0.2em] uppercase font-medium group-hover/demo:text-bg transition-colors duration-300">
                Live Demo
              </span>
              <ExternalLink className="relative z-10 w-4 h-4 group-hover/demo:text-bg transition-colors duration-300" />
            </a>
          )}
          
          <button 
            onClick={handleShare}
            className="group/share relative w-14 h-14 bg-surface border border-border flex items-center justify-center overflow-hidden transition-all duration-300 hover:border-accent shrink-0"
            title="Copier le lien"
          >
            <div className={`absolute inset-0 bg-accent transition-transform duration-300 ${copied ? 'translate-y-0' : 'translate-y-full'} group-hover/share:translate-y-0`} />
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="relative z-10"
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="share"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="relative z-10"
                >
                  <Share2 className="w-4 h-4 group-hover/share:text-white transition-colors duration-300" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Decorative Corner */}
      <div className="absolute bottom-0 right-0 w-12 h-12 pointer-events-none overflow-hidden">
        <div className="absolute bottom-[-24px] right-[-24px] w-12 h-12 bg-accent/10 rotate-45 transform transition-transform duration-500 group-hover:scale-150" />
      </div>
    </motion.div>
  );
}

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 8000);
    return () => clearInterval(timer);
  }, [nextTestimonial]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="noise-overlay" />
      
      {/* Custom Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-screen"
        animate={{ x: mousePos.x - 5, y: mousePos.y - 5 }}
        transition={{ type: "spring", damping: 30, stiffness: 250, mass: 0.5 }}
      />
      <motion.div 
        className="fixed top-0 left-0 w-9 h-9 border border-accent/40 rounded-full pointer-events-none z-[9998]"
        animate={{ x: mousePos.x - 18, y: mousePos.y - 18 }}
        transition={{ type: "spring", damping: 20, stiffness: 150, mass: 0.8 }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] px-6 md:px-12 py-6 flex justify-between items-center border-b border-border/60 backdrop-blur-xl bg-bg/70">
        <div className="font-display text-xl tracking-wider">
          Oussema<span className="text-accent">.</span>dev
        </div>
        <div className="flex items-center gap-6">
          <ul className="hidden md:flex gap-8">
            {["Compétences", "Expériences", "Projets", "Certifications", "Contact"].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item.toLowerCase()}`} 
                  className="text-[0.68rem] tracking-[0.15em] uppercase text-muted hover:text-accent transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="h-4 w-px bg-border hidden md:block" />
          <a href="https://www.linkedin.com/in/oussema-alaya" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 pt-24">
        <div className="hero-bg-grid absolute inset-0 pointer-events-none" />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-radial from-accent/5 to-transparent right-[-100px] top-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col justify-center px-6 md:px-12 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-green-500/30 bg-green-500/5 mb-8 text-[0.65rem] tracking-[0.15em] uppercase text-green-400 w-fit"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Disponible pour missions
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[0.65rem] tracking-[0.25em] uppercase text-accent mb-6 flex items-center gap-3"
          >
            <div className="w-10 h-px bg-accent" />
            Expert Salesforce & Développeur Full-Stack
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[0.6rem] font-bold tracking-widest uppercase mb-4"
          >
            <ShieldCheck className="w-3 h-3" />
            Salesforce Certified
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-normal leading-[1.05] mb-6"
          >
            Oussema<br /><em className="italic text-gold">Alaya</em>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-[0.75rem] text-accent-2 tracking-widest mb-6"
          >
            Technicien professionnel en informatique de gestion
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-muted text-[0.78rem] leading-loose max-w-md mb-8"
          >
            Passionné par la conception d'applications web performantes. Maîtrise de Laravel, PHP, JavaScript et des technologies front-end modernes. Certifié Cisco CCNA et en formation BTS Réseau & Sécurité.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-2 mb-10"
          >
            <div className="flex items-center gap-3 text-[0.72rem] text-muted">
              <MapPin className="w-4 h-4 text-accent" /> Tunis, la Marsa — 2070, Tunisie
            </div>
            <div className="flex items-center gap-3 text-[0.72rem] text-muted">
              <Phone className="w-4 h-4 text-accent" /> +216 99 136 967
            </div>
            <div className="flex items-center gap-3 text-[0.72rem] text-muted">
              <Mail className="w-4 h-4 text-accent" /> alayaoussama97@gmail.com
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a href="#contact" className="px-8 py-3.5 bg-accent text-bg font-medium text-[0.72rem] tracking-widest uppercase hover:bg-transparent hover:text-accent outline outline-1 outline-accent transition-all">
              Me contacter
            </a>
            <a href="https://www.linkedin.com/in/oussema-alaya" target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 bg-surface text-text border border-border font-medium text-[0.72rem] tracking-widest uppercase hover:border-accent hover:text-accent transition-all flex items-center gap-2">
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a href="#" download="CV_Oussema_Alaya.pdf" className="px-8 py-3.5 bg-surface-2 text-gold border border-gold/30 font-medium text-[0.72rem] tracking-widest uppercase hover:bg-gold hover:text-bg transition-all flex items-center gap-2">
              <FileDown className="w-4 h-4" /> Télécharger CV
            </a>
            <a href="#experience" className="px-8 py-3.5 bg-transparent text-muted border border-border font-medium text-[0.72rem] tracking-widest uppercase hover:border-muted hover:text-text transition-all">
              Mon parcours
            </a>
          </motion.div>
        </div>

        <div className="relative flex items-center justify-center p-6 lg:p-12">
          {/* Profile Photo Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full max-w-md aspect-square group"
          >
            <div className="absolute inset-0 border border-accent/20 translate-x-4 translate-y-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
            <div className="absolute inset-0 border border-accent-2/20 -translate-x-4 -translate-y-4 transition-transform group-hover:-translate-x-6 group-hover:-translate-y-6" />
            <div className="relative w-full h-full overflow-hidden bg-surface border border-border flex items-center justify-center">
              <img 
                src="https://picsum.photos/seed/oussema/800/800" 
                alt="Oussema Alaya" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-accent/5 mix-blend-overlay pointer-events-none" />
            </div>

            {/* Floating Code Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-6 md:-right-10 bg-surface border border-border p-6 md:p-8 text-[0.73rem] leading-relaxed shadow-2xl max-w-[280px] md:max-w-[320px] hidden md:block"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-accent to-accent-2" />
              <div className="flex gap-2 mb-6 items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-auto text-muted text-[0.65rem]">oussema.js</span>
              </div>
              <div className="font-mono">
                <span className="text-muted">// Expert Salesforce & Full-Stack</span><br />
                <span className="text-accent-2">const</span> <span className="text-accent">dev</span> = {"{"}<br />
                &nbsp;&nbsp;nom: <span className="text-gold">"Alaya Oussema"</span>,<br />
                &nbsp;&nbsp;expertise: <span className="text-gold">"Salesforce Ecosystem"</span>,<br />
                &nbsp;&nbsp;ville: <span className="text-gold">"Tunis"</span>,<br />
                &nbsp;&nbsp;disponible: <span className="text-[#ff9d7d]">true</span><br />
                {"}"};<span className="inline-block w-0.5 h-4 bg-accent align-middle ml-1 animate-blink" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-2 md:grid-cols-4 border-y border-border"
      >
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-8 md:p-12 border-r border-border last:border-r-0 hover:bg-surface transition-colors group"
          >
            <div className="font-display text-4xl md:text-5xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform origin-left">
              {stat.value}
            </div>
            <div className="text-[0.65rem] tracking-widest uppercase text-muted">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Skills Section */}
      <section id="compétences" className="bg-surface py-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-accent mb-4">// 01 — Compétences techniques</div>
          <h2 className="font-display text-4xl md:text-5xl mb-16">Mon <em className="italic text-gold">arsenal</em> technologique</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {skills.map((skill, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface p-8 hover:bg-surface-2 transition-all group relative overflow-hidden"
              >
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-accent to-accent-2 transition-all duration-500 group-hover:w-full" />
                <div className="mb-4 group-hover:scale-110 transition-transform origin-left">{skill.icon}</div>
                <h3 className="text-[0.82rem] font-medium mb-2">{skill.name}</h3>
                <p className="text-[0.68rem] text-muted leading-relaxed mb-6">{skill.desc}</p>
                <div className="h-0.5 bg-bg w-full">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-linear-to-r from-accent to-accent-2"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section id="expériences" className="py-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-accent mb-4">// 02 — Parcours professionnel</div>
          <h2 className="font-display text-4xl md:text-5xl mb-16">Mes <em className="italic text-gold">expériences</em></h2>
          
          <div className="relative pl-8 border-l border-border space-y-12">
            {experiences.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 10 }}
                viewport={{ once: true }}
                className="relative group cursor-default"
              >
                <div className={`absolute -left-[41px] top-1.5 w-4 h-4 rounded-full border-2 border-accent bg-bg transition-all duration-300 group-hover:scale-125 ${exp.active ? 'bg-accent shadow-[0_0_12px_var(--color-accent)]' : 'group-hover:bg-accent/30'}`} />
                <div className="text-[0.65rem] tracking-widest text-accent uppercase mb-2 transition-colors group-hover:text-accent-2">{exp.date}</div>
                <h3 className="font-display text-2xl mb-1 transition-colors group-hover:text-gold">{exp.company}</h3>
                <div className="text-[0.73rem] text-gold tracking-wider mb-4">{exp.role}</div>
                <p className="text-[0.73rem] text-muted leading-loose max-w-2xl transition-colors group-hover:text-text">{exp.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-surface border border-border text-[0.62rem] tracking-widest uppercase text-muted transition-all group-hover:border-accent/30 group-hover:text-accent">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projets" className="bg-surface py-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-accent mb-4">// 03 — Galerie de projets</div>
          <h2 className="font-display text-4xl md:text-5xl mb-16">Sélection de <em className="italic text-gold">travaux</em></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((project, i) => (
              <ProjectCard key={i} project={project} index={i} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-accent mb-4">// 04 — Formations & Certifications</div>
          <h2 className="font-display text-4xl md:text-5xl mb-16">Diplômes & <em className="italic text-gold">certifications</em></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-bg border border-border p-8 relative overflow-hidden group hover:border-accent-2/40 hover:-translate-y-1 transition-all"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-accent-2 to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-[0.6rem] tracking-widest uppercase text-accent-2 mb-3">{cert.issuer}</div>
                <h3 className="font-display text-lg mb-3 leading-tight">{cert.name}</h3>
                <div className="text-[0.65rem] text-muted">{cert.date}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="bg-surface py-24 px-6 md:px-12 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-accent mb-4">// 05 — Témoignages</div>
          <h2 className="font-display text-4xl md:text-5xl mb-16">Ce qu'ils <em className="italic text-gold">disent</em></h2>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute -top-12 -left-8 text-accent/10">
              <Quote className="w-24 h-24 rotate-180" />
            </div>

            <div className="min-h-[300px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="bg-surface border border-border p-8 md:p-12 relative z-10 w-full"
                >
                  <p className="text-lg md:text-xl italic leading-relaxed text-text mb-8">
                    "{testimonials[currentTestimonial].content}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonials[currentTestimonial].avatar} 
                      alt={testimonials[currentTestimonial].name}
                      className="w-12 h-12 rounded-full border border-accent/20 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-display text-lg text-gold">{testimonials[currentTestimonial].name}</div>
                      <div className="text-[0.65rem] tracking-widest uppercase text-muted">{testimonials[currentTestimonial].role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="flex justify-center md:justify-end gap-4 mt-8">
              <button 
                onClick={prevTestimonial}
                className="w-12 h-12 border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-all group"
                aria-label="Témoignage précédent"
              >
                <ChevronLeft className="w-5 h-5 group-active:scale-90 transition-transform" />
              </button>
              <button 
                onClick={nextTestimonial}
                className="w-12 h-12 border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-all group"
                aria-label="Témoignage suivant"
              >
                <ChevronRight className="w-5 h-5 group-active:scale-90 transition-transform" />
              </button>
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`h-1 transition-all duration-300 ${i === currentTestimonial ? 'w-8 bg-accent' : 'w-2 bg-border hover:bg-muted'}`}
                  aria-label={`Aller au témoignage ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <div className="text-[0.65rem] tracking-[0.25em] uppercase text-accent mb-4">// 06 — Contact</div>
            <h2 className="font-display text-4xl md:text-6xl mb-8 leading-tight">Construisons quelque chose <em className="italic text-gold">ensemble</em></h2>
            <p className="text-muted text-[0.75rem] leading-loose max-w-2xl mx-auto">
              Disponible pour des missions freelance, des collaborations ou des postes en développement web. N'hésitez pas à me contacter via le formulaire ci-dessous ou mes réseaux.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-12 text-left">
              <div>
                <div className="text-[0.6rem] font-mono tracking-widest uppercase text-accent mb-4">Email</div>
                <a href="mailto:alayaoussama97@gmail.com" className="font-display text-2xl italic hover:text-accent transition-colors block">
                  alayaoussama97@gmail.com
                </a>
              </div>
              
              <div>
                <div className="text-[0.6rem] font-mono tracking-widest uppercase text-accent mb-4">Téléphone</div>
                <div className="text-gold text-xl tracking-[0.15em]">+216 99 136 967</div>
              </div>

              <div>
                <div className="text-[0.6rem] font-mono tracking-widest uppercase text-accent mb-4">Langues</div>
                <div className="flex flex-wrap gap-3">
                  <div className="px-4 py-2 border border-border text-[0.62rem] tracking-widest uppercase">Arabe <span className="text-accent ml-1">Natif</span></div>
                  <div className="px-4 py-2 border border-border text-[0.62rem] tracking-widest uppercase">Français <span className="text-accent ml-1">Courant</span></div>
                  <div className="px-4 py-2 border border-border text-[0.62rem] tracking-widest uppercase">Anglais <span className="text-accent ml-1">B1-B2</span></div>
                </div>
              </div>

              <div>
                <div className="text-[0.6rem] font-mono tracking-widest uppercase text-accent mb-4">Réseaux</div>
                <div className="flex gap-6">
                  <a href="https://github.com/oussema-alaya" target="_blank" rel="noopener noreferrer" className="text-[0.65rem] tracking-widest uppercase text-muted hover:text-accent transition-colors">GitHub</a>
                  <a href="https://www.linkedin.com/in/oussema-alaya" target="_blank" rel="noopener noreferrer" className="text-[0.65rem] tracking-widest uppercase text-muted hover:text-accent transition-colors">LinkedIn</a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 bg-surface border border-border p-8 md:p-10 space-y-6 text-left relative"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <MessageSquare className="w-24 h-24" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[0.6rem] font-mono tracking-widest uppercase text-muted">Nom complet</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-bg border border-border px-4 py-3 text-[0.8rem] focus:border-accent outline-hidden transition-colors placeholder:text-muted/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[0.6rem] font-mono tracking-widest uppercase text-muted">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-bg border border-border px-4 py-3 text-[0.8rem] focus:border-accent outline-hidden transition-colors placeholder:text-muted/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[0.6rem] font-mono tracking-widest uppercase text-muted">Sujet</label>
                <input 
                  type="text" 
                  placeholder="Collaboration Salesforce"
                  className="w-full bg-bg border border-border px-4 py-3 text-[0.8rem] focus:border-accent outline-hidden transition-colors placeholder:text-muted/30"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[0.6rem] font-mono tracking-widest uppercase text-muted">Message</label>
                <textarea 
                  rows={5}
                  placeholder="Parlez-moi de votre projet..."
                  className="w-full bg-bg border border-border px-4 py-3 text-[0.8rem] focus:border-accent outline-hidden transition-colors resize-none placeholder:text-muted/30"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-accent text-white font-display text-lg italic hover:bg-accent-2 transition-colors flex items-center justify-center gap-3 group"
              >
                Envoyer le message
                <Send className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.form>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8 text-[0.65rem] text-muted/40 tracking-widest uppercase">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <span>© 2026 Oussema Alaya</span>
          <span className="hidden md:block">Développeur Web · Tunis, la Marsa</span>
          <span className="text-accent/60">Disponible pour missions</span>
        </div>
        
        <div className="flex flex-col items-center gap-3 group">
          <div className="p-2 bg-white rounded-sm opacity-40 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110">
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://ais-pre-2on6ueoqspimr2qqr5q222-105731118473.europe-west3.run.app" 
              alt="QR Code Portfolio"
              className="w-16 h-16"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-[0.55rem] text-muted/30 group-hover:text-accent transition-colors">Scannez pour voir sur mobile</span>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/21699136967"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-[1000] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl group"
      >
        <MessageCircle className="w-8 h-8 text-white" />
        <div className="absolute right-full mr-4 px-4 py-2 bg-surface border border-border text-[0.65rem] tracking-widest uppercase text-text whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Discuter sur WhatsApp
        </div>
      </motion.a>

      {/* AI Chatbot */}
      <Chatbot />
    </div>
  );
}
