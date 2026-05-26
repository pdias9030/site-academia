/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Globe, Sun, Moon, Settings, Menu, X, Check, User, LogIn, LogOut, Calendar } from 'lucide-react';
import { Language, Theme, ActiveView } from '../types';
import { translations } from '../translations';
import { useAuth } from '../contexts/AuthContext';
// @ts-ignore
import logoImg from '../assets/images/logo.png';


interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onJoinClick: () => void;
}

export default function Header({
  language,
  setLanguage,
  theme,
  setTheme,
  activeView,
  setActiveView,
  onJoinClick,
}: HeaderProps) {
  const { user, signInWithGoogle, logout, loading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const t = (key: string) => translations[key]?.[language] || key;

  const navItems: { id: ActiveView; labelKey: string }[] = [
    { id: 'home', labelKey: 'navHome' },
    { id: 'differentials', labelKey: 'navDifferentials' },
    { id: 'modalities', labelKey: 'navModalities' },
    { id: 'plans', labelKey: 'navPlans' },
  ];

  const handleNavClick = (viewId: ActiveView) => {
    setActiveView(viewId);
    setIsMobileMenuOpen(false);
    
    // Smooth scroll to element if on home page
    if (viewId !== 'home') {
      setTimeout(() => {
        const element = document.getElementById(viewId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getThemeClass = () => {
    return theme === 'dark'
      ? 'bg-black/90 text-white border-b border-green-500/10'
      : 'bg-white/95 text-neutral-800 border-b border-green-500/10 shadow-sm';
  };

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 backdrop-blur-md ${getThemeClass()}`}>
      <div className="w-full max-w-none px-4 sm:px-8 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between h-20 md:h-24">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <motion.div
              initial={{ rotate: -15, scale: 0.9 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="overflow-hidden flex items-center justify-center py-1.5"
            >
              <img
                src={logoImg}
                alt="Gamma Ray Gym Logo"
                className="h-16 md:h-20 lg:h-22 w-auto object-contain transition-all duration-300"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium font-roboto tracking-wide transition-all relative ${
                    isActive
                      ? 'text-green-500 font-bold'
                      : theme === 'dark'
                      ? 'text-neutral-300 hover:text-green-400 hover:bg-neutral-900/50'
                      : 'text-neutral-600 hover:text-green-600 hover:bg-neutral-100'
                  }`}
                >
                  {t(item.labelKey)}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-green-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Slogan/Join CTA & Config Menu */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Quick Slogan / CTA button in header with smooth animations */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onJoinClick}
              className="bg-green-500 text-black px-4 py-2.5 rounded-full text-xs font-bold font-oswald uppercase tracking-wider shadow-[0_0_15px_rgba(34,197,94,0.4)] hover:bg-green-400 transition-all cursor-pointer"
            >
              {t('sloganJoin')}
            </motion.button>

            {/* Authentication UI element */}
            {loading ? (
              <div className="h-9 w-9 rounded-full border border-neutral-800 animate-pulse bg-neutral-900" />
            ) : user ? (
              /* User Profile Badge & Dropdown */
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => {
                    setIsUserMenuOpen(!isUserMenuOpen);
                    setIsConfigOpen(false);
                  }}
                  className="flex items-center gap-2 focus:outline-none"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Google Profile'}
                      className="h-9 w-9 rounded-full border-2 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)] object-cover bg-neutral-900"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="h-9 w-9 rounded-full bg-green-500 text-black border-2 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)] flex items-center justify-center font-bold font-oswald text-sm">
                      {user.displayName?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  )}
                </motion.button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute right-0 mt-3 w-64 rounded-xl border p-4 shadow-2xl z-50 ${
                        theme === 'dark'
                          ? 'bg-[#0f0f0f] border-neutral-800 text-white'
                          : 'bg-white border-neutral-200 text-neutral-800'
                      }`}
                    >
                      <div className="border-b pb-3 mb-3 border-neutral-800/10">
                        <span className="text-[9px] uppercase font-mono tracking-widest text-neutral-500 font-bold">
                          {t('authLoggedInAs')}
                        </span>
                        <p className="font-extrabold font-oswald text-sm uppercase text-green-500 truncate mt-0.5" title={user.displayName || ''}>
                          {user.displayName}
                        </p>
                        <p className="text-xs text-neutral-400 truncate mt-0.5" title={user.email || ''}>
                          {user.email}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <button
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            // Scroll to My Bookings section
                            const element = document.getElementById('my-bookings-section');
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            } else {
                              // Scroll to trial class bookings section
                              const bookingAnchor = document.getElementById('booking-form-anchor');
                              if (bookingAnchor) {
                                bookingAnchor.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              }
                            }
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold font-oswald uppercase tracking-wider flex items-center gap-2.5 transition-all ${
                            theme === 'dark'
                              ? 'hover:bg-neutral-900 hover:text-green-400 text-neutral-300'
                              : 'hover:bg-neutral-100 hover:text-green-600 text-neutral-600'
                          }`}
                        >
                          <Calendar className="h-4 w-4 text-green-500" />
                          <span>{t('authMyBookings')}</span>
                        </button>

                        <button
                          onClick={async () => {
                            setIsUserMenuOpen(false);
                            await logout();
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold font-oswald uppercase tracking-wider flex items-center gap-2.5 transition-all ${
                            theme === 'dark'
                              ? 'hover:bg-neutral-900 hover:text-red-400 text-neutral-300'
                              : 'hover:bg-neutral-100 hover:text-red-600 text-neutral-600'
                          }`}
                        >
                          <LogOut className="h-4 w-4 text-red-550 text-red-500" />
                          <span>{t('authLogout')}</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Google Sign-in button */
              <button
                onClick={async () => {
                  if (isSigningIn) return;
                  setIsSigningIn(true);
                  try {
                    await signInWithGoogle();
                  } catch (err) {
                    console.error("Sign-in failed", err);
                  } finally {
                    setIsSigningIn(false);
                  }
                }}
                disabled={isSigningIn}
                className={`px-4 py-2 rounded-full text-xs font-bold font-oswald uppercase tracking-wider border flex items-center gap-2 transition-all cursor-pointer ${
                  theme === 'dark'
                    ? 'border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-900'
                    : 'border-neutral-200 text-neutral-600 hover:text-black hover:bg-neutral-50'
                }`}
              >
                <LogIn className="h-4 w-4 text-green-500" />
                <span>{isSigningIn ? t('authLoggingIn') : t('authLogin')}</span>
              </button>
            )}

            {/* Config & Customization Menu Dropdown button */}
            <div className="relative">
              <motion.button
                whileHover={{ rotate: 30 }}
                onClick={() => {
                  setIsConfigOpen(!isConfigOpen);
                  setIsUserMenuOpen(false);
                }}
                className={`p-2 rounded-full border transition-all ${
                  theme === 'dark'
                    ? 'border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-900'
                    : 'border-neutral-200 text-neutral-600 hover:text-black hover:bg-neutral-150'
                }`}
                title={t('configTitle')}
              >
                <Settings className="h-5 w-5" />
              </motion.button>

              {/* Settings Dropdown Box */}
              <AnimatePresence>
                {isConfigOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute right-0 mt-3 w-64 rounded-xl border p-4 shadow-2xl z-50 ${
                      theme === 'dark'
                        ? 'bg-[#0f0f0f] border-neutral-800 text-white'
                        : 'bg-white border-neutral-200 text-neutral-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3 border-b pb-2 border-neutral-800/10">
                      <span className="font-oswald text-sm uppercase tracking-wider font-bold text-green-500">
                        {t('configTitle')}
                      </span>
                      <button
                        onClick={() => setIsConfigOpen(false)}
                        className="text-neutral-500 hover:text-neutral-300"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Language Settings */}
                    <div className="mb-4">
                      <span className="block text-xs font-roboto mb-2 text-neutral-400 flex items-center">
                        <Globe className="h-3.5 w-3.5 mr-1" />
                        {t('languageLabel')}
                      </span>
                      <div className="grid grid-cols-3 gap-1">
                        {(['pt', 'en', 'es'] as Language[]).map((lang) => (
                          <button
                            key={lang}
                            onClick={() => setLanguage(lang)}
                            className={`py-1 px-2 text-xs rounded border font-bold uppercase transition-all ${
                              language === lang
                                ? 'bg-green-500 border-green-500 text-black'
                                : theme === 'dark'
                                ? 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
                                : 'border-neutral-200 bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                            }`}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setIsConfigOpen(!isConfigOpen)}
              className={`p-2 rounded-full border ${
                theme === 'dark' ? 'border-neutral-800 text-neutral-300' : 'border-neutral-200 text-neutral-500'
              }`}
            >
              <Settings className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark' ? 'hover:bg-neutral-950' : 'hover:bg-neutral-100'
              }`}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Configuration modal simplified for mobile overlay */}
      <AnimatePresence>
        {isConfigOpen && (
          <div className="md:hidden">
            {/* The config is already rendered above, but let's replicate settings layout cleanly for mobile users as a simple absolute container */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`border-b px-4 py-4 ${
                theme === 'dark' ? 'bg-[#121212] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="font-oswald text-xs uppercase text-green-500 font-bold">
                    {t('configTitle')}
                  </span>
                  <div className="flex items-center gap-1">
                    {(['pt', 'en', 'es'] as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={`px-2.5 py-1 text-xs font-bold rounded uppercase ${
                          language === lang
                            ? 'bg-green-550 bg-green-500 text-black'
                            : theme === 'dark'
                            ? 'bg-neutral-900 text-neutral-400'
                            : 'bg-neutral-205 bg-neutral-200 text-neutral-600'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden overflow-hidden border-t ${
              theme === 'dark' ? 'bg-black border-neutral-900' : 'bg-white border-neutral-200'
            }`}
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium font-oswald tracking-wide uppercase transition-colors ${
                    activeView === item.id
                      ? 'text-green-500 bg-green-500/10 font-bold'
                      : theme === 'dark'
                      ? 'text-neutral-300 hover:bg-neutral-900'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              ))}

              <div className="pt-4 border-t border-neutral-800/10 px-4 space-y-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onJoinClick();
                  }}
                  className="w-full text-center bg-green-500 text-black py-3 rounded-lg text-sm font-bold font-oswald uppercase tracking-wider shadow-lg"
                >
                  {t('sloganJoin')}
                </button>

                {/* Mobile User Profile block */}
                {loading ? (
                  <div className="h-10 w-full rounded-lg bg-neutral-900 border border-neutral-800 animate-pulse" />
                ) : user ? (
                  <div className={`mt-2 p-3 rounded-xl border flex flex-col gap-3 ${
                    theme === 'dark' ? 'bg-[#0a0a0a] border-neutral-850' : 'bg-neutral-50 border-neutral-200'
                  }`}>
                    <div className="flex items-center gap-3">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt={user.displayName || 'Google Profile'}
                          className="h-10 w-10 rounded-full border border-green-500 object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-green-500 text-black flex items-center justify-center font-bold font-oswald text-sm">
                          {user.displayName?.charAt(0).toUpperCase() || 'U'}
                        </div>
                      )}
                      <div className="flex flex-col min-w-0">
                        <span className="font-extrabold font-oswald text-xs uppercase text-green-500 truncate leading-none">
                          {user.displayName}
                        </span>
                        <span className="text-[10px] text-neutral-400 truncate mt-1">
                          {user.email}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          const element = document.getElementById('my-bookings-section');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          } else {
                            const bookingAnchor = document.getElementById('booking-form-anchor');
                            if (bookingAnchor) {
                              bookingAnchor.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }
                          }
                        }}
                        className={`flex-1 text-center py-2.5 text-[10px] font-bold font-oswald uppercase tracking-wider border rounded-lg flex items-center justify-center gap-1.5 ${
                          theme === 'dark' ? 'border-neutral-800 text-green-400 hover:bg-neutral-900' : 'border-neutral-200 text-green-600 hover:bg-neutral-100'
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{t('authMyBookings')}</span>
                      </button>
                      <button
                        onClick={async () => {
                          setIsMobileMenuOpen(false);
                          await logout();
                        }}
                        className={`flex-1 text-center py-2.5 text-[10px] font-bold font-oswald uppercase tracking-wider border rounded-lg flex items-center justify-center gap-1.5 ${
                          theme === 'dark' ? 'border-neutral-800 text-red-400 hover:bg-neutral-900' : 'border-neutral-200 text-red-500 hover:bg-neutral-100'
                        }`}
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>{t('authLogout')}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={async () => {
                      setIsMobileMenuOpen(false);
                      try {
                        await signInWithGoogle();
                      } catch (err) {
                        console.error("Mobile Sign-in failed", err);
                      }
                    }}
                    className="w-full bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 text-white py-3 rounded-lg text-xs font-bold font-oswald uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogIn className="h-4 w-4 text-green-500" />
                    <span>{t('authLogin')}</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
