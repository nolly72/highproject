'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Zap, Shield, Check, BarChart3, MessageSquare, Target, Layers } from 'lucide-react';

export default function NollyAI() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Nolly AI: Генерирую пост для твоего бренда в стиле Cyberpunk...";

  // Эффект печатающегося текста для Dashboard
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) i = 0;
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const plans = [
    { name: "Starter", price: "0", features: ["5 AI Generations", "Standard Speed", "Community Support"] },
    { name: "Pro", price: "49", features: ["Unlimited AI", "Priority Engine", "Brand Voice Sync", "Analytics"], popular: true },
    { name: "Enterprise", price: "Custom", features: ["Dedicated Server", "API Access", "Custom Training", "24/7 Support"] }
  ];

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-purple-500/30 font-sans selection:text-white">
      {/* Background Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-600/10 blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-50 flex justify-between items-center px-8 py-5 max-w-7xl mx-auto backdrop-blur-xl sticky top-0 border-b border-white/5">
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
            <span className="text-sm">N</span>
          </div>
          nolly.ai
        </motion.div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Возможности</a>
          <a href="#pricing" className="hover:text-white transition-colors">Цены</a>
          <a href="#" className="hover:text-white transition-colors">Кейсы</a>
        </div>
        <button className="px-6 py-2.5 bg-white text-black hover:bg-gray-200 rounded-full transition-all text-sm font-bold shadow-xl shadow-white/5">
          Начать бесплатно
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto pt-24 px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 text-xs font-semibold text-purple-300 mb-8 uppercase tracking-widest"
        >
          <Sparkles size={14} className="animate-pulse" /> New: Nolly Engine 3.0
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[0.95]"
        >
          Your Brand. <br />
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent italic">
            Automated.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium"
        >
          Nolly.ai обучается на вашем стиле письма и создает контент, который невозможно отличить от человеческого.
        </motion.p>

        {/* Dashboard UI Simulation */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative max-w-5xl mx-auto p-2 bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-[2rem] backdrop-blur-2xl shadow-2xl"
        >
          <div className="bg-[#0A0A0A] rounded-[1.8rem] overflow-hidden border border-white/5">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/[0.02]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              </div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Nolly Control Panel v2.0</div>
              <Layers size={16} className="text-gray-600" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 h-[400px]">
              <aside className="border-r border-white/5 p-6 hidden md:block text-left">
                <div className="space-y-4">
                  {[1,2,3,4].map(i => <div key={i} className="h-2 w-full bg-white/5 rounded-full" />)}
                  <div className="pt-8 space-y-4">
                    <div className="h-8 w-8 bg-purple-500/20 rounded-lg animate-pulse" />
                    <div className="h-8 w-8 bg-blue-500/20 rounded-lg" />
                  </div>
                </div>
              </aside>
              
              <section className="col-span-3 p-8 flex flex-col text-left">
                <div className="flex items-center gap-3 mb-6">
                  <div className="px-3 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded text-[10px] font-bold">ACTIVE</div>
                  <div className="text-sm font-mono text-gray-400 italic">{typedText}<span className="animate-ping">|</span></div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-auto">
                  <div className="h-32 bg-white/[0.03] border border-white/5 rounded-xl p-4 flex flex-col justify-end">
                    <BarChart3 className="text-purple-500 mb-2" />
                    <div className="text-xs text-gray-500 uppercase">Рост охватов</div>
                    <div className="text-xl font-bold">+124%</div>
                  </div>
                  <div className="h-32 bg-white/[0.03] border border-white/5 rounded-xl p-4 flex flex-col justify-end">
                    <MessageSquare className="text-blue-500 mb-2" />
                    <div className="text-xs text-gray-500 uppercase">Генераций сегодня</div>
                    <div className="text-xl font-bold">1,284</div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto py-40 px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Почему выбирают Nolly</h2>
          <p className="text-gray-500">Технологии, которые работают на ваш результат</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard icon={<Target className="text-purple-500" />} title="Точное попадание" desc="ИИ анализирует вашу аудиторию и пишет посты, которые закрывают на сделку." />
          <FeatureCard icon={<Zap className="text-yellow-500" />} title="Молниеносно" desc="Забудьте про недели ожидания от копирайтеров. Получайте текст за секунды." />
          <FeatureCard icon={<Shield className="text-blue-500" />} title="Безопасно" desc="Ваши коммерческие тайны остаются внутри вашей компании. Мы не храним логи." />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center">
         <p className="text-gray-500 text-sm font-medium tracking-widest uppercase">
           Created with Power by <span className="text-white">NOLLY</span> — 2025
         </p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-purple-500/30 transition-all group"
    >
      <div className="mb-4 p-3 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-500 leading-relaxed italic">{desc}</p>
    </motion.div>
  );
}
