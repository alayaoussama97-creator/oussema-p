import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Loader2, User, Bot } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are an AI assistant for Oussema Alaya's portfolio. Your goal is to answer questions about Oussema's skills, experience, and certifications.
Be professional, helpful, and concise. Answer in the same language as the user (French or English).

Information about Oussema Alaya:
- Name: Oussema Alaya
- Role: Expert Salesforce & Développeur Full-Stack
- Location: Tunis, la Marsa, Tunisie
- Contact: alayaoussama97@gmail.com, +216 99 136 967
- Languages: Arabe (Natif), Français (Courant), Anglais (B1-B2)

Skills:
- Salesforce Ecosystem: Administration, Apex, Lightning Web Components (LWC), Flow Builder.
- Web Development: Laravel, PHP, JavaScript ES6+, HTML5, CSS3, SASS, Bootstrap 5.
- Databases: MySQL, Eloquent ORM.
- Tools: Git, GitHub, REST APIs.
- Networking: Cisco CCNA, Fibre Optique (D1, D2, D3), Network Security.

Experience:
- Consultant & Développeur Salesforce (Jan 2024 - Present): Expertise in Salesforce administration and development (Apex, LWC, Flows).
- Développeur Web at Mehdi Skills (Nov 2023 - Present): Full-stack development with Laravel and PHP.
- Conseiller de Vente & Caissier at Zara / Koton (Feb 2024 - Present): Team leadership and sales strategy.
- Stagiaire Développeur Back-end (July 2024 - Present): Laravel/PHP development.

Certifications:
- CCNAv7 — Introduction aux Réseaux (Cisco Networking Academy)
- BTP Informatique de Gestion (Mention Très Bien)
- Fibre Optique D1, D2, D3 (Certifié Professionnel)
- Développement Web (100h - HTML, CSS, JS, Bootstrap, SASS)
- Anglais B1 – B2 (Certifié)
- BTS Réseau et Sécurité (En cours)

If you don't know the answer or if the question is not related to Oussema, politely say that you are only here to talk about Oussema's professional profile.
`;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Bonjour ! Je suis l'assistant d'Oussema. Comment puis-je vous aider aujourd'hui ?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      const model = "gemini-3-flash-preview";
      
      const chat = ai.chats.create({
        model: model,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
        history: messages.map(m => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }]
        }))
      });

      const result = await chat.sendMessage({ message: userMessage });
      const botResponse = result.text || "Désolé, je n'ai pas pu générer de réponse.";
      
      setMessages(prev => [...prev, { role: "bot", text: botResponse }]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages(prev => [...prev, { role: "bot", text: "Une erreur est survenue. Veuillez réessayer plus tard." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 left-8 z-[1000] w-16 h-16 bg-accent rounded-full flex items-center justify-center shadow-2xl group"
      >
        {isOpen ? <X className="w-8 h-8 text-bg" /> : <MessageCircle className="w-8 h-8 text-bg" />}
        <div className="absolute left-full ml-4 px-4 py-2 bg-surface border border-border text-[0.65rem] tracking-widest uppercase text-text whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          {isOpen ? "Fermer le chat" : "Discuter avec l'IA"}
        </div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, x: -20 }}
            animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.95, x: -20 }}
            className="fixed bottom-28 left-8 z-[1000] w-[350px] max-w-[calc(100vw-4rem)] h-[500px] bg-surface border border-border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-border bg-bg/50 backdrop-blur-md flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <div className="text-[0.7rem] font-bold tracking-widest uppercase">Assistant IA</div>
                  <div className="text-[0.6rem] text-green-400 flex items-center gap-1 uppercase tracking-tighter">
                    <div className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                    En ligne
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-muted hover:text-text transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-border"
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === "user" ? "bg-accent/20" : "bg-surface-2 border border-border"}`}>
                      {msg.role === "user" ? <User className="w-3 h-3 text-accent" /> : <Bot className="w-3 h-3 text-accent-2" />}
                    </div>
                    <div className={`p-3 text-[0.72rem] leading-relaxed ${
                      msg.role === "user" 
                        ? "bg-accent text-bg" 
                        : "bg-surface-2 border border-border text-muted"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-center bg-surface-2 border border-border p-3">
                    <Loader2 className="w-3 h-3 text-accent animate-spin" />
                    <span className="text-[0.65rem] text-muted uppercase tracking-widest">Réflexion...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-border bg-bg/50">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Posez une question..."
                  className="w-full bg-surface-2 border border-border px-4 py-3 pr-12 text-[0.72rem] focus:outline-none focus:border-accent transition-colors placeholder:text-muted/50"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-accent hover:text-accent-2 disabled:text-muted transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-2 text-[0.55rem] text-muted/40 uppercase tracking-widest text-center">
                Propulsé par Gemini AI
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
