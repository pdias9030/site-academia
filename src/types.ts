/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'pt' | 'en' | 'es';
export type Theme = 'dark' | 'light';
export type ActiveView = 'home' | 'modalities' | 'plans' | 'differentials';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  stars: number;
  avatar: string;
}

export interface Modality {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  image: string;
  benefits: Record<Language, string[]>;
  schedule: Record<Language, string>;
}

export interface PlanFeature {
  name: Record<Language, string>;
  silver: boolean;
  gold: boolean;
  black: boolean;
}

export interface GymPlan {
  id: string;
  name: string;
  price: Record<Language, string>;
  period: Record<Language, string>;
  description: Record<Language, string>;
  popular: boolean;
  color: string;
}
