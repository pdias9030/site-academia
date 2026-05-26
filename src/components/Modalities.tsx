/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Flame, Compass, ShieldCheck, CheckCircle2, ChevronRight, CalendarCheck, Send, Smartphone, UserCheck, Activity, HeartPulse, ClipboardList, Calendar, Clock, Smile } from 'lucide-react';
import { collection, doc, setDoc, addDoc, query, where, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Language, Theme } from '../types';
import { translations } from '../translations';
import { useAuth } from '../contexts/AuthContext';


interface ModalitiesProps {
  language: Language;
  theme: Theme;
  onBookingSuccess: (modalityTitle: string) => void;
  selectedPreSetModality?: string;
}

export default function Modalities({
  language,
  theme,
  onBookingSuccess,
  selectedPreSetModality = '',
}: ModalitiesProps) {
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    modality: selectedPreSetModality || 'musculacao',
    day: 'segunda',
    time: 'noite',
    // Step 2 Fields
    phone: '',
    cpf: '',
    birthDate: '',
    fitnessGoal: 'hipertrofia',
    healthRestrictions: '',
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [userBookings, setUserBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  const t = (key: string) => translations[key]?.[language] || key;

  // Auto-propagate user details from Google profile
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  // Read live bookings from Firestore safely
  useEffect(() => {
    if (!user || !user.email) {
      setUserBookings([]);
      return;
    }

    setLoadingBookings(true);
    const q = query(
      collection(db, "gym_bookings"),
      where("email", "==", user.email.toLowerCase().trim())
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() });
      });
      // Sort list by timestamp descending
      list.sort((a, b) => {
        const timeA = a.timestamp || '';
        const timeB = b.timestamp || '';
        return timeB.localeCompare(timeA);
      });
      setUserBookings(list);
      setLoadingBookings(false);
    }, (error) => {
      console.error("Firestore live query failed:", error);
      setLoadingBookings(false);
    });

    return () => unsubscribe();
  }, [user]);

  const modalitiesList = [
    {
      id: 'musculacao',
      icon: <Dumbbell className="h-8 w-8 text-green-500" />,
      titleKey: 'musculacaoTitle',
      descKey: 'musculacaoDesc',
      benefits: {
        pt: ['Aparelhos ergonômicos importados', 'Acompanhamento de instrutores dedicados', 'Foco em hipertrofia e postural'],
        en: ['Biomechanical imported machinery', 'Fully dedicated professional assistance', 'Focus on posture & hypertrophy'],
        es: ['Maquinaria ergonómica importada', 'Asistencia personalizada por instructores', 'Enfoque en postura e hipertrofia'],
      },
      gradient: 'from-green-500/20 to-emerald-500/5',
    },
    {
      id: 'crossfit',
      icon: <Flame className="h-8 w-8 text-green-500" />,
      titleKey: 'crossfitTitle',
      descKey: 'crossfitDesc',
      benefits: {
        pt: ['Box oficial filiado Rogue', 'Treinos dinâmicos de alta intensidade', 'Comunidade engajada e amigável'],
        en: ['Official affiliate Rogue Box', 'Dynamic high-intensity workouts', 'Engaging, supportive community'],
        es: ['Box oficial Rogue afiliado', 'Entrenamientos dinámicos de alta intensidad', 'Comunidad muy unida y motivada'],
      },
      gradient: 'from-green-500/20 to-lime-500/5',
    },
    {
      id: 'yoga',
      icon: <Compass className="h-8 w-8 text-green-500" />,
      titleKey: 'yogaTitle',
      descKey: 'yogaDesc',
      benefits: {
        pt: ['Salas climatizadas e tranquilas', 'Melhora da postura e flexibilidade', 'Alívio extremo do estresse diário'],
        en: ['Fully air-conditioned silent studios', 'Posture Correction & full flexibility', 'Massive reduction of mental stress'],
        es: ['Salas climatizadas y tranquilas', 'Mejora postural y flexibilidad profunda', 'Alivio absoluto de tensiones diarias'],
      },
      gradient: 'from-green-500/20 to-teal-550/5',
    },
    {
      id: 'lutas',
      icon: <ShieldCheck className="h-8 w-8 text-green-500" />,
      titleKey: 'lutasTitle',
      descKey: 'lutasDesc',
      benefits: {
        pt: ['Tatames limpos continuamente', 'Treinos sob medida com Faixas Pretas', 'Aumento de reflexo e foco mental'],
        en: ['Continuously sanitized professional mats', 'Classes guided strictly by Black Belts', 'Boost in reflexes and mental focus'],
        es: ['Tatames profesionales desinfectados', 'Clases con cinturones negros de nivel', 'Aumento de reflejos y enfoque mental'],
      },
      gradient: 'from-green-500/20 to-green-600/5',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep === 1) {
      if (!formData.name || !formData.email) return;

      setIsSubmitting(true);
      try {
        // Sanitize the email document ID and ensure it complies with security rules regex
        const sanitizedEmailId = formData.email.trim().toLowerCase().replace(/[^a-zA-Z0-9_\-\+\.\@]/g, '');
        
        const promoPayload = {
          name: formData.name.trim(),
          email: formData.email.trim(),
          modality: formData.modality,
          day: formData.day,
          time: formData.time,
          timestamp: new Date().toISOString()
        };

        // Write directly to our Firebase/Firestore database!
        await setDoc(doc(db, "promotional_emails", sanitizedEmailId), promoPayload);

        // Also sync local storage for redundancy
        try {
          const savedPromotions = JSON.parse(localStorage.getItem('promotional_emails') || '[]');
          if (!savedPromotions.some((item: any) => item.email.toLowerCase() === formData.email.toLowerCase())) {
            savedPromotions.push(promoPayload);
            localStorage.setItem('promotional_emails', JSON.stringify(savedPromotions));
          }
        } catch (storageErr) {
          console.warn("Storage warning:", storageErr);
        }

        setIsSubmitting(false);
        setCurrentStep(2);
        
        // Smoothly scroll back to the starting point of the lead booking card
        setTimeout(() => {
          const element = document.getElementById('booking-form-anchor');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } catch (err) {
        setIsSubmitting(false);
        console.error("Firestore promotional email save failed:", err);
        handleFirestoreError(err, OperationType.WRITE, 'promotional_emails');
      }
    } else {
      if (!formData.phone || !formData.cpf || !formData.birthDate) return;

      setIsSubmitting(true);
      try {
        const bookingPayload: Record<string, any> = {
          name: formData.name.trim(),
          email: formData.email.trim(),
          modality: formData.modality,
          day: formData.day,
          time: formData.time,
          phone: formData.phone.trim(),
          cpf: formData.cpf.trim(),
          birthDate: formData.birthDate.trim(),
          timestamp: new Date().toISOString()
        };
        if (formData.fitnessGoal) {
          bookingPayload.fitnessGoal = formData.fitnessGoal;
        }
        if (formData.healthRestrictions) {
          bookingPayload.healthRestrictions = formData.healthRestrictions.trim();
        }

        // Add to our live booking collections in Firestore
        await addDoc(collection(db, "gym_bookings"), bookingPayload);

        // Redundancy in local storage
        try {
          const gymBookings = JSON.parse(localStorage.getItem('gym_bookings') || '[]');
          gymBookings.push(bookingPayload);
          localStorage.setItem('gym_bookings', JSON.stringify(gymBookings));
        } catch (storageErr) {
          console.warn("Storage warning:", storageErr);
        }

        setIsSubmitting(false);
        setFormSubmitted(true);
        const chosenModality = modalitiesList.find((m) => m.id === formData.modality);
        const title = chosenModality ? t(chosenModality.titleKey) : formData.modality;
        onBookingSuccess(title);
      } catch (err) {
        setIsSubmitting(false);
        console.error("Firestore booking save failed:", err);
        handleFirestoreError(err, OperationType.CREATE, 'gym_bookings');
      }
    }
  };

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
    <div className={`py-10 sm:py-14 border-t ${theme === 'dark' ? 'bg-black border-neutral-900 text-white' : 'bg-[#fcfdfa] border-neutral-200 text-neutral-900'}`} id="modalities">
      <div className="w-full max-w-none px-4 sm:px-8 lg:px-12 xl:px-20">
        
        {/* Header containing detailed descriptive titles for Modalities */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="text-center mb-8"
        >
          <span className="text-green-500 font-mono font-bold tracking-widest uppercase text-xs">
            {t('navModalities')}
          </span>
          <h2 className={`text-3xl md:text-4xl font-bold font-oswald uppercase tracking-tight mt-1 ${theme === 'dark' ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-150 to-green-400' : 'text-neutral-900'}`}>
            {t('modHeaderTitle')}
          </h2>
          <p className={`mt-2 max-w-2xl mx-auto text-xs sm:text-sm font-roboto ${theme === 'dark' ? 'text-neutral-450 text-neutral-400' : 'text-neutral-600'}`}>
            {t('modHeaderSubtitle')}
          </p>
        </motion.div>

        {/* Grid display with 4 Gym Modalities */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10"
        >
          {modalitiesList.map((mod) => (
            <motion.div
              key={mod.id}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className={`rounded-2xl border p-5 sm:p-6 transition-all flex flex-col justify-between overflow-hidden relative ${
                theme === 'dark'
                  ? 'bg-[#0a0a0a] border-neutral-900 text-white'
                  : 'bg-white border-neutral-200 text-neutral-800 shadow-sm'
              }`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl opacity-20 filter blur-2xl -z-10 rounded-full" />
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 bg-green-500/10 rounded-xl border border-green-500/20">
                    {mod.icon}
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500 tracking-wider">
                    # {mod.id.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-oswald text-white uppercase tracking-wider mb-2">
                  {t(mod.titleKey)}
                </h3>
                
                <p className={`text-xs font-roboto leading-relaxed mb-4 ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  {t(mod.descKey)}
                </p>

                {/* Bullet points benefits */}
                <ul className="space-y-2 mb-4">
                  {mod.benefits[language].map((benefit, i) => (
                    <li key={i} className="flex items-start text-xs font-roboto">
                      <ChevronRight className="h-3.5 w-3.5 text-green-500 mr-1.5 flex-shrink-0 mt-0.5" />
                      <span className={theme === 'dark' ? 'text-neutral-300' : 'text-neutral-705'}>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Booking Link button within card */}
              <button
                onClick={() => {
                  setFormData((prev) => ({ ...prev, modality: mod.id }));
                  const element = document.getElementById('booking-form-anchor');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
                className={`w-full py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider font-oswald border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  formData.modality === mod.id
                    ? 'bg-green-500 border-green-500 text-black shadow-md shadow-green-500/10'
                    : 'border-green-500/30 text-green-500 hover:bg-green-500/10'
                }`}
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                <span>
                  {formData.modality === mod.id 
                    ? (language === 'pt' ? 'Garantir Alta Performance' : language === 'en' ? 'Secure High Performance' : 'Garantizar Alto Rendimiento') 
                    : t('ctaSchedule')}
                </span>
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Lead Booking Form Section (Agendamento de aula experimental) */}
        <div id="booking-form-anchor" className="scroll-mt-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={itemVariants}
            className={`rounded-3xl border overflow-hidden p-5 sm:p-8 transition-all shadow-xl relative ${
              theme === 'dark'
                ? 'bg-[#0a0a0a] border-green-500/10'
                : 'bg-neutral-50 border-neutral-200'
            }`}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 via-emerald-400 to-green-600" />
            
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.div
                  key={`booking-form-step-${currentStep}`}
                  initial={{ opacity: 0, x: currentStep === 1 ? -15 : 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: currentStep === 1 ? 15 : -15 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Step headers */}
                  {currentStep === 1 ? (
                    <div className="text-center mb-6">
                      <h3 className="text-xl sm:text-2xl font-bold font-oswald text-white uppercase tracking-wider">
                        {t('bookTrialTitle')}
                      </h3>
                      <p className={`mt-1 text-xs font-roboto ${theme === 'dark' ? 'text-neutral-450 text-neutral-400' : 'text-neutral-600'}`}>
                        {t('bookTrialSubtitle')}
                      </p>
                    </div>
                  ) : (
                    <div className="text-center mb-6">
                      <div className="flex items-center justify-center gap-3 mb-4 font-mono text-[9px] uppercase tracking-widest">
                        <small className="flex items-center gap-1.5 text-neutral-500 font-bold">
                          <span className="w-5 h-5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 flex items-center justify-center font-bold">✓</span>
                          {language === 'pt' ? 'E-mail Promocional Salvo' : 'Email Captured'}
                        </small>
                        <div className="w-8 h-[1.5px] bg-green-500/30" />
                        <span className="flex items-center gap-1.5 text-green-500 font-black">
                          <span className="w-5 h-5 rounded-full bg-green-500 text-black flex items-center justify-center font-bold animate-pulse">2</span>
                          {language === 'pt' ? 'Cadastro na Academia' : 'Gym Profile'}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-oswald text-white uppercase tracking-wider">
                        {language === 'pt' ? 'Dados Necessários para a Academia' : 'Official Member Details'}
                      </h3>
                      <p className={`mt-1 text-xs font-roboto ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                        {language === 'pt' 
                          ? 'Informe seus dados de acesso obrigatórios para liberação automática do seu CPF na catraca.' 
                          : 'Enter your required access credentials for immediate turnstile activation.'}
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4 max-w-4xl mx-auto">
                    {currentStep === 1 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Name input */}
                        <div className="flex flex-col">
                          <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold">
                            {t('fieldName')} <span className="text-green-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                            placeholder={language === 'pt' ? 'Ex: João da Silva' : language === 'en' ? 'Ex: John Doe' : 'Ej: Juan Pérez'}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-roboto transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${
                              theme === 'dark'
                                ? 'bg-[#0f0f0f] border-neutral-800 text-white placeholder-neutral-600 focus:border-green-500'
                                : 'bg-white border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:border-green-500'
                            }`}
                          />
                        </div>

                        {/* Email input */}
                        <div className="flex flex-col">
                          <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold">
                            {t('fieldEmail')} <span className="text-green-500">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                            placeholder="seuemail@exemplo.com"
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-roboto transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${
                              theme === 'dark'
                                ? 'bg-[#0f0f0f] border-neutral-800 text-white placeholder-neutral-600 focus:border-green-500'
                                : 'bg-white border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:border-green-500'
                            }`}
                          />
                        </div>

                        {/* Modality selector */}
                        <div className="flex flex-col">
                          <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold">
                            {t('fieldModality')}
                          </label>
                          <select
                            value={formData.modality}
                            onChange={(e) => setFormData((prev) => ({ ...prev, modality: e.target.value }))}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-roboto transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${
                              theme === 'dark'
                                ? 'bg-[#0f0f0f] border-neutral-800 text-white focus:border-green-500'
                                : 'bg-white border-neutral-300 text-neutral-800 focus:border-green-500'
                            }`}
                          >
                            <option value="musculacao">{t('musculacaoTitle')}</option>
                            <option value="crossfit">{t('crossfitTitle')}</option>
                            <option value="yoga">{t('yogaTitle')}</option>
                            <option value="lutas">{t('lutasTitle')}</option>
                          </select>
                        </div>

                        {/* Preferred Day and Shift Selection */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex flex-col">
                            <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold">
                              {t('fieldDay')}
                            </label>
                            <select
                              value={formData.day}
                              onChange={(e) => setFormData((prev) => ({ ...prev, day: e.target.value }))}
                              className={`w-full px-3 py-2.5 rounded-xl border text-xs font-roboto focus:outline-none focus:ring-2 focus:ring-green-500 ${
                                theme === 'dark'
                                  ? 'bg-[#0f0f0f] border-neutral-800 text-white'
                                  : 'bg-white border-neutral-300 text-neutral-800'
                              }`}
                            >
                              <option value="segunda">{t('dayMonday')}</option>
                              <option value="terca">{t('dayTuesday')}</option>
                              <option value="quarta">{t('dayWednesday')}</option>
                              <option value="quinta">{t('dayThursday')}</option>
                              <option value="sexta">{t('dayFriday')}</option>
                              <option value="sabado">{t('daySaturday')}</option>
                            </select>
                          </div>
                          
                          <div className="flex flex-col">
                            <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold">
                              {t('fieldTime')}
                            </label>
                            <select
                              value={formData.time}
                              onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
                              className={`w-full px-3 py-2.5 rounded-xl border text-xs font-roboto focus:outline-none focus:ring-2 focus:ring-green-500 ${
                                theme === 'dark'
                                  ? 'bg-[#0f0f0f] border-neutral-800 text-white'
                                  : 'bg-white border-neutral-300 text-neutral-800'
                              }`}
                            >
                              <option value="manha">{t('timeMorning')}</option>
                              <option value="tarde">{t('timeAfternoon')}</option>
                              <option value="noite">{t('timeNight')}</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* WhatsApp / Celular */}
                        <div className="flex flex-col">
                          <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold flex items-center gap-1.5">
                            <Smartphone className="h-3 w-3 text-green-500" />
                            {language === 'pt' ? 'WhatsApp / Celular' : 'WhatsApp / Mobile'} <span className="text-green-500">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => {
                              let val = e.target.value.replace(/\D/g, '');
                              if (val.length > 11) val = val.substring(0, 11);
                              if (val.length > 10) {
                                val = `(${val.substring(0, 2)}) ${val.substring(2, 7)}-${val.substring(7)}`;
                              } else if (val.length > 6) {
                                val = `(${val.substring(0, 2)}) ${val.substring(2, 6)}-${val.substring(6)}`;
                              } else if (val.length > 2) {
                                val = `(${val.substring(0, 2)}) ${val.substring(2)}`;
                              }
                              setFormData((prev) => ({ ...prev, phone: val }));
                            }}
                            placeholder="(24) 99999-9999"
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-roboto transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${
                              theme === 'dark'
                                ? 'bg-[#0f0f0f] border-neutral-800 text-white placeholder-neutral-600 focus:border-green-500'
                                : 'bg-white border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:border-green-500'
                            }`}
                          />
                        </div>

                        {/* CPF */}
                        <div className="flex flex-col">
                          <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold flex items-center gap-1.5">
                            <UserCheck className="h-3 w-3 text-green-500" />
                            {language === 'pt' ? 'CPF (Necessário para Matrícula)' : 'CPF ID (Tax Registry)'} <span className="text-green-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.cpf}
                            onChange={(e) => {
                              let val = e.target.value.replace(/\D/g, '');
                              if (val.length > 11) val = val.substring(0, 11);
                              if (val.length > 9) {
                                val = `${val.substring(0, 3)}.${val.substring(3, 6)}.${val.substring(6, 9)}-${val.substring(9)}`;
                              } else if (val.length > 6) {
                                val = `${val.substring(0, 3)}.${val.substring(3, 6)}.${val.substring(6)}`;
                              } else if (val.length > 3) {
                                val = `${val.substring(0, 3)}.${val.substring(3)}`;
                              }
                              setFormData((prev) => ({ ...prev, cpf: val }));
                            }}
                            placeholder="000.000.000-00"
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-roboto transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${
                              theme === 'dark'
                                ? 'bg-[#0f0f0f] border-neutral-800 text-white placeholder-neutral-600 focus:border-green-500'
                                : 'bg-white border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:border-green-500'
                            }`}
                          />
                        </div>

                        {/* Birth Date */}
                        <div className="flex flex-col">
                          <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold flex items-center gap-1.5">
                            <Activity className="h-3 w-3 text-green-500" />
                            {language === 'pt' ? 'Data de Nascimento' : 'Date of Birth'} <span className="text-green-500">*</span>
                          </label>
                          <input
                            type="date"
                            required
                            value={formData.birthDate}
                            onChange={(e) => setFormData((prev) => ({ ...prev, birthDate: e.target.value }))}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-roboto transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${
                              theme === 'dark'
                                ? 'bg-[#0f0f0f] border-neutral-800 text-white focus:border-green-500'
                                : 'bg-white border-neutral-300 text-neutral-800 focus:border-green-510 focus:border-green-500'
                            }`}
                          />
                        </div>

                        {/* Objectives Selection */}
                        <div className="flex flex-col">
                          <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold flex items-center gap-1.5">
                            <HeartPulse className="h-3 w-3 text-green-500" />
                            {language === 'pt' ? 'Objetivo Principal de Treino' : 'Primary Workout Goal'}
                          </label>
                          <select
                            value={formData.fitnessGoal}
                            onChange={(e) => setFormData((prev) => ({ ...prev, fitnessGoal: e.target.value }))}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-roboto transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${
                              theme === 'dark'
                                ? 'bg-[#0f0f0f] border-neutral-800 text-white focus:border-green-500'
                                : 'bg-white border-neutral-300 text-neutral-800 focus:border-green-500'
                            }`}
                          >
                            <option value="hipertrofia">{language === 'pt' ? 'Ganho de Massa Muscular / Hipertrofia' : 'Gain Muscle / Hypertrophy'}</option>
                            <option value="emagrecimento">{language === 'pt' ? 'Emagrecimento & Definição Muscular' : 'Fat Loss & Definition'}</option>
                            <option value="saude">{language === 'pt' ? 'Condicionamento Físico & Qualidade de Vida' : 'Cardio & Well-being'}</option>
                            <option value="flexibilidade">{language === 'pt' ? 'Melhora de Postura, Flexibilidade & Stress' : 'Posture Correction & Yoga'}</option>
                            <option value="lutas">{language === 'pt' ? 'Aprimorar Defesa Pessoal & Reflexo' : 'Martial Arts & Reflexes'}</option>
                          </select>
                        </div>

                        {/* Medical Restrictions / Health conditions */}
                        <div className="flex flex-col md:col-span-2">
                          <label className="text-[10px] uppercase font-mono tracking-wider mb-1.5 text-neutral-400 font-bold">
                            {language === 'pt' ? 'Existe alguma lesão ou limitação física?' : 'Any medical conditions, injuries or restrictions?'}
                          </label>
                          <input
                            type="text"
                            value={formData.healthRestrictions}
                            onChange={(e) => setFormData((prev) => ({ ...prev, healthRestrictions: e.target.value }))}
                            placeholder={language === 'pt' ? 'Ex: Dor na lombar, problemas articulares (ou deixe em branco)' : 'Ex: Lower back issues, knee pain (or leave blank)'}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-roboto transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${
                              theme === 'dark'
                                ? 'bg-[#0f0f0f] border-neutral-800 text-white placeholder-neutral-600 focus:border-green-500'
                                : 'bg-white border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:border-green-500'
                            }`}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                      {currentStep === 2 && (
                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className={`w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold font-oswald uppercase tracking-wider border transition-all cursor-pointer ${
                            theme === 'dark'
                              ? 'border-neutral-800 bg-neutral-900/20 text-neutral-400 hover:text-white hover:bg-neutral-900/50'
                              : 'border-neutral-300 bg-neutral-50 text-neutral-600 hover:text-black hover:bg-neutral-100'
                          }`}
                        >
                          {language === 'pt' ? 'Voltar' : 'Back'}
                        </button>
                      )}
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full sm:w-auto bg-green-500 text-black px-8 py-3 rounded-full text-xs font-bold font-oswald uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                          isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-green-400'
                        }`}
                      >
                        {isSubmitting ? (
                          <div className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Send className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {currentStep === 1 
                            ? t('btnSubmitBooking') 
                            : (language === 'pt' ? 'Concluir Cadastro de Vaga' : 'Complete Registration')}
                        </span>
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="text-center py-6"
                >
                  <div className="inline-flex p-4 bg-green-500/10 rounded-full border border-green-500/20 text-green-500 mb-6">
                    <CheckCircle2 className="h-10 w-10 animate-bounce" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-oswald text-green-500 uppercase tracking-wider mb-2">
                    {t('successTitle')}
                  </h3>
                  <p className="text-base sm:text-lg font-roboto text-white font-medium mb-2">
                    {language === 'pt'
                      ? `Olá, ${formData.name}! Seu VIP Pass para ${
                          formData.modality === 'musculacao'
                            ? 'Musculação'
                            : formData.modality === 'crossfit'
                            ? 'CrossFit'
                            : formData.modality === 'yoga'
                            ? 'Yoga'
                            : 'Lutas'
                        } está 100% garantido.`
                      : language === 'en'
                      ? `Hello, ${formData.name}! Your VIP Pass for ${
                          formData.modality === 'musculacao'
                            ? 'Weight Training'
                            : formData.modality === 'crossfit'
                            ? 'CrossFit'
                            : formData.modality === 'yoga'
                            ? 'Yoga'
                            : 'Martial Arts'
                        } is 100% secured.`
                      : `¡Hola, ${formData.name}! Tu pase VIP para ${
                          formData.modality === 'musculacao'
                            ? 'Musculación'
                            : formData.modality === 'crossfit'
                            ? 'CrossFit'
                            : formData.modality === 'yoga'
                            ? 'Yoga'
                            : 'Luchas'
                        } está asegurado.`}
                  </p>
                  
                  {/* Digital Voucher Stub */}
                  <div className={`my-6 p-4 max-w-md mx-auto rounded-2xl border font-mono text-left text-xs ${theme === 'dark' ? 'bg-[#0b0c0a] border-neutral-850' : 'bg-white border-neutral-200'}`}>
                    <div className="border-b border-dashed border-neutral-700 pb-2 mb-3 flex justify-between items-center">
                      <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">VIP EXPERIMENTAL PASS</span>
                      <span className="text-[9px] text-neutral-500">COD-#{(Math.floor(Math.random() * 900000) + 100000)}</span>
                    </div>
                    <div className="space-y-1.5 text-neutral-400">
                      <div><span className="text-neutral-500 uppercase text-[9px]">MEMBRO:</span> <strong className="text-white">{formData.name}</strong></div>
                      <div><span className="text-neutral-500 uppercase text-[9px]">DIRETÓRICO DE E-MAIL:</span> <span className="text-white">{formData.email}</span></div>
                      <div><span className="text-neutral-500 uppercase text-[9px]">DADOS CADASTRAIS:</span> <span className="text-white">{language === 'pt' ? 'CPF' : 'CPF ID'} {formData.cpf} / Tel {formData.phone}</span></div>
                      <div><span className="text-neutral-500 uppercase text-[9px]">TREINO:</span> <strong className="text-green-400 uppercase">{formData.modality}</strong></div>
                      <div><span className="text-neutral-500 uppercase text-[9px]">DATA RESERVADA:</span> <strong className="text-white capitalize">{formData.day} ({formData.time})</strong></div>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-dashed border-neutral-700 text-center text-[9px] text-neutral-500 uppercase">
                      * {language === 'pt' ? 'E-mail cadastrado na lista promocional para ofertas futuras.' : 'Email successfully enrolled in promotional alerts.'}
                    </div>
                  </div>

                  <p className={`max-w-md mx-auto text-xs font-roboto leading-relaxed mb-8 ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                    {t('successDesc')}
                  </p>
                  
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setCurrentStep(1);
                      setFormData({
                        name: '',
                        email: '',
                        modality: 'musculacao',
                        day: 'segunda',
                        time: 'noite',
                        phone: '',
                        cpf: '',
                        birthDate: '',
                        fitnessGoal: 'hipertrofia',
                        healthRestrictions: '',
                      });
                    }}
                    className={`px-6 py-2.5 rounded-full text-xs font-bold font-oswald uppercase tracking-wider border transition-all ${
                      theme === 'dark'
                        ? 'border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-900'
                        : 'border-neutral-200 text-neutral-600 hover:text-black hover:bg-neutral-100'
                    }`}
                  >
                    {t('btnBackToHome')}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Live synced Database Bookings Section */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: 'spring' }}
            id="my-bookings-section"
            className={`mt-14 pt-8 border-t border-dashed ${
              theme === 'dark' ? 'border-neutral-900 bg-black' : 'border-neutral-200'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-500/10 border border-green-500/20 text-green-500 rounded-xl">
                <ClipboardList className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-oswald text-lg uppercase tracking-wider font-extrabold text-white">
                  {t('authMyBookings')}
                </h3>
                <p className="text-[9px] uppercase font-mono tracking-wider text-green-500 font-bold">
                  {language === 'pt' ? 'Banco de dados sincronizado em tempo real' : 'Real-time database feed'}
                </p>
              </div>
            </div>

            {loadingBookings ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-28 rounded-xl bg-neutral-900 border border-neutral-850 animate-pulse" />
                ))}
              </div>
            ) : userBookings.length === 0 ? (
              <div className={`p-8 rounded-2xl border text-center max-w-lg mx-auto ${
                theme === 'dark' ? 'bg-[#050505] border-neutral-900 text-neutral-400' : 'bg-white border-neutral-100 text-neutral-600'
              }`}>
                <Smile className="h-10 w-10 text-neutral-600 mx-auto mb-3 animate-pulse" />
                <p className="text-xs font-semibold font-roboto">
                  {language === 'pt'
                    ? 'Nenhum agendamento ativo encontrado para este e-mail.'
                    : 'No active trial bookings found for this email address.'}
                </p>
                <p className="text-[10px] text-neutral-500 mt-1 max-w-sm mx-auto">
                  {language === 'pt'
                    ? 'Preencha o formulário acima para agendar sua primeira aula grátis!'
                    : 'Submit the form above to secure your free membership trial passes!'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence mode="popLayout">
                  {userBookings.map((b, idx) => {
                    // Match modality title
                    const modalityText = b.modality === 'musculacao'
                      ? (language === 'pt' ? 'Musculação' : 'Weight Training')
                      : b.modality === 'crossfit'
                      ? 'CrossFit'
                      : b.modality === 'yoga'
                      ? 'Yoga'
                      : (language === 'pt' ? 'Lutas' : 'Martial Arts');

                    // Format date neatly
                    const bookDateStr = b.timestamp 
                      ? new Date(b.timestamp).toLocaleDateString(language === 'pt' ? 'pt-BR' : 'en-US', { day: 'numeric', month: 'short' })
                      : '';

                    return (
                      <motion.div
                        key={b.id || idx}
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -15 }}
                        layout
                        className={`p-4 rounded-xl border flex flex-col justify-between hover:border-green-500/20 transition-all ${
                          theme === 'dark' ? 'bg-[#0f0f0f] border-neutral-900 text-white shadow-xl' : 'bg-white border-neutral-200 text-neutral-800'
                        }`}
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2 border-b border-dashed border-neutral-800 pb-2">
                            <span className="text-[9px] font-mono text-green-500 font-extrabold uppercase tracking-widest bg-green-500/5 px-2 py-0.5 rounded border border-green-500/10">
                              {modalityText}
                            </span>
                            <span className="text-[9px] text-neutral-500 font-mono">
                              {bookDateStr}
                            </span>
                          </div>

                          <div className="space-y-1.5 mt-2.5 text-xs font-roboto">
                            <div className="flex items-center gap-1.5 text-neutral-300">
                              <Calendar className="h-3.5 w-3.5 text-green-500 shrink-0" />
                              <span className="capitalize">{b.day}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-neutral-300">
                              <Clock className="h-3.5 w-3.5 text-green-500 shrink-0" />
                              <span className="capitalize">{b.time}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-2.5 border-t border-neutral-850 flex justify-between items-center">
                          <span className="text-[8px] font-mono text-neutral-500 uppercase">
                            ID: {b.id ? b.id.substring(0, 8).toUpperCase() : 'VIP'}
                          </span>
                          <span className="text-[9px] uppercase font-mono tracking-widest text-green-500 font-extrabold flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse shrink-0" />
                            {language === 'pt' ? 'Ativo' : 'Active'}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        )}

      </div>
    </div>
  );
}
