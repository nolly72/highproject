'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Zap, Shield, Check, Globe, BarChart3, Lock, X, Menu } from 'lucide-react';

export default function NollyAI() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "Nolly AI: Анализирую стиль бренда... Генерирую пост для Instagram...";

  // Эффект печатной машинки для Dashboard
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
    <div className="min-h-screen bg-[#030303] text-white selection:bg-purple-500/30 overflow-x-hidden font-sans">
      
      {/* --- МОДАЛЬНОЕ ОКНО (Lead Capture) --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-[#0A0A0A] border border-white/10 p-8 rounded-[2.5rem] shadow-2xl"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
                <X size={20} />
              </button>
              <h3 className="text-2xl font-bold mb-2">Начни с Nolly.ai</h3>
              <p className="text-gray-500 text-sm mb-6">Получи ранний доступ к AI-движку нового поколения.</p>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Твой email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500/50 transition-all text-sm" />
                <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-purple-500/20">
                  Попробовать бесплатно
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Background Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-50 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto backdrop-blur-md sticky top-0 border-b border-white/5">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-sm font-black text-white">N</span>
          </div>
          nolly.ai
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Возможности</a>
          <a href="#pricing" className="hover:text-white transition-colors">Тарифы</a>
          <a href="#" className="hover:text-white transition-colors">API</a>
        </div>

        <div className="flex gap-4">
          <button onClick={() => setIsModalOpen(true)} className="px-5 py-2 bg-white text-black rounded-full transition-all text-sm font-bold hover:bg-gray-200">
            Get Started
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            <Menu />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto pt-24 px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-400 mb-8"
        >
          <Sparkles size={14} /> New: Nolly AI 2.0 Engine is Live
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[0.95]"
        >
          Scale your brand with <br />
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Intelligence.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium"
        >
          Nolly.ai — персональный ИИ, который обучается на вашем стиле. Автоматизация контента нового уровня.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-24">
          <button onClick={() => setIsModalOpen(true)} className="group px-8 py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all">
            Начать проект <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all backdrop-blur-sm">
            Демонстрация
          </button>
        </div>

        {/* Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="relative max-w-5xl mx-auto p-2 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-sm"
        >
          <div className="bg-[#050505] rounded-[1.8rem] overflow-hidden border border-white/5">
            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-white/[0.02]">
              <div className="w-3 h-3 rounded-full bg-red-500/30" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
              <div className="w-3 h-3 rounded-full bg-green-500/30" />
              <span className="ml-4 text-[10px] text-gray-600 font-mono tracking-widest uppercase">Nolly_Core_v2.terminal</span>
            </div>
            <div className="p-8 h-64 flex flex-col items-start justify-center text-left">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 bg-purple-500 animate-pulse rounded-full" />
                  <p className="text-purple-400 font-mono text-sm uppercase tracking-tighter">System Active</p>
                </div>
                <p className="text-xl md:text-2xl font-mono text-gray-300 italic">
                  {typedText}<span className="animate-ping">_</span>
                </p>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto py-40 px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
                { icon: <Zap className="text-purple-400" />, title: "Instant AI", desc: "Генерация смыслов за доли секунды." },
                { icon: <Shield className="text-blue-400" />, title: "Brand Safe", desc: "Ваш tone-of-voice всегда под защитой." },
                { icon: <Globe className="text-emerald-400" />, title: "Global Scale", desc: "Поддержка 50+ языков с учетом культурного кода." }
            ].map((f, i) => (
                <motion.div whileHover={{ y: -5 }} key={i} className="group p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all">
                    <div className="mb-4 bg-white/5 w-fit p-3 rounded-2xl">{f.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
            ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto py-24 px-8 border-t border-white/5">
        <h2 className="text-4xl font-black text-center mb-16 italic tracking-tight">Pricing Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`relative p-10 rounded-[2.5rem] border ${plan.popular ? 'border-purple-500 bg-purple-500/5 shadow-2xl shadow-purple-500/10' : 'border-white/10 bg-white/5'}`}>
              {plan.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-500 px-4 py-1 rounded-full text-[10px] font-black uppercase">Most Popular</span>}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="text-5xl font-black mb-8">${plan.price}<span className="text-base font-normal text-gray-500 italic">/mo</span></div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-gray-400">
                    <Check size={16} className="text-purple-500" /> {feat}
                  </li>
                ))}
              </ul>
              <button onClick={() => setIsModalOpen(true)} className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.popular ? 'bg-purple-500 hover:bg-purple-600 shadow-xl shadow-purple-500/20' : 'bg-white/10 hover:bg-white/20'}`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center">
        <div className="text-xl font-bold tracking-tighter mb-4 italic">nolly.ai</div>
        <p className="text-gray-600 text-xs uppercase tracking-[0.2em]">Designed & Coded by Nolly — 2025</p>
      </footer>
    </div>
  );
}
