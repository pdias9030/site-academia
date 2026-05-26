/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, X, Shield, Sparkles, Zap, Flame } from 'lucide-react';
import { Language, Theme } from '../types';
import { translations } from '../translations';

interface PlansProps {
  language: Language;
  theme: Theme;
  onSelectPlan: (planName: string) => void;
}

export default function Plans({ language, theme, onSelectPlan }: PlansProps) {
  const t = (key: string) => translations[key]?.[language] || key;

  const plans = [
    {
      id: 'silver',
      name: 'Silver',
      price: { pt: 'R$ 150,00', en: '$34.99', es: '€32,99' },
      descriptionKey: 'silverDesc',
      popular: false,
      color: 'from-neutral-500/20 to-neutral-700/5',
      icon: <Shield className="h-6 w-6 text-neutral-400" />,
      tag: 'BÁSICO',
    },
    {
      id: 'gold',
      name: 'Gold',
      price: { pt: 'R$ 220,00', en: '$54.99', es: '€49,99' },
      descriptionKey: 'goldDesc',
      popular: true,
      color: 'from-green-500/20 to-emerald-500/5',
      icon: <Sparkles className="h-6 w-6 text-green-500" />,
      tag: t('popularTag'),
    },
    {
      id: 'black',
      name: 'Black',
      price: { pt: 'R$ 350,00', en: '$84.99', es: '€79,99' },
      descriptionKey: 'blackDesc',
      popular: false,
      color: 'from-green-650/40 via-neutral-900 to-black',
      icon: <Flame className="h-6 w-6 text-green-400" />,
      tag: 'VIP UNLIMITED',
    },
  ];

  const compareFeatures = [
    { nameKey: 'featAccessHours', silver: true, gold: true, black: true },
    { nameKey: 'featFullGym', silver: true, gold: true, black: true },
    { nameKey: 'featLockers', silver: true, gold: true, black: true },
    { nameKey: 'featColectiveClasses', silver: false, gold: true, black: true },
    { nameKey: 'featCrossfitLutas', silver: false, silverNote: 'X', gold: false, goldNote: 'R$ 40/aula', black: true },
    { nameKey: 'featNutriCheck', silver: false, gold: true, goldNote: 'Trimestral', black: true, blackNote: 'Mensal' },
    { nameKey: 'featNutriConsult', silver: false, gold: false, black: true },
    { nameKey: 'featTowelSpa', silver: false, gold: false, black: true },
    { nameKey: 'featGuestPass', silver: false, gold: false, black: true },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 25, stiffness: 100 } },
  };

  return (
    <div className={`py-10 sm:py-14 border-t ${theme === 'dark' ? 'bg-black border-neutral-900 text-white' : 'bg-[#fcfdfa] border-neutral-200 text-neutral-900'}`} id="plans">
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
            {t('navPlans')}
          </span>
          <h2 className={`text-3xl md:text-4xl font-bold font-oswald uppercase tracking-tight mt-1 ${theme === 'dark' ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-green-400' : 'text-neutral-900'}`}>
            {t('planTitle')}
          </h2>
          <p className={`mt-2 max-w-2xl mx-auto text-xs sm:text-sm font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
            {t('planSubtitle')}
          </p>
        </motion.div>

        {/* Plans visual cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {plans.map((p) => {
            return (
              <motion.div
                key={p.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between transition-all relative overflow-hidden ${
                  p.popular
                    ? 'bg-neutral-950 border-green-500 border-2 shadow-[0_0_20px_rgba(34,197,94,0.15)] text-white'
                    : theme === 'dark'
                    ? 'bg-[#0a0a0a] border-neutral-900 text-white'
                    : 'bg-white border-neutral-200 shadow-sm text-neutral-800'
                }`}
              >
                {/* Popular Badge */}
                {p.popular && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-green-500 text-black text-[8px] font-mono font-black tracking-widest px-2.5 py-0.5 rounded-full uppercase shadow">
                      {t('popularTag')}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                      {p.icon}
                    </div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase">{p.tag}</span>
                  </div>

                  <h3 className={`text-2xl font-bold font-oswald uppercase tracking-wider mb-1 ${p.popular ? 'text-white' : theme === 'dark' ? 'text-white' : 'text-neutral-900'}`}>
                    {p.name}
                  </h3>
                  
                  <p className={`text-[11px] font-roboto mb-4 min-h-[32px] ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                    {t(p.descriptionKey)}
                  </p>

                  <div className="flex items-baseline mb-4">
                    <span className="text-3xl sm:text-4xl font-black font-oswald text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600 font-bold">
                      {p.price[language]}
                    </span>
                    <span className="text-xs font-mono text-neutral-500 ml-1.5">
                      {t('month')}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectPlan(p.name)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold font-oswald uppercase tracking-wider transition-all cursor-pointer ${
                    p.popular
                      ? 'bg-green-500 text-black hover:bg-green-400 shadow-[0_4px_15px_rgba(34,197,94,0.3)]'
                      : theme === 'dark'
                      ? 'bg-neutral-900 text-white border border-neutral-800 hover:bg-neutral-850 hover:border-green-500'
                      : 'bg-neutral-100 text-neutral-800 border border-neutral-200 hover:bg-neutral-200 hover:border-green-500'
                  }`}
                >
                  {language === 'pt' ? 'Assinar ' : language === 'en' ? 'Select ' : 'Elegir '} {p.name}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Comparative Table */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className={`rounded-2xl border overflow-hidden p-4 sm:p-6 transition-all ${
            theme === 'dark'
              ? 'bg-[#0a0a0a] border-neutral-900 text-white'
              : 'bg-white border-neutral-200 text-neutral-800 shadow-sm'
          }`}
        >
          <div className="border-b border-neutral-800/20 pb-3 mb-4">
            <h3 className="text-base font-bold font-oswald uppercase tracking-wider text-green-500">
              {t('compTitle')}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-850 border-neutral-800/10">
                  <th className="py-4 text-xs uppercase font-mono tracking-wider font-bold text-neutral-400 w-1/2">
                    {language === 'pt' ? 'Benefício' : language === 'en' ? 'Benefit / Feature' : 'Beneficio'}
                  </th>
                  <th className="py-4 text-center text-xs uppercase font-mono tracking-wider font-bold text-neutral-400 w-1/6">
                    Silver
                  </th>
                  <th className="py-4 text-center text-xs uppercase font-mono tracking-wider font-bold text-neutral-400 w-1/6 text-green-500">
                    Gold
                  </th>
                  <th className="py-4 text-center text-xs uppercase font-mono tracking-wider font-bold text-neutral-500 w-1/6">
                    Black
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900/10 divide-neutral-150">
                {compareFeatures.map((feat, index) => (
                  <tr key={index} className="hover:bg-green-500/5 transition-colors">
                    <td className={`py-4 text-xs font-roboto ${theme === 'dark' ? 'text-neutral-300' : 'text-neutral-700'}`}>
                      {t(feat.nameKey)}
                    </td>
                    
                    {/* Silver check */}
                    <td className="py-4 text-center text-xs">
                      {feat.silver ? (
                        <div className="inline-flex p-1 bg-green-500/10 rounded-full text-green-500 border border-green-500/20">
                          <Check className="h-3.5 w-3.5" />
                        </div>
                      ) : (
                        <span className="text-neutral-600 font-mono text-center">—</span>
                      )}
                    </td>

                    {/* Gold check */}
                    <td className="py-4 text-center text-xs">
                      {feat.gold ? (
                        <div className="inline-flex flex-col items-center gap-1">
                          <div className="inline-flex p-1 bg-green-500/10 rounded-full text-green-500 border border-green-500/20">
                            <Check className="h-3.5 w-3.5" />
                          </div>
                          {feat.goldNote && (
                            <span className="text-[9px] font-mono font-bold text-green-500 uppercase">{feat.goldNote}</span>
                          )}
                        </div>
                      ) : feat.goldNote ? (
                        <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-full">{feat.goldNote}</span>
                      ) : (
                        <span className="text-neutral-600 font-mono">—</span>
                      )}
                    </td>

                    {/* Black check */}
                    <td className="py-4 text-center text-xs">
                      {feat.black ? (
                        <div className="inline-flex flex-col items-center gap-1">
                          <div className="inline-flex p-1 bg-green-500/20 rounded-full text-green-400 border border-green-400/30">
                            <Check className="h-3.5 w-3.5" />
                          </div>
                          {feat.blackNote && (
                            <span className="text-[9px] font-mono font-medium text-neutral-400">{feat.blackNote}</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-neutral-600 font-mono">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
