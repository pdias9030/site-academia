/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Award, Sparkles, Apple, Settings2, Users } from 'lucide-react';
import { Language, Theme } from '../types';
import { translations } from '../translations';

interface DifferentialsProps {
  language: Language;
  theme: Theme;
}

export default function Differentials({ language, theme }: DifferentialsProps) {
  const t = (key: string) => translations[key]?.[language] || key;

  const cards = [
    {
      id: 'equipamentos',
      icon: <Award className="h-10 w-10 text-green-500" />,
      titleKey: 'diff1Title',
      descKey: 'diff1Desc',
      badge: 'BIOMETRIA & DESEMPENHO',
    },
    {
      id: 'vestiarios',
      icon: <Sparkles className="h-10 w-10 text-green-500" />,
      titleKey: 'diff2Title',
      descKey: 'diff2Desc',
      badge: 'CONFORTO & HIGIENE 5 estrelas',
    },
    {
      id: 'nutricional',
      icon: <Apple className="h-10 w-10 text-green-500" />,
      titleKey: 'diff3Title',
      descKey: 'diff3Desc',
      badge: 'BIOIMPEDÂNCIA MENSAL',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 25, stiffness: 100 } },
  };

  return (
    <div className={`py-10 sm:py-14 border-y ${theme === 'dark' ? 'bg-black border-neutral-900 text-white' : 'bg-[#fcfdfa] border-neutral-200 text-neutral-900'}`} id="differentials">
      <div className="w-full max-w-none px-4 sm:px-8 lg:px-12 xl:px-20">
        
        {/* Header Titles */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="text-center mb-8"
        >
          <span className="text-green-500 font-mono font-bold tracking-widest uppercase text-xs">
            {t('navDifferentials')}
          </span>
          <h2 className={`text-3xl md:text-4xl font-bold font-oswald uppercase tracking-tight mt-1 ${theme === 'dark' ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-150 to-green-400' : 'text-neutral-900'}`}>
            {t('diffTitle')}
          </h2>
          <p className={`mt-2 max-w-2xl mx-auto text-xs sm:text-sm font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
            {t('diffSubtitle')}
          </p>
        </motion.div>

        {/* 3 Columns Differentials Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              className={`rounded-2xl border p-5 sm:p-6 transition-all relative flex flex-col justify-between overflow-hidden group ${
                theme === 'dark'
                  ? 'bg-[#0a0a0a] border-neutral-900 hover:border-green-500/30'
                  : 'bg-white border-neutral-200 shadow-sm hover:border-green-500/30'
              }`}
            >
              {/* Highlight background lines */}
              <div className="absolute top-0 left-0 w-1.5 h-0 bg-green-500 group-hover:h-full transition-all duration-300" />
              
              <div>
                <div className="flex items-start justify-between mb-4">
                  {/* Icon with beautiful backdrop shadow */}
                  <div className="p-3 bg-green-500/10 rounded-xl border border-green-500/20 group-hover:bg-green-500/20 group-hover:border-green-500/40 transition-all shadow-[0_0_15px_rgba(34,197,94,0.1)]">
                    {card.icon}
                  </div>
                  <span className="text-[9px] font-mono text-green-400 font-bold bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/10 uppercase">
                    {card.badge}
                  </span>
                </div>

                 <h3 className={`text-xl font-bold font-oswald uppercase tracking-wide mb-2 transition-colors group-hover:text-green-400 ${theme === 'dark' ? 'text-white' : 'text-neutral-900'}`}>
                  {t(card.titleKey)}
                </h3>
                
                <p className={`text-xs font-roboto leading-relaxed ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  {t(card.descKey)}
                </p>
              </div>

              <div className={`pt-5 mt-4 border-t ${theme === 'dark' ? 'border-neutral-900' : 'border-neutral-100'} flex items-center justify-between text-[10px] font-mono text-neutral-500`}>
                <span>01 / EXCLUSIVE</span>
                <span className="text-green-500 font-bold uppercase">100% PREMIUM</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic extra block featuring general stats or values */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className={`mt-8 rounded-2xl border p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-5 overflow-hidden relative ${
            theme === 'dark'
              ? 'bg-[#0a0a0a] border-neutral-900'
              : 'bg-neutral-50 border-neutral-200'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-green-500/10 rounded-full border border-green-500/20">
              <Users className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className={`text-xs sm:text-sm font-bold font-oswald uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-neutral-900'}`}>
                {language === 'pt' ? 'DIANTE DÚVIDAS? TREINE COM QUEM SABE' : language === 'en' ? 'NEED SPECIFIC GUIDANCE?' : '¿NECESITAS APOYO ESPECIAL?'}
              </p>
              <p className={`text-[11px] font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                {language === 'pt' ? 'Coachs e nutricionistas certificados estão sempre presentes no salão para planejar seus resultados.' : language === 'en' ? 'Our professional staff are always around the floor to optimize your routine.' : 'Nuestro staff profesional está siempre disponible en sala para guiarte.'}
              </p>
            </div>
          </div>
          
          <button
            onClick={() => {
              const element = document.getElementById('booking-form-anchor');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-neutral-900 border border-green-500/20 text-green-400 font-bold font-oswald uppercase text-[10px] tracking-wider rounded-lg hover:bg-green-500 hover:text-black hover:border-green-500 transition-all cursor-pointer text-center"
          >
            {language === 'pt' ? 'Agendar aula gratuita' : language === 'en' ? 'Book free class' : 'Reservar clase gratis'}
          </button>
        </motion.div>

      </div>
    </div>
  );
}
