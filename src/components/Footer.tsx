/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Instagram, Facebook, Dumbbell, Sparkles, Send } from 'lucide-react';
import { Language, Theme } from '../types';
import { translations } from '../translations';
// @ts-ignore
import logoImg from '../assets/images/logo.png';

interface FooterProps {
  language: Language;
  theme: Theme;
}

export default function Footer({ language, theme }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const t = (key: string) => translations[key]?.[language] || key;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 4000);
  };

  return (
    <footer className={`border-t transition-colors duration-300 ${
      theme === 'dark'
        ? 'bg-black text-white border-neutral-900'
        : 'bg-neutral-50 text-neutral-800 border-neutral-200 shadow-[0_-4px_15px_rgba(0,0,0,0.02)]'
    }`}>
      
      {/* Top Banner Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-green-500 via-emerald-400 to-green-600" />

      <div className="w-full max-w-none px-4 sm:px-8 lg:px-12 xl:px-20 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Gym Brand block */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="mr-2.5 overflow-hidden flex items-center justify-center">
                <img
                  src={logoImg}
                  alt="Gamma Ray Gym Logo"
                  className="h-10 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xl font-bold font-oswald tracking-wider">
                GAMMA <span className="text-green-500">RAY</span>
              </span>
            </div>
            <p className={`text-xs font-roboto leading-relaxed ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
              {language === 'pt'
                ? 'Oferecendo a melhor estrutura fitness e equipes motivadoras para mudar sua rotina em Angra dos Reis.'
                : language === 'en'
                ? 'Providing the ultimate training equipment & motivating coaches to completely change your routine in Angra dos Reis.'
                : 'Ofreciendo la mejor estructura física y entrenadores dedicados para cambiar tu rutina diaria en Angra dos Reis.'}
            </p>
            
            {/* Social Icons (Instagram, Facebook - non-functional but styled) */}
            <div className="pt-2">
              <span className="block text-[10px] font-mono tracking-wider text-neutral-500 mb-3 uppercase">
                {t('footerFollowUs')}
              </span>
              <div className="flex space-x-3">
                <a
                  href="#insta"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(language === 'pt' ? 'Rede social estará ativa em breve!' : 'Social media channel active soon!');
                  }}
                  className={`p-2.5 rounded-full border transition-all ${
                    theme === 'dark'
                      ? 'border-neutral-850 hover:bg-neutral-900 hover:text-green-400 text-neutral-400'
                      : 'border-neutral-200 hover:bg-neutral-100 hover:text-green-600 text-neutral-600'
                  }`}
                  title="Instagram"
                >
                  <Instagram className="h-4.5 w-4.5" />
                </a>
                
                <a
                  href="#face"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(language === 'pt' ? 'Página do Facebook estará ativa em breve!' : 'Facebook page active soon!');
                  }}
                  className={`p-2.5 rounded-full border transition-all ${
                    theme === 'dark'
                      ? 'border-neutral-850 hover:bg-neutral-900 hover:text-green-400 text-neutral-400'
                      : 'border-neutral-200 hover:bg-neutral-100 hover:text-green-650 text-neutral-600'
                  }`}
                  title="Facebook"
                >
                  <Facebook className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Core Location Address Block */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-green-500 font-bold">
              {t('footerAddressTitle')}
            </h4>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-roboto font-medium text-white">
                  Rua Japoranga
                </p>
                <p className={`text-xs font-roboto mt-1 ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  Angra dos Reis - RJ, Brasil
                </p>
                <p className="text-[10px] font-mono text-neutral-500 mt-2">
                  CEP: 23900-000
                </p>
              </div>
            </div>
          </div>

          {/* Training Hours Block */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-green-500 font-bold">
              {t('footerHoursTitle')}
            </h4>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-roboto font-medium text-white">
                    {t('footerHoursDays')}
                  </p>
                  <p className={`text-xs font-roboto mt-1 ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                    {t('footerHoursTime')}
                  </p>
                </div>
                <p className="text-[10px] font-mono text-neutral-500">
                  {t('footerHoursSunday')}
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter Input */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-green-500 font-bold">
              Newsletter / VIP Club
            </h4>
            <p className={`text-xs font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
              {language === 'pt'
                ? 'Inscreva seu e-mail para receber cupons, dicas de nutrição e treinos diretamente.'
                : language === 'en'
                ? 'Join our mailing to receive discount codes, dietary guide sheets, and workout hacks.'
                : 'Inscríbete para recibir cupones, consejos de alimentación y entrenamientos periódicos.'}
            </p>

            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="vip-email@gmail.com"
                className={`w-full pr-12 pl-4 py-2.5 rounded-lg text-xs font-roboto focus:outline-none focus:ring-1 focus:ring-green-500 ${
                  theme === 'dark'
                    ? 'bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-600'
                    : 'bg-white border border-neutral-300 text-neutral-800 placeholder-neutral-400'
                }`}
              />
              <button
                type="submit"
                className="absolute right-0.5 top-0.5 bottom-0.5 px-3 bg-green-500 text-black hover:bg-green-400 rounded-md transition-all flex items-center justify-center cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

            <AnimatePresence>
              {newsletterSubscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-[10px] font-mono text-green-500 mt-1"
                >
                  {language === 'pt' ? 'Inscrição efetuada com sucesso!' : 'Subscription successful!'}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-12 border-t border-neutral-900/10 border-neutral-800/20 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-roboto text-neutral-500">
            {t('footerCopyright')}
          </p>
          <div className="flex space-x-6 text-[11px] font-mono text-neutral-500">
            <a href="#un" className="hover:text-green-500 transition-colors">POLÍTICAS</a>
            <a href="#de" className="hover:text-green-500 transition-colors">TERMOS</a>
            <span className="text-green-500/50">v1.0.4</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
