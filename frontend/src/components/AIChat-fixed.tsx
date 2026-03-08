import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  type?: string;
}

interface AIChatProps {
  analysis?: any;
  onAnalyze?: () => void;
  loading?: boolean;
}

export function AIChat({ analysis, onAnalyze, loading }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Generate AI responses based on user input and analysis data
  const generateResponse = async (userMessage: string): Promise<string> => {
    const message = userMessage.toLowerCase();

    // Career branch questions
    if (message.includes("ai") || message.includes("intelligence artificielle")) {
      if (analysis?.predictions?.branches?.find((b: any) => b.name === "AI")) {
        const aiBranch = analysis.predictions.branches.find((b: any) => b.name === "AI")!;
        return `🤖 **Intelligence Artificielle** - Probabilité: ${(aiBranch.probability * 100).toFixed(1)}%

L'IA est un domaine en pleine expansion avec d'excellentes perspectives. Voici ce que vous devez savoir :

**Points forts pour vous :**
- Compétences techniques solides (Python, algorithmes)
- Capacité d'adaptation démontrée
- Intérêt pour les technologies avancées

**Compétences à développer :**
${aiBranch.skills_needed.map((skill: string) => "• " + skill).join('\n')}

**Perspectives d'emploi :** Data Scientist, ML Engineer, AI Researcher
**Salaire moyen :** 45-80k€ selon l'expérience

Voulez-vous en savoir plus sur les parcours en IA ?`;
      }
    }

    if (message.includes("cyber") || message.includes("sécurité") || message.includes("security")) {
      if (analysis?.predictions?.branches?.find((b: any) => b.name === "Cyber")) {
        const cyberBranch = analysis.predictions.branches.find((b: any) => b.name === "Cyber")!;
        return `🔒 **Cybersécurité** - Probabilité: ${(cyberBranch.probability * 100).toFixed(1)}%

La cybersécurité est cruciale dans notre monde numérique. Votre profil montre :

**Avantages pour vous :**
- Connaissances en réseaux et systèmes
- Approche méthodique et rigoureuse
- Intérêt pour la protection des données

**Compétences clés :**
${cyberBranch.skills_needed.map((skill: string) => "• " + skill).join('\n')}

**Carrières possibles :** Ethical Hacker, Security Analyst, CISSP
**Salaire moyen :** 40-70k€ selon les certifications

Intéressé par la cybersécurité ?`;
      }
    }

    if (message.includes("dev") || message.includes("développement") || message.includes("development")) {
      if (analysis?.predictions?.branches?.find((b: any) => b.name === "Development")) {
        const devBranch = analysis.predictions.branches.find((b: any) => b.name === "Development")!;
        return `💻 **Développement** - Probabilité: ${(devBranch.probability * 100).toFixed(1)}%

Le développement logiciel offre de nombreuses opportunités créatives :

**Vos atouts :**
- Compétences en programmation (Java, Python)
- Connaissances en bases de données
- Esprit logique et créatif

**Technologies à maîtriser :**
${devBranch.skills_needed.map((skill: string) => "• " + skill).join('\n')}

**Métiers :** Full-Stack Developer, DevOps Engineer, Tech Lead
**Salaire moyen :** 35-65k€ selon l'expertise

Questions sur le développement ?`;
      }
    }

    // Career DNA questions
    if (message.includes("dna") || message.includes("profil") || message.includes("force") || message.includes("faiblesse")) {
      if (analysis?.career_dna) {
        const topStrengths = analysis.career_dna
          .sort((a: any, b: any) => b.score - a.score)
          .slice(0, 3);

        return `🧬 **Votre Profil Career DNA**

Voici vos **3 principales forces** :

${topStrengths.map((dna: any, index: number) => (index + 1) + ". **" + dna.label + "** (" + dna.score + "/100)\n   " + dna.description).join('\n\n')}

**Recommandations personnalisées :**
• Concentrez-vous sur des carrières qui valorisent vos points forts
• Développez les compétences où vous êtes le plus faible
• Cherchez des environnements qui correspondent à votre style de travail

Votre profil suggère une carrière dans ${analysis.primary_branch} ! 🎯`;
      }
    }

    // Recommendations questions
    if (message.includes("recommandation") || message.includes("conseil") || message.includes("formation")) {
      if (analysis?.recommendations) {
        return `📚 **Recommandations Personnalisées**

**Certifications suggérées :**
${analysis.recommendations.certifications.map((cert: string) => "• " + cert).join('\n')}

**Compétences à développer :**
${analysis.recommendations.skills.map((skill: string) => "• " + skill).join('\n')}

**Cours recommandés :**
${analysis.recommendations.courses.map((course: string) => "• " + course).join('\n')}

**Expériences pratiques :**
${analysis.recommendations.experiences.map((exp: string) => "• " + exp).join('\n')}

Ces recommandations sont adaptées à votre profil ${analysis.primary_branch}. Voulez-vous plus de détails sur une certification spécifique ?`;
      }
    }

    // General questions
    if (message.includes("comment") || message.includes("how")) {
      return `🤔 **Comment utiliser EduPath X ?**

Voici un guide rapide :

1. **Remplissez votre profil** dans "Digital Twin"
2. **Analysez vos résultats** - L'IA prédit votre branche idéale
3. **Explorez les visualisations** :
   - Career DNA : Vos forces et faiblesses
   - 3D Explorer : Carrières interactives
   - Future Simulation : Scénarios possibles

4. **Discutez avec moi** pour des conseils personnalisés
5. **Suivez les recommandations** pour votre développement

Quelle partie vous intéresse le plus ?`;
    }

    if (message.includes("pourquoi") || message.includes("why") || message.includes("explication")) {
      if (analysis?.explanations) {
        return `🔍 **Explications de vos Résultats**

${analysis.explanations.ai_recommendation}

**Facteurs clés de votre analyse :**
• Vos notes en programmation (${analysis.raw_input.grades.python}/20)
• Vos intérêts déclarés (${analysis.raw_input.engagement.interests.join(", ")})
• Vos compétences techniques (${analysis.raw_input.engagement.skills.join(", ")}

L'algorithme a considéré plus de 18 critères académiques et personnels pour arriver à ces prédictions. Les résultats sont basés sur des données réelles d'étudiants similaires.

Avez-vous des questions spécifiques sur l'analyse ?`;
      }
    }

    // Default responses
    if (message.includes("salut") || message.includes("bonjour") || message.includes("hello")) {
      return `👋 Bonjour ! Ravi de vous revoir !

${analysis ? "Votre analyse montre une prédilection pour **" + analysis.primary_branch + "** avec " + (analysis.predictions.branches[0].probability * 100).toFixed(1) + "% de probabilité." : "Vous n'avez pas encore fait d'analyse. Allez dans 'Digital Twin' pour commencer !"}

Que souhaitez-vous savoir sur vos perspectives de carrière ?`;
    }

    if (message.includes("merci") || message.includes("thank")) {
      return `🙏 De rien ! Je suis là pour vous aider dans votre parcours professionnel.

N'hésitez pas à me poser d'autres questions sur :
• Les différentes branches (AI, Cyber, Développement)
• Les certifications et formations
• Les perspectives de carrière
• L'interprétation de vos résultats

Bonne continuation dans votre exploration ! 🚀`;
    }

    // Fallback response
    return `🤖 Je suis votre assistant EduPath IA !

Je peux vous aider avec :
• **Analyse de carrière** : Explication de vos prédictions
• **Conseils personnalisés** : Recommandations adaptées à votre profil
• **Informations détaillées** : Sur les branches AI, Cyber, Développement
• **Orientation** : Guide pour utiliser la plateforme

${analysis ? "Votre profil suggère **" + analysis.primary_branch + "** comme voie principale." : "Commencez par faire une analyse dans 'Digital Twin' !"}

Quelle question avez-vous en tête ?`;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const aiResponse = await generateResponse(inputValue);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: "ai",
        timestamp: new Date(),
        type: "analysis"
      };

      setTimeout(() => {
        setMessages(prev => [...prev, aiMessage]);
        setIsTyping(false);
      }, 1000 + Math.random() * 1000);

    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Désolé, je rencontre un problème technique. Veuillez réessayer.",
        sender: "ai",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const messageAnimation = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 }
  };

  const typingAnimation = {
    initial: { opacity: 0 },
    animate: { opacity: 1 }
  };

  const bounceDelays = {
    delay1: { animationDelay: '0.1s' },
    delay2: { animationDelay: '0.2s' }
  };

  return (
    <div className="glass-panel h-full flex flex-col">
      <div className="panel-header">
        <div>
          <p className="panel-title">AI Career Assistant</p>
          <h2 className="font-display text-xl text-slate-50">
            Conseiller IA Personnalisé
          </h2>
        </div>
        <span className="badge-pill">Chat IA</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              {...messageAnimation}
              className={"flex " + (message.sender === "user" ? "justify-end" : "justify-start")}
            >
              <div
                className={
                  "max-w-[80%] rounded-2xl px-4 py-3 " + (
                    message.sender === "user"
                      ? "bg-cyan-500 text-white ml-4"
                      : "bg-slate-800/80 text-slate-200 mr-4"
                  )}
              >
                <div className="whitespace-pre-line text-sm leading-relaxed">
                  {message.content}
                </div>
                <div className={
                  "text-xs mt-2 opacity-70 " + (message.sender === "user" ? "text-cyan-100" : "text-slate-400")}>
                  {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            {...typingAnimation}
            className="flex justify-start"
          >
            <div className="bg-slate-800/80 rounded-2xl px-4 py-3 mr-4">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={bounceDelays.delay1}></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={bounceDelays.delay2}></div>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-slate-700/50 p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Posez-moi une question sur votre carrière..."
            className="flex-1 rounded-xl bg-slate-800/50 border border-slate-700 px-4 py-3 text-sm text-slate-200 placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors"
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isTyping ? "..." : "Envoyer"}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "Explique-moi mes résultats",
            "Que faire pour l'IA ?",
            "Conseils pour ma carrière",
            "Quelles certifications ?"
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInputValue(suggestion)}
              className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs text-slate-300 hover:border-cyan-400 hover:bg-cyan-500/10 transition-colors"
              disabled={isTyping}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}