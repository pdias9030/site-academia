/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Flame, 
  Star, 
  Users, 
  Dumbbell, 
  Play, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  MapPin, 
  AlertCircle, 
  Award, 
  Apple, 
  Check, 
  HelpCircle, 
  ChevronRight,
  TrendingUp,
  MapPinned,
  Utensils,
  Clock,
  Car,
  Home,
  X
} from 'lucide-react';
import { Language, Theme, ActiveView } from './types';
import { translations } from './translations';
import Header from './components/Header';
import Modalities from './components/Modalities';
import Differentials from './components/Differentials';
import Plans from './components/Plans';
import Footer from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('pt');
  const [theme, setTheme] = useState<Theme>('dark');
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [justBookedModality, setJustBookedModality] = useState<string>('');
  const [showNotification, setShowNotification] = useState<boolean>(false);
  const [showFloatingMenu, setShowFloatingMenu] = useState<boolean>(false);
  
  // Interactive Plan Finder Quiz state
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [quizStep, setQuizStep] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  
  const quizQuestions = [
    {
      question: {
        pt: 'Qual é o seu principal objetivo na academia?',
        en: 'What is your main objective at the gym?',
        es: '¿Cuál es tu principal objetivo en el gimnasio?'
      },
      options: [
        { id: 'hypertrophy', label: { pt: 'Hipertrofia e força', en: 'Hypertrophy & strength', es: 'Hipertrofia y fuerza' } },
        { id: 'conditioning', label: { pt: 'Condicionamento físico e queima calórica', en: 'Fitness conditioning & weight loss', es: 'Acondicionamiento físico y perder peso' } },
        { id: 'health', label: { pt: 'Qualidade de vida, saúde e flexibilidade', en: 'Quality of life, health & flexibility', es: 'Calidad de vida, salud y flexibilidad' } }
      ]
    },
    {
      question: {
        pt: 'Quantos dias por semana você pretende treinar?',
        en: 'How many days per week do you intend to train?',
        es: '¿Cuántos días por semana planeas entrenar?'
      },
      options: [
        { id: 'occasional', label: { pt: '1 a 2 vezes por semana', en: '1 to 2 times a week', es: '1 a 2 veces por semana' } },
        { id: 'frequent', label: { pt: '3 a 4 vezes por semana', en: '3 to 4 times a week', es: '3 a 4 veces por semana' } },
        { id: 'daily', label: { pt: '5 ou mais vezes (todos os dias)', en: '5 or more times (every day)', es: '5 o más veces (todos los días)' } }
      ]
    },
    {
      question: {
        pt: 'Você tem interesse em aulas coletivas (Crossfit, Yoga, Lutas, etc.)?',
        en: 'Are you interested in group classes (Crossfit, Yoga, Martial Arts, etc.)?',
        es: '¿Te interesan las clases grupales (Crossfit, Yoga, Artes marciales, etc.)?'
      },
      options: [
        { id: 'yes_all', label: { pt: 'Sim, quero acesso ilimitado a todas', en: 'Yes, I want unlimited access to all', es: 'Sí, quiero acceso ilimitado a todas' } },
        { id: 'yes_some', label: { pt: 'Sim, mas foco em musculação básica também', en: 'Yes, but focusing on basic bodybuilding too', es: 'Sí, pero con enfoque en musculación básica' } },
        { id: 'no', label: { pt: 'Não, apenas musculação livre tradicional', en: 'No, only traditional free weights', es: 'No, solo musculación tradicional' } }
      ]
    },
    {
      question: {
        pt: 'Você gostaria de acompanhamento nutricional e bioimpedância inclusos?',
        en: 'Would you like nutritional consultation and bioimpedance analysis included?',
        es: '¿Te gustaría incluir consulta nutricional y análisis de bioimpedancia?'
      },
      options: [
        { id: 'premium_total', label: { pt: 'Sim, acompanhamento completo de perto', en: 'Yes, complete comprehensive monitoring', es: 'Sí, seguimiento completo y cercano' } },
        { id: 'sometimes', label: { pt: 'Apenas orientações e avaliações gerais ocasionais', en: 'Only occasional orientation or guides', es: 'Solo orientaciones y evaluaciones ocasionales' } },
        { id: 'no_needed', label: { pt: 'Não preciso disso no momento', en: 'I do not need it at the moment', es: 'No lo necesito por el momento' } }
      ]
    },
    {
      question: {
        pt: 'Qual é o seu orçamento ou preferência de experiência?',
        en: 'What is your budget or experience preference?',
        es: '¿Cuál es tu presupuesto o preferencia de experiencia?'
      },
      options: [
        { id: 'best_value', label: { pt: 'O melhor custo-benefício essencial', en: 'The best essential cost-benefit', es: 'El mejor costo-beneficio esencial' } },
        { id: 'vip_experience', label: { pt: 'Uma experiência completa de alto nível (Recomendado)', en: 'A premium full-scale experience (Recommended)', es: 'Una experiencia premium completa (Recomendado)' } },
        { id: 'luxury_access', label: { pt: 'Acesso total de luxo irrestrito com tudo incluso', en: 'Total unrestricted luxury access with everything included', es: 'Acceso total de lujo sin restricciones con todo incluido' } }
      ]
    }
  ];

  const getRecommendedPlan = () => {
    // Basic heuristic recommendation
    const ans3 = quizAnswers[2];
    const ans4 = quizAnswers[3];
    const ans5 = quizAnswers[4];

    if (ans3 === 'yes_all' || ans4 === 'premium_total' || ans5 === 'luxury_access') {
      return {
        id: 'black',
        name: 'Black',
        price: 'R$ 350,00',
        desc: {
          pt: 'O plano Black é perfeito para você que busca alta performance, acesso ilimitado a todas as lutas, crossfit, yoga e acompanhamento nutricional vip de perto!',
          en: 'The Black plan is perfect for those seeking high performance, infinite class access (martial arts, crossfit, yoga) plus VIP nutrition!',
          es: '¡El plan Black es ideal para quienes buscan alto rendimiento, acceso infinito a clases y nutrición VIP cercana!'
        }
      };
    } else if (ans3 === 'yes_some' || ans5 === 'vip_experience' || quizAnswers[1] === 'daily') {
      return {
        id: 'gold',
        name: 'Gold',
        price: 'R$ 220,00',
        desc: {
          pt: 'O plano Gold é o mais recomendado! Ele oferece um excelente custo-benefício com acesso completo, área cardio ampla e ótimas vantagens competitivas.',
          en: 'The Gold plan is highly recommended! Great value with comprehensive tier access, wide cardio workspace and key benefits.',
          es: '¡El plan Gold es el más recomendado! Gran valor con acceso completo, amplia zona de cardio y beneficios clave.'
        }
      };
    } else {
      return {
        id: 'silver',
        name: 'Silver',
        price: 'R$ 150,05', // formatted price
        realId: 'silver',
        desc: {
          pt: 'O plano Silver encaixa perfeitamente no seu perfil! Oferece musculação completa, equipamentos modernos de cardio e excelente estrutura essencial.',
          en: 'The Silver plan fits your profile! Offers complete bodybuilding equipment, state-of-the-art cardio and high-quality core workspace.',
          es: '¡El plan Silver se adapta a tu perfil! Ofrece musculación completa, cardio moderno de alta calidad y excelente infraestructura esencial.'
        }
      };
    }
  };
  
  // Testimonial Carousel timer state
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);

  const t = (key: string) => translations[key]?.[language] || key;

  // Track auto-rotating for testimonials inside the Bento layout
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Set pure black and custom colors to follow the strict mandate "*Nunca fuja do desing da página, site preto com detalhes verdes"
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark-mode-env');
      root.style.backgroundColor = '#000000';
    } else {
      root.classList.remove('dark-mode-env');
      root.style.backgroundColor = '#fcfdfa';
    }
  }, [theme]);

  // Sync scroll positioning back to the Header navigation active marker
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 160; // offset for the sticky nav height
      
      const homeEl = document.getElementById('home');
      const differentialsEl = document.getElementById('differentials');
      const modalitiesEl = document.getElementById('modalities');
      const plansEl = document.getElementById('plans');

      if (plansEl && scrollPos >= plansEl.offsetTop) {
        setActiveView('plans');
      } else if (modalitiesEl && scrollPos >= modalitiesEl.offsetTop) {
        setActiveView('modalities');
      } else if (differentialsEl && scrollPos >= differentialsEl.offsetTop) {
        setActiveView('differentials');
      } else {
        setActiveView('home');
      }

      // Show floating side menu when scrolled down
      if (window.scrollY > 220) {
        setShowFloatingMenu(true);
      } else {
        setShowFloatingMenu(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookingSuccess = (modalityTitle: string) => {
    setJustBookedModality(modalityTitle);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 5000);
  };

  const handleCtaClick = () => {
    const el = document.getElementById('modalities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPlan = (planName: string) => {
    const el = document.getElementById('booking-form-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Modern soft stagger-up variations to satisfy: "*Em toda página, cada item (texto, boxes, etc), aparecerão com uma animação suave"
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.08,
        delayChildren: 0.1
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5, 
        ease: [0.25, 1, 0.5, 1] 
      } 
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-black text-white' : 'bg-[#fcfdfa] text-neutral-900'} selection:bg-green-500 selection:text-black font-roboto transition-colors duration-300 overflow-x-hidden`}>
      
      {/* Header */}
      <Header
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
        activeView={activeView}
        setActiveView={setActiveView}
        onJoinClick={handleCtaClick}
      />

      {/* Floating Animated Status Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -40, x: '-50%' }}
            className="fixed top-24 left-1/2 z-50 bg-green-500 text-black px-6 py-4 rounded-full shadow-[0_10px_35px_rgba(34,197,94,0.5)] flex items-center gap-3 font-bold text-xs uppercase font-oswald tracking-widest border border-green-300/30"
          >
            <CheckCircle className="h-4 w-4 stroke-[3px]" />
            <span>
              {language === 'pt'
                ? `SUA AULA DE ${justBookedModality.toUpperCase()} FOI CASADA!`
                : `YOUR TRIAL FOR ${justBookedModality.toUpperCase()} HAS BEEN RECORDED!`}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative" id="home">
        <motion.div
              key="main-home-sections"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              
              {/* Dynamic Abstract Green Ambient Gloom (Satisfying design spec: premium pure dark + high-contrast lightless glowing elements) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[400px] bg-gradient-to-b from-green-500/10 via-green-600/3 to-transparent rounded-full filter blur-[120px] pointer-events-none -z-10" />
              <div className="absolute top-1/2 right-10 w-96 h-96 bg-green-500/5 rounded-full filter blur-[150px] pointer-events-none -z-10" />

              {/* BENTO GRID LAYOUT PLATFORM */}
              <div className="w-full max-w-none px-4 sm:px-8 lg:px-12 xl:px-20 py-10 md:py-14">
                
                {/* Intro welcome label */}
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mb-8 flex items-center gap-2"
                >
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-mono tracking-widest font-bold text-green-400 uppercase">
                    {language === 'pt' ? 'EXPERIÊNCIA BENTO PREMIUM' : language === 'en' ? 'PREMIUM BENTO GRID DESIGN' : 'EXPERIENCIA BENTO PREMIUM'}
                  </span>
                </motion.div>

                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  
                  {/* CARD 1: EXTREME HERO BANNER (lg:col-span-8 lg:row-span-3) */}
                  <motion.div 
                    variants={itemVariants}
                    className={`lg:col-span-8 ${theme === 'dark' ? 'bg-[#0a0a0a] border-neutral-800/80 text-white' : 'bg-white border-neutral-200 text-neutral-900 shadow-xl'} border rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden group hover:border-green-500/40 transition-all duration-300 min-h-[420px] lg:min-h-[480px]`}
                  >
                    {/* Background Subtle Wave Texture */}
                    <div className={`absolute inset-x-0 bottom-0 top-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] ${theme === 'dark' ? 'from-green-950/20 via-[#0a0a0a] to-[#0a0a0a]' : 'from-green-100/30 via-white to-white'} opacity-90 -z-10 transition-all`} />
                    
                    {/* Floating Ticket Stub Badge */}
                    <div className="flex items-center justify-between">
                      <div className={`inline-flex items-center gap-1.5 ${theme === 'dark' ? 'bg-neutral-900 border-neutral-850' : 'bg-green-500/10 border-green-500/10'} px-3.5 py-1.5 rounded-full`}>
                        <Flame className="h-3.5 w-3.5 text-green-500 fill-green-500/20" />
                        <span className="text-[9px] font-mono font-black tracking-widest text-green-500 uppercase">
                          {t('sloganJoin')}
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">ANGRA DOS REIS</span>
                    </div>
 
                    {/* Slogan & Titles */}
                    <div className="my-8 space-y-4">
                      <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold font-oswald ${theme === 'dark' ? 'text-white' : 'text-neutral-900'} uppercase tracking-tight leading-[1.05]`}>
                        {t('heroTitle').split(' ')[0]}{' '}
                        <span className="text-green-500 font-black">
                          {t('heroTitle').split(' ').slice(1, 4).join(' ')}
                        </span>{' '}
                        {t('heroTitle').split(' ').slice(4).join(' ')}
                      </h1>
                      <p className={`${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-605 text-neutral-600'} font-roboto text-sm sm:text-base max-w-xl leading-relaxed`}>
                        {t('heroSubtitle')}
                      </p>
                    </div>
 
                    {/* CTA & Buttons */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02, bg: '#22c55e' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleCtaClick}
                        className="bg-green-500 text-black px-7 py-4 rounded-xl text-xs font-bold font-oswald uppercase tracking-wider shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:bg-green-400 transition-all flex items-center justify-center gap-2 cursor-pointer group"
                      >
                        <span>{t('ctaSchedule')}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </motion.button>
 
                      <button
                        onClick={() => {
                          const el = document.getElementById('bento-plans-anchor');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`px-6 py-4 rounded-xl text-xs font-bold font-oswald uppercase tracking-wider border ${theme === 'dark' ? 'border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-900/50' : 'border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/50'} transition-all flex items-center justify-center gap-2 cursor-pointer`}
                      >
                        {language === 'pt' ? 'Ver Planos' : language === 'en' ? 'Check Plans' : 'Ver Planes'}
                      </button>
                    </div>
                  </motion.div>

                  {/* CARD 2: SOCIAL PROOF / PROVA SOCIAL DENTRO DO BENTO SYSTEM (lg:col-span-4 lg:row-span-1) */}
                  <motion.div
                    variants={itemVariants}
                    className={`lg:col-span-4 ${theme === 'dark' ? 'bg-[#0a0a0a] border-neutral-800/80 text-white' : 'bg-white border-neutral-200 text-neutral-900 shadow-xl'} border rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-green-500/40 transition-all duration-300 shadow-xl`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex gap-1.5 text-green-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current stroke-current" />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono font-medium text-neutral-500">GOOGLE MAPS</span>
                    </div>

                    <div>
                      <h3 className={`text-xl font-bold font-oswald ${theme === 'dark' ? 'text-white' : 'text-neutral-900'} uppercase tracking-wide`}>
                        {language === 'pt' ? 'AVALIAÇÃO DE EXCELÊNCIA' : 'EXCELLENT CUSTOMER APPRAISAL'}
                      </h3>
                      <p className="text-xs font-roboto text-green-500 mt-1 font-bold">
                        {t('excellentRating')}
                      </p>
                    </div>

                    <div className={`mt-6 pt-4 border-t ${theme === 'dark' ? 'border-neutral-900' : 'border-neutral-100'} flex items-center gap-3`}>
                      <div className="flex -space-x-2.5 items-center">
                        <img
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100"
                          alt="Mariana"
                          className="h-8 w-8 rounded-full border border-black object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <img
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100"
                          alt="Rodrigo"
                          className="h-8 w-8 rounded-full border border-black object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="h-8 w-8 rounded-full bg-green-50 text-black text-[10px] font-bold flex items-center justify-center border border-black">
                          +1k
                        </div>
                      </div>
                      <p className={`text-[10px] font-mono ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-500'} uppercase tracking-tight leading-none`}>
                        {t('socialProofText')}
                      </p>
                    </div>
                  </motion.div>

                  {/* CARD 3: INTERACTIVE REAL TESTIMONIALS SLIDER IN BENTO CARD (lg:col-span-4 lg:row-span-2) */}
                  <motion.div 
                    variants={itemVariants}
                    className={`lg:col-span-4 ${theme === 'dark' ? 'bg-[#0a0a0a] border-neutral-800/80 text-white' : 'bg-white border-neutral-200 text-neutral-900 shadow-xl'} border rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-green-500/40 transition-all duration-300 shadow-xl min-h-[220px]`}
                  >
                    <div>
                      <span className="text-[9px] font-mono font-bold text-green-500 tracking-widest uppercase">
                        {language === 'pt' ? 'OPINIÃO DOS ALUNOS' : 'MEMBER VOICES'}
                      </span>
                      
                      <div className="relative mt-4 h-28 overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeTestimonial}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0 flex flex-col justify-between"
                          >
                            <p className={`text-xs font-roboto italic ${theme === 'dark' ? 'text-neutral-300' : 'text-neutral-700'} leading-relaxed`}>
                              "{activeTestimonial === 0 ? t('testimonial1Comment') : t('testimonial2Comment')}"
                            </p>
                            
                            <div className="mt-4 flex items-center gap-3">
                              <img
                                src={activeTestimonial === 0 
                                  ? "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100"
                                  : "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100"
                                }
                                alt="Student Avatar"
                                className="h-7 w-7 rounded-full object-cover border border-green-500/20"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h4 className={`text-xs font-bold font-oswald ${theme === 'dark' ? 'text-white' : 'text-neutral-900'} uppercase`}>
                                  {activeTestimonial === 0 ? t('testimonial1Name') : t('testimonial2Name')}
                                </h4>
                                <p className="text-[10px] font-mono text-neutral-500">
                                  {activeTestimonial === 0 ? t('testimonial1Role') : t('testimonial2Role')}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Bullet Indicators */}
                    <div className={`flex gap-1.5 mt-4 pt-4 border-t ${theme === 'dark' ? 'border-neutral-900' : 'border-neutral-100'}`}>
                      {[0, 1].map((idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveTestimonial(idx)}
                          className={`h-1.5 rounded-full transition-all ${
                            activeTestimonial === idx ? 'w-5 bg-green-500' : `w-1.5 ${theme === 'dark' ? 'bg-neutral-800' : 'bg-neutral-200'}`
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>

                  {/* CARD 4: DIFFERENTIALS BENTO CELL (lg:col-span-12) */}
                  <motion.div 
                    variants={itemVariants}
                    className={`lg:col-span-12 ${theme === 'dark' ? 'bg-[#0a0a0a] border-neutral-800/80 text-white' : 'bg-white border-neutral-200 text-neutral-900 shadow-xl'} border rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-green-500/40 transition-all duration-300 shadow-xl`}
                  >
                    <div>
                      <div className={`flex items-center justify-between border-b ${theme === 'dark' ? 'border-neutral-900' : 'border-neutral-100'} pb-4 mb-4`}>
                        <div className="flex flex-col">
                          <span className="text-xs font-mono font-medium text-green-500 uppercase tracking-widest">{t('navDifferentials')}</span>
                          <h3 className={`text-2xl font-bold font-oswald ${theme === 'dark' ? 'text-white' : 'text-neutral-900'} uppercase tracking-wider mt-1`}>
                            {language === 'pt' ? 'ESTRUTURA DE LUXO' : 'PREMIUM OUTLINE'}
                          </h3>
                        </div>
                        <Award className="h-6 w-6 text-green-500" />
                      </div>

                      {/* Differentials Item Columns */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                        
                        {/* 1. Equipamentos de última com biometria */}
                        <div className="flex items-start gap-3 group/item">
                          <div className={`p-2 ${theme === 'dark' ? 'bg-neutral-900 text-green-400 border-neutral-800 group-hover/item:bg-neutral-850/50' : 'bg-green-50 text-green-600 border-green-100'} rounded-lg border transition-all mt-0.5`}>
                            <Dumbbell className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className={`text-sm font-bold font-oswald ${theme === 'dark' ? 'text-white group-hover/item:text-green-400' : 'text-neutral-900 group-hover/item:text-green-600'} uppercase tracking-wide transition-colors`}>
                              {t('diff1Title')}
                            </h4>
                            <p className={`text-xs font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'} leading-relaxed mt-0.5`}>
                              {t('diff1Desc')}
                            </p>
                          </div>
                        </div>

                        {/* 2. Vestiários de luxo */}
                        <div className="flex items-start gap-3 group/item">
                          <div className={`p-2 ${theme === 'dark' ? 'bg-neutral-900 text-green-400 border-neutral-800 group-hover/item:bg-neutral-850/50' : 'bg-green-50 text-green-600 border-green-100'} rounded-lg border transition-all mt-0.5`}>
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className={`text-sm font-bold font-oswald ${theme === 'dark' ? 'text-white group-hover/item:text-green-400' : 'text-neutral-900 group-hover/item:text-green-600'} uppercase tracking-wide transition-colors`}>
                              {t('diff2Title')}
                            </h4>
                            <p className={`text-xs font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'} leading-relaxed mt-0.5`}>
                              {t('diff2Desc')}
                            </p>
                          </div>
                        </div>

                        {/* 3. Acompanhamento nutricional */}
                        <div className="flex items-start gap-3 group/item">
                          <div className={`p-2 ${theme === 'dark' ? 'bg-neutral-900 text-green-400 border-neutral-800 group-hover/item:bg-neutral-850/50' : 'bg-green-50 text-green-600 border-green-100'} rounded-lg border transition-all mt-0.5`}>
                            <Apple className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className={`text-sm font-bold font-oswald ${theme === 'dark' ? 'text-white group-hover/item:text-green-400' : 'text-neutral-900 group-hover/item:text-green-600'} uppercase tracking-wide transition-colors`}>
                              {t('diff3Title')}
                            </h4>
                            <p className={`text-xs font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'} leading-relaxed mt-0.5`}>
                              {t('diff3Desc')}
                            </p>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className={`mt-6 pt-4 border-t ${theme === 'dark' ? 'border-neutral-900' : 'border-neutral-100'} text-[10px] font-mono text-neutral-500 flex items-center justify-between`}>
                      <span>{language === 'pt' ? 'EXCLUSIVIDADE COLETIVA' : 'MEMBER COHORT'}</span>
                      <span className="text-green-500 font-bold uppercase">{language === 'pt' ? 'SAÚDE GARANTIDA' : 'HEALTH TRACKED'}</span>
                    </div>
                  </motion.div>

                  {/* CARD 6: QUICK DIRECT NAV MODALITIES BLOCK (lg:col-span-12) */}
                  <motion.div 
                    variants={itemVariants}
                    className={`lg:col-span-12 ${theme === 'dark' ? 'bg-[#0a0a0a] border-neutral-800/80 text-white' : 'bg-white border-neutral-200 text-neutral-900 shadow-xl'} border rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between hover:border-green-500/40 transition-all duration-300 shadow-xl`}
                  >
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                      <div className={`p-3 ${theme === 'dark' ? 'bg-neutral-900 border-neutral-850 text-green-400' : 'bg-green-50 border-green-100 text-green-650'} rounded-2xl border`}>
                        <Dumbbell className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className={`text-lg font-bold font-oswald ${theme === 'dark' ? 'text-white' : 'text-neutral-900'} uppercase tracking-wider`}>
                          {t('modHeaderTitle')}
                        </h4>
                        <p className={`text-xs font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                          {t('modHeaderSubtitle')}
                        </p>
                      </div>
                    </div>

                    {/* Modalities Fast Select Unified Button */}
                    <div className="flex items-center justify-center">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCtaClick}
                        className="px-6 py-4 bg-green-500 hover:bg-green-400 text-black rounded-xl text-xs font-bold font-oswald uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2 shadow-[0_4px_20px_rgba(34,197,94,0.3)]"
                      >
                        <span>{language === 'pt' ? 'Explorar & Agendar Aula Experimental' : 'Explore & Schedule Trial Class'}</span>
                        <ChevronRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </motion.div>

                </motion.div>

                {/* Section 2: SPACE AND DIFFERENTIALS */}
                <div id="differentials" className="scroll-mt-20">
                  <Differentials language={language} theme={theme} />
                </div>

                {/* Section 3: MODALITIES AND AGENDAMENTO TRIAL */}
                <div id="modalities" className="scroll-mt-20">
                  <Modalities language={language} theme={theme} onBookingSuccess={handleBookingSuccess} />
                </div>

                {/* Section 4: PRICING AND DETAILED PLANS */}
                <div id="plans" className="scroll-mt-20">
                  <Plans language={language} theme={theme} onSelectPlan={handleSelectPlan} />
                </div>

              </div>

            </motion.div>

      </main>

      {/* Floating Small Navigation Menu on Scroll (Black with Green details & smooth entrance animation) */}
      <AnimatePresence>
        {showFloatingMenu && (
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="fixed right-3 md:right-5 top-1/2 -translate-y-1/2 z-40 bg-neutral-950/90 backdrop-blur-md border border-neutral-900 rounded-2xl p-1.5 sm:p-2 flex flex-col gap-2 shadow-[0_10px_35px_rgba(34,197,94,0.15)]"
          >
            {/* Tiny pure-black branding badge with green pulse */}
            <div className="flex justify-center border-b border-neutral-900 pb-1.5 pt-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            </div>

            {/* Menu Buttons */}
            <div className="flex flex-col gap-1">
              {[
                { id: 'home', icon: <Home className="h-4 w-4" />, label: t('navHome') },
                { id: 'differentials', icon: <ShieldCheck className="h-4 w-4" />, label: t('navDifferentials') },
                { id: 'modalities', icon: <Dumbbell className="h-4 w-4" />, label: t('navModalities') },
                { id: 'plans', icon: <Award className="h-4 w-4" />, label: t('navPlans') },
              ].map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveView(item.id as ActiveView);
                      if (item.id === 'home') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        const element = document.getElementById(item.id);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }
                    }}
                    className={`group relative p-3 rounded-xl transition-all cursor-pointer flex items-center justify-center ${
                      isActive 
                        ? 'bg-green-500 text-black shadow-[0_0_12px_rgba(34,197,94,0.4)]' 
                        : 'text-neutral-400 hover:text-green-400 hover:bg-neutral-900/50'
                    }`}
                  >
                    {item.icon}

                    {/* Tooltip on Hover */}
                    <span className="absolute right-12 top-1/2 -translate-y-1/2 bg-black text-white border border-neutral-800 text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-md opacity-0 pointer-events-none translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 w-max z-50 shadow-md">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button for Plan Finder Quiz */}
      <div className="fixed bottom-5 left-5 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setShowQuiz(true);
            setQuizStep(0);
            setQuizAnswers({});
          }}
          className="flex items-center gap-2.5 bg-neutral-950/90 text-white hover:text-green-400 border border-neutral-800 hover:border-green-500/50 backdrop-blur-md px-4 py-3 rounded-xl shadow-[0_10px_35px_rgba(34,197,94,0.15)] font-bold text-xs uppercase tracking-wider font-oswald transition-all cursor-pointer"
        >
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>
          <span>
            {language === 'pt' && 'Encontre o melhor plano para você'}
            {language === 'en' && 'Find the best plan for you'}
            {language === 'es' && 'Encuentra el mejor plan para ti'}
          </span>
        </motion.button>
      </div>

      {/* Interactive Plan Finder Quiz Modal (Floating Rectangle Center/Top overlay) */}
      <AnimatePresence>
        {showQuiz && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 relative shadow-[0_20px_50px_rgba(34,197,94,0.25)]"
            >
              {/* Top Close Button */}
              <button
                onClick={() => setShowQuiz(false)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-900 border border-neutral-900 hover:border-neutral-800 text-neutral-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-green-500" />
                <span className="text-[10px] font-mono tracking-widest font-black text-green-400 uppercase">
                  {language === 'pt' ? 'SIMULADOR DE PLANO IDEAL' : 'PLAN FINDER SIMULATOR'}
                </span>
              </div>

              {quizStep < quizQuestions.length ? (
                <div>
                  {/* Step Progress Indicators */}
                  <div className="flex gap-1.5 mb-6">
                    {quizQuestions.map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-1.5 rounded-full flex-1 transition-all ${
                          idx <= quizStep ? 'bg-green-500' : 'bg-neutral-800'
                        }`}
                      />
                    ))}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-oswald text-white uppercase tracking-wide mb-6">
                    {quizQuestions[quizStep].question[language] || quizQuestions[quizStep].question['pt']}
                  </h3>

                  {/* Options List */}
                  <div className="space-y-3">
                    {quizQuestions[quizStep].options.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setQuizAnswers((prev) => ({ ...prev, [quizStep]: opt.id }));
                          setQuizStep((prev) => prev + 1);
                        }}
                        className="w-full text-left p-4 rounded-xl border border-neutral-850 hover:border-green-500/50 bg-neutral-900/40 hover:bg-neutral-900 text-neutral-300 hover:text-white transition-all cursor-pointer font-medium text-xs sm:text-sm flex items-center justify-between group"
                      >
                        <span>{opt.label[language] || opt.label['pt']}</span>
                        <ChevronRight className="h-4 w-4 text-neutral-650 group-hover:text-green-400 transition-colors" />
                      </button>
                    ))}
                  </div>

                  {/* Go back helper */}
                  {quizStep > 0 && (
                    <button
                      onClick={() => setQuizStep((prev) => prev - 1)}
                      className="mt-6 text-xs font-mono text-neutral-500 hover:text-neutral-300 transition-colors flex items-center gap-1 uppercase"
                    >
                      <span>← {language === 'pt' ? 'Voltar' : 'Back'}</span>
                    </button>
                  )}
                </div>
              ) : (
                /* Recommendation screen */
                <div className="text-center py-4">
                  <div className="inline-flex p-4 bg-green-500/10 rounded-full border border-green-500/20 text-green-500 mb-4 animate-bounce">
                    <Award className="h-8 w-8" />
                  </div>

                  <h3 className="text-2xl font-black font-oswald text-white uppercase tracking-wide mb-2">
                    {language === 'pt' ? 'SEU PLANO RECOMENDADO:' : 'YOUR RECOMMENDED PLAN:'}
                  </h3>

                  <div className="my-6 p-6 rounded-2xl bg-neutral-900/60 border border-green-500/30 max-w-sm mx-auto">
                    <span className="text-[11px] font-mono tracking-widest font-black text-green-400 uppercase bg-green-950/50 px-3 py-1 rounded-full border border-green-500/10">
                      GAMMA {getRecommendedPlan().name}
                    </span>
                    <p className="text-3xl font-extrabold font-oswald text-white mt-4 tracking-tight">
                      {getRecommendedPlan().price}
                      <span className="text-xs font-mono font-normal text-neutral-500">/mês</span>
                    </p>
                    <p className="text-xs font-roboto text-neutral-300 mt-4 leading-relaxed">
                      {getRecommendedPlan().desc[language] || getRecommendedPlan().desc['pt']}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      onClick={() => {
                        setShowQuiz(false);
                        const el = document.getElementById('booking-form-anchor');
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        } else {
                          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                        }
                      }}
                      className="flex-1 py-3.5 bg-green-500 hover:bg-green-400 text-black text-xs font-bold font-oswald uppercase rounded-xl tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                    >
                      {language === 'pt' ? 'Garantir este Plano' : 'Secure this Plan'}
                    </button>
                    <button
                      onClick={() => {
                        setQuizStep(0);
                        setQuizAnswers({});
                      }}
                      className="flex-1 py-3.5 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 hover:text-white text-xs font-bold font-oswald uppercase rounded-xl tracking-wider transition-colors border border-neutral-800 cursor-pointer"
                    >
                      {language === 'pt' ? 'Refazer Quiz' : 'Restart Quiz'}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer address, contacts details and inactive socials */}
      <Footer language={language} theme={theme} />

    </div>
  );
}
