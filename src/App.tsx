/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Calendar, 
  Code2, 
  Cloud, 
  Layout, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  ChevronDown,
  ExternalLink,
  BrainCircuit,
  Trophy,
  Timer,
  Lock,
  Unlock,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface DayPlan {
  id: string;
  topic: string;
  focus: 'BE' | 'FE' | 'CLOUD' | 'PRINCIPLE';
  hours: number;
}

interface Week {
  id: number;
  title: string;
  days: DayPlan[];
  checkpoint: string;
}

interface Month {
  id: number;
  slug: 'frontend' | 'backend' | 'fullstack';
  title: string;
  description: string;
  icon: React.ReactNode;
  weeks: Week[];
}

// --- Data ---
const ROADMAP_DATA: Month[] = [
  {
    id: 1,
    slug: 'frontend',
    title: "Mês I: Frontend Pro (React + TS)",
    description: "FOCO TOTAL: Dominando hooks, arquitetura e integração para sua demanda imediata.",
    icon: <Layout className="w-6 h-6" />,
    weeks: [
      {
        id: 1,
        title: "TypeScript & Fundamentos Vite",
        checkpoint: "Componente React que aceita Generics sem erro de 'any'.",
        days: [
          { id: 'fe-d1', topic: "Vite + TS Setup: Atomic Design vs Modules.", focus: 'FE', hours: 1 },
          { id: 'fe-d2', topic: "Interfaces vs Types no React.", focus: 'FE', hours: 1 },
          { id: 'fe-d3', topic: "Generics: Componentes Reutilizáveis.", focus: 'FE', hours: 1 },
          { id: 'fe-d4', topic: "Props Typing: FC, Children, HTML inheritance.", focus: 'FE', hours: 1 },
          { id: 'fe-d5', topic: "Enums & Literal Types p/ estados de UI.", focus: 'FE', hours: 1 },
          { id: 'fe-d6', topic: "PROJETO: Design System tipado 100%.", focus: 'FE', hours: 2 },
          { id: 'fe-d7', topic: "DOCS: Utility Types (Omit, Pick, Partial).", focus: 'FE', hours: 2 },
        ]
      },
      {
        id: 2,
        title: "Hooks & Gerenciamento de Estado",
        checkpoint: "Hook customizado 'useAuth' que gerencia a sessão do app.",
        days: [
          { id: 'fe-d8', topic: "useState & useEffect: Anatomia de renders.", focus: 'FE', hours: 1 },
          { id: 'fe-d9', topic: "useMemo & useCallback: Performance real.", focus: 'FE', hours: 1 },
          { id: 'fe-d10', topic: "useRef: Manipulação de DOM.", focus: 'FE', hours: 1 },
          { id: 'fe-d11', topic: "Custom Hooks: Extraindo lógica.", focus: 'FE', hours: 1 },
          { id: 'fe-d12', topic: "Context API: Estado global s/ Redux.", focus: 'FE', hours: 1 },
          { id: 'fe-d13', topic: "PROJETO: Dash de Autenticação (Session Context).", focus: 'FE', hours: 2 },
          { id: 'fe-d14', topic: "DEBUG: React Dev Tools renders.", focus: 'FE', hours: 2 },
        ]
      },
      {
        id: 3,
        title: "Integração & Axios",
        checkpoint: "Login salvando token no LocalStorage manualmente.",
        days: [
          { id: 'fe-d15', topic: "Axios: Interceptors p/ JWT auth.", focus: 'FE', hours: 1 },
          { id: 'fe-d16', topic: "Error Handling unificado (401, 500).", focus: 'FE', hours: 1 },
          { id: 'fe-d17', topic: "React Router: Dynamic & Protected routes.", focus: 'FE', hours: 1 },
          { id: 'fe-d18', topic: "Forms: React Hook Form vs Zod.", focus: 'FE', hours: 1 },
          { id: 'fe-d19', topic: "Zod: Validação de Schema no Front.", focus: 'FE', hours: 1 },
          { id: 'fe-d20', topic: "PROJETO: Login Page conectando na API.", focus: 'FE', hours: 2 },
          { id: 'fe-d21', topic: "NETWORK: Analisar payloads no DevTools.", focus: 'FE', hours: 2 },
        ]
      },
      {
        id: 4,
        title: "Arquitetura Front Completa",
        checkpoint: "CRUD completo integrado com feedback visual.",
        days: [
          { id: 'fe-d22', topic: "Services Layer: Isolar chamadas API.", focus: 'FE', hours: 1 },
          { id: 'fe-d23', topic: "Patterns: Render Props vs Composition.", focus: 'FE', hours: 1 },
          { id: 'fe-d24', topic: "Toasts Globais & Feedback UI.", focus: 'FE', hours: 1 },
          { id: 'fe-d25', topic: "Design System Integrado.", focus: 'FE', hours: 1 },
          { id: 'fe-d26', topic: "Criação de Listagens complexas.", focus: 'FE', hours: 1 },
          { id: 'fe-d27', topic: "PROJETO: Dashboard de Produtos Full.", focus: 'FE', hours: 2 },
          { id: 'fe-d28', topic: "RECURSOS: Clean Architecture no Front.", focus: 'FE', hours: 2 },
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'backend',
    title: "Mês II: .NET Mastery (C# 12+)",
    description: "Dominando ASP.NET Core, Injeção de Dependência e Database.",
    icon: <Code2 className="w-6 h-6" />,
    weeks: [
      {
        id: 5,
        title: "Arquitetura do Host & Middleware",
        checkpoint: "Explicar middleware pipeline sem olhar no Google.",
        days: [
          { id: 'be-d1', topic: "Program.cs: Builder vs WebApplication.", focus: 'BE', hours: 1 },
          { id: 'be-d2', topic: "DI Lifetimes: Scoped, Singleton, Transient.", focus: 'BE', hours: 1 },
          { id: 'be-d3', topic: "Options Pattern & Configuration.", focus: 'BE', hours: 1 },
          { id: 'be-d4', topic: "Routing & Attribute Controllers.", focus: 'BE', hours: 1 },
          { id: 'be-d5', topic: "Logging: ILogger & Serilog.", focus: 'BE', hours: 1 },
          { id: 'be-d6', topic: "PROJETO: API do zero sem template.", focus: 'BE', hours: 2 },
          { id: 'be-d7', topic: "DOCS: ASP.NET Core Pipeline Docs.", focus: 'BE', hours: 2 },
        ]
      }
      // Outras semanas simplificadas para brevidade mas mantendo estrutura
    ]
  },
  {
    id: 3,
    slug: 'fullstack',
    title: "Mês III: Cloud & DevOps Engineer",
    description: "Azure, Docker, CI/CD e SOLID.",
    icon: <ShieldCheck className="w-6 h-6" />,
    weeks: [
      {
        id: 9,
        title: "SOLID & Clean Architecture",
        checkpoint: "Refatorar API aplicando todos os princípios SOLID.",
        days: [
          { id: 'fs-d1', topic: "SRP & OCP in C#.", focus: 'PRINCIPLE', hours: 1 },
          { id: 'fs-d2', topic: "LSP & ISP Principles.", focus: 'PRINCIPLE', hours: 1 },
          { id: 'fs-d3', topic: "Dependency Inversion deep dive.", focus: 'PRINCIPLE', hours: 1 },
          { id: 'fs-d4', topic: "Slim Controllers refactoring.", focus: 'PRINCIPLE', hours: 1 },
          { id: 'fs-d5', topic: "Design Patterns: Factory & Strategy.", focus: 'PRINCIPLE', hours: 1 },
          { id: 'fs-d6', topic: "PROJETO: Domain Layer Isolation.", focus: 'PRINCIPLE', hours: 2 },
          { id: 'fs-d7', topic: "READ: Clean Code Book Intro.", focus: 'PRINCIPLE', hours: 2 },
        ]
      }
    ]
  }
];

const ANTI_AI_TIPS = [
  { title: "Mão na Massa", text: "Escreva o código primeiro. Só use a IA para explicar erros de compilação raros." },
  { title: "Rubber Ducking", text: "Explique em voz alta o que cada linha do Program.cs faz antes de rodar." },
  { title: "Debug Manual", text: "Use breakpoints. Evite perguntar 'por que não funciona', descubra no Debugger." },
  { title: "Pseudocódigo", text: "Desenhe a lógica no papel antes de abrir o VS Code." }
];

const RESOURCES = [
  { name: "Balta.io (Backend)", url: "https://balta.io", type: "Gratuito/Pago" },
  { name: "Máquina de Destruição (Arquitetura)", url: "https://www.youtube.com/@maquinadedestruicao", type: "YouTube" },
  { name: "Eduardo Pires (Clean Architecture)", url: "https://eduardopires.net.br/", type: "Docs/Blog" },
  { name: "Filipe Deschamps (Frontend/Geral)", url: "https://www.youtube.com/@FilipeDeschamps", type: "YouTube" },
  { name: "Microsoft Learn .NET", url: "https://learn.microsoft.com/pt-br/dotnet/", type: "Doc Oficial" },
  { name: "React Doc Beta", url: "https://react.dev", type: "Doc Oficial" }
];

// --- Components ---

const FocusBadge = ({ type }: { type: DayPlan['focus'] }) => {
  const styles = {
    BE: "bg-blue-900/40 text-blue-300 border-blue-500/50",
    FE: "bg-emerald-900/40 text-emerald-300 border-emerald-500/50",
    CLOUD: "bg-purple-900/40 text-purple-300 border-purple-500/50",
    PRINCIPLE: "bg-amber-900/40 text-amber-300 border-amber-500/50",
  };
  const labels = { BE: "Backend", FE: "Frontend", CLOUD: "Ops", PRINCIPLE: "Arq" };
  
  return (
    <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border ${styles[type]}`}>
      {labels[type]}
    </span>
  );
};

export default function App() {
  const [activeMonth, setActiveMonth] = useState(0);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar progresso inicial do localStorage
  useEffect(() => {
    const savedMonth = localStorage.getItem('roadmap_activeMonth');
    const savedIds = localStorage.getItem('roadmap_completedIds');

    if (savedMonth !== null) setActiveMonth(parseInt(savedMonth, 10));
    if (savedIds !== null) {
      try {
        const parsed = JSON.parse(savedIds);
        if (Array.isArray(parsed)) setCompletedIds(new Set(parsed));
      } catch (e) {
        console.error("Erro ao recuperar progresso:", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Salvar progresso automaticamente quando houver mudanças
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('roadmap_activeMonth', activeMonth.toString());
    localStorage.setItem('roadmap_completedIds', JSON.stringify(Array.from(completedIds)));
  }, [activeMonth, completedIds, isLoaded]);

  // Flatten current month's days for easier trail navigation
  const currentMonthDays = ROADMAP_DATA[activeMonth].weeks.flatMap(w => w.days);

  // Derive character position from completed items in the current month
  const firstIncompleteIdx = currentMonthDays.findIndex(day => !completedIds.has(day.id));
  const characterPos = firstIncompleteIdx === -1 ? currentMonthDays.length : firstIncompleteIdx;

  const toggleComplete = (id: string) => {
    setCompletedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-bento-bg text-slate-200 font-sans p-4 md:p-10 selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/30 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-2"
            >
              <Zap className="w-5 h-5 text-blue-400 fill-blue-400" />
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-[.3em]">Jornada de Especialista</span>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none">
              TRILHA DE <span className="text-blue-500">CONQUISTA</span>
            </h1>
            <p className="text-slate-400 mt-4 max-w-lg font-medium text-sm leading-relaxed">
              O "Roadmap Gamer" para sua independência técnica. Começando pelo <span className="text-emerald-400">Frontend</span> para atender sua urgência no trabalho.
            </p>
          </div>

          <div className="flex gap-2">
            {ROADMAP_DATA.map((month, idx) => (
              <button
                key={month.id}
                onClick={() => setActiveMonth(idx)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeMonth === idx 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'bg-white/5 text-slate-500 hover:bg-white/10'
                }`}
              >
                Mês {idx + 1}
              </button>
            ))}
          </div>
        </header>

        {/* Trail Map Container */}
        <div className="bento-card bg-slate-950/40 relative min-h-[80vh] flex flex-col items-center py-20 px-4 md:px-10 overflow-hidden">
          
          <div className="relative w-full max-w-2xl">
            {/* SVG Trail Path */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none stroke-blue-900/30 fill-none" 
              viewBox="0 0 200 1000" 
              preserveAspectRatio="none"
            >
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2 }}
                d="M100,0 C180,100 20,200 100,300 C180,400 20,500 100,600 C180,700 20,800 100,900" 
                strokeWidth="4" 
                strokeDasharray="8,8"
              />
            </svg>

            {/* Nodes */}
            <div className="relative flex flex-col items-center space-y-24">
              {currentMonthDays.map((day, idx) => {
                const isCompleted = completedIds.has(day.id);
                const isCurrent = idx === characterPos;
                const isLocked = idx > characterPos;

                // Alternate x positions (Serpentine effect)
                const xOffset = idx % 2 === 0 ? 'translate-x-12 md:translate-x-32' : '-translate-x-12 md:-translate-x-32';

                return (
                  <div key={day.id} className={`relative z-10 flex flex-col items-center group ${xOffset}`}>
                    {/* Node Pointer/Circle */}
                    <button
                      onClick={() => toggleComplete(day.id)}
                      disabled={isLocked}
                      className={`w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all duration-500 relative ${
                        isCompleted 
                          ? 'bg-blue-600 border-blue-400 rotate-[360deg]' 
                          : isCurrent 
                            ? 'bg-slate-900 border-blue-500 animate-pulse scale-110' 
                            : 'bg-slate-950 border-slate-800'
                      }`}
                    >
                      {isCompleted ? <Trophy className="w-5 h-5 text-white" /> : <Code2 className={`w-5 h-5 ${isLocked ? 'text-slate-800' : 'text-blue-500'}`} />}
                      
                      {/* Character Pin */}
                      {isCurrent && (
                        <motion.div 
                          layoutId="character-pin"
                          className="absolute -top-12 flex flex-col items-center gap-1"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        >
                          <div className="bg-emerald-500 text-black text-[8px] font-black px-2 py-1 rounded uppercase animate-bounce">Você Aqui</div>
                          <ChevronDown className="w-4 h-4 text-emerald-500" />
                        </motion.div>
                      )}
                    </button>

                    {/* Popover Detail */}
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      className={`mt-4 p-4 rounded-2xl border bg-slate-950/80 backdrop-blur-md w-64 md:w-80 shadow-2xl transition-all ${
                        isCurrent ? 'border-blue-500/50 scale-105' : isCompleted ? 'border-emerald-500/20' : 'border-white/5 opacity-40 grayscale'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Etapa {idx + 1}</span>
                        <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                          day.focus === 'FE' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {day.focus === 'FE' ? 'Frontend' : 'Backend'}
                        </div>
                      </div>
                      <h3 className={`font-bold text-sm mb-2 ${isCurrent || isCompleted ? 'text-white' : 'text-slate-500'}`}>
                        {day.topic}
                      </h3>
                      <div className="flex items-center gap-3 mt-4">
                        <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                          <Timer className="w-3 h-3" />
                          {day.hours}h
                        </div>
                        {isCurrent && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleComplete(day.id); }}
                            className="ml-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest transition-all"
                          >
                            <Unlock className="w-3 h-3" /> Concluir
                          </button>
                        )}
                        {isCompleted && (
                          <div className="ml-auto text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> Mastered
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Locked View Blocker (Subtile) */}
          <div className="mt-20 p-10 text-center border-t border-white/5 w-full">
            <h4 className="text-xs font-black text-slate-700 uppercase tracking-[0.5em]">Próximos Mundos</h4>
            <div className="flex justify-center gap-10 mt-10 opacity-20 grayscale">
              <Code2 className="w-12 h-12" />
              <Cloud className="w-12 h-12" />
              <ShieldCheck className="w-12 h-12" />
            </div>
          </div>
        </div>

        {/* Footer Meta */}
        <footer className="mt-12 py-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 bg-slate-900 rounded-xl border border-white/5 flex items-center justify-center text-slate-500">
               <AlertTriangle className="w-5 h-5" />
             </div>
             <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Protocolo Anti-IA Ativo</p>
               <p className="text-[10px] text-slate-600 italic">Desative o Copilot para as etapas marcadas em Azul.</p>
             </div>
          </div>
          <div className="text-[10px] text-slate-700 font-mono tracking-tighter">
            90_DAYS_ROADMAP // VERSION.2.4.0_STABLE
          </div>
        </footer>
      </div>
    </div>
  );
}
