"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Mic, Menu, Home, Users, Package, Briefcase, 
  Globe, UserPlus, ChevronRight, ChevronLeft, MapPin, 
  Sparkles, TrendingUp
} from 'lucide-react';

const globalPrograms = [
  { id: 'work', title: 'Work Abroad', icon: '💼', color: 'from-blue-500 to-indigo-500', count: '50k+ Jobs' },
  { id: 'study', title: 'Study Abroad', icon: '🎓', color: 'from-emerald-500 to-teal-500', count: '10k+ Courses' },
  { id: 'trade', title: 'Global Trade', icon: '📦', color: 'from-orange-500 to-amber-500', count: '100+ Markets' },
];

const countryData = [
  // 1. ASIA
  // South Asia
  { code: 'IN', id: 'india', name: 'India', region: 'Asia', subRegion: 'South Asia', jobs: '45.8k', employers: '1.2k', courses: '450', services: '560', tags: ['Manpower', 'IT Services', 'Trade', 'Education'], popular: '#TechJobs #Manpower', trending: true },
  { code: 'PK', id: 'pakistan', name: 'Pakistan', region: 'Asia', subRegion: 'South Asia', jobs: '15.2k', employers: '340', courses: '85', services: '190', tags: ['Manpower', 'Trade'], popular: '#Jobs #Manpower', trending: false },
  { code: 'BD', id: 'bangladesh', name: 'Bangladesh', region: 'Asia', subRegion: 'South Asia', jobs: '12.5k', employers: '280', courses: '60', services: '150', tags: ['Manpower', 'Textiles', 'Trade'], popular: '#Manpower #Export', trending: false },
  { code: 'NP', id: 'nepal', name: 'Nepal', region: 'Asia', subRegion: 'South Asia', jobs: '4.2k', employers: '110', courses: '35', services: '80', tags: ['Manpower', 'Tourism', 'Services'], popular: '#Manpower #Jobs', trending: false },
  { code: 'LK', id: 'srilanka', name: 'Sri Lanka', region: 'Asia', subRegion: 'South Asia', jobs: '5.8k', employers: '150', courses: '45', services: '95', tags: ['Manpower', 'Services', 'Tourism'], popular: '#Jobs #Trade', trending: false },
  { code: 'BT', id: 'bhutan', name: 'Bhutan', region: 'Asia', subRegion: 'South Asia', jobs: '1.1k', employers: '40', courses: '15', services: '30', tags: ['Tourism', 'Services'], popular: '#Jobs', trending: false },
  { code: 'MV', id: 'maldives', name: 'Maldives', region: 'Asia', subRegion: 'South Asia', jobs: '3.5k', employers: '120', courses: '20', services: '70', tags: ['Tourism', 'Hospitality'], popular: '#Hospitality #Jobs', trending: true },
  { code: 'AF', id: 'afghanistan', name: 'Afghanistan', region: 'Asia', subRegion: 'South Asia', jobs: '2.1k', employers: '60', courses: '10', services: '40', tags: ['Trade', 'Services'], popular: '#Trade', trending: false },
  
  // Southeast Asia
  { code: 'MY', id: 'malaysia', name: 'Malaysia', region: 'Asia', subRegion: 'Southeast Asia', jobs: '18.4k', employers: '420', courses: '120', services: '210', tags: ['Jobs', 'Education', 'Trade', 'Manufacturing'], popular: '#Jobs #Study', trending: true },
  { code: 'SG', id: 'singapore', name: 'Singapore', region: 'Asia', subRegion: 'Southeast Asia', jobs: '22.1k', employers: '580', courses: '95', services: '340', tags: ['Finance', 'Tech', 'Visa', 'Business'], popular: '#SGJobs #TechHub', trending: true },
  { code: 'ID', id: 'indonesia', name: 'Indonesia', region: 'Asia', subRegion: 'Southeast Asia', jobs: '14.5k', employers: '350', courses: '80', services: '180', tags: ['Manpower', 'Trade', 'Tourism'], popular: '#Jobs #Trade', trending: false },
  { code: 'TH', id: 'thailand', name: 'Thailand', region: 'Asia', subRegion: 'Southeast Asia', jobs: '16.2k', employers: '390', courses: '90', services: '200', tags: ['Tourism', 'Manufacturing', 'Business'], popular: '#Jobs #Business', trending: true },
  { code: 'VN', id: 'vietnam', name: 'Vietnam', region: 'Asia', subRegion: 'Southeast Asia', jobs: '15.8k', employers: '360', courses: '75', services: '170', tags: ['Manufacturing', 'IT Services', 'Trade'], popular: '#Tech #Trade', trending: false },
  { code: 'PH', id: 'philippines', name: 'Philippines', region: 'Asia', subRegion: 'Southeast Asia', jobs: '19.5k', employers: '410', courses: '110', services: '220', tags: ['Manpower', 'BPO', 'Healthcare'], popular: '#BPO #Manpower', trending: true },
  { code: 'MM', id: 'myanmar', name: 'Myanmar', region: 'Asia', subRegion: 'Southeast Asia', jobs: '3.2k', employers: '90', courses: '25', services: '60', tags: ['Manpower', 'Trade'], popular: '#Jobs', trending: false },
  { code: 'KH', id: 'cambodia', name: 'Cambodia', region: 'Asia', subRegion: 'Southeast Asia', jobs: '4.1k', employers: '110', courses: '30', services: '75', tags: ['Manpower', 'Trade', 'Tourism'], popular: '#Jobs', trending: false },
  { code: 'LA', id: 'laos', name: 'Laos', region: 'Asia', subRegion: 'Southeast Asia', jobs: '2.5k', employers: '70', courses: '15', services: '50', tags: ['Trade', 'Services'], popular: '#Trade', trending: false },
  { code: 'BN', id: 'brunei', name: 'Brunei', region: 'Asia', subRegion: 'Southeast Asia', jobs: '1.8k', employers: '50', courses: '20', services: '45', tags: ['Oil & Gas', 'Jobs'], popular: '#Jobs', trending: false },
  { code: 'TL', id: 'timorleste', name: 'Timor-Leste', region: 'Asia', subRegion: 'Southeast Asia', jobs: '1.2k', employers: '35', courses: '10', services: '25', tags: ['Trade', 'Services'], popular: '#Jobs', trending: false },

  // East Asia
  { code: 'CN', id: 'china', name: 'China', region: 'Asia', subRegion: 'East Asia', jobs: '55.2k', employers: '1.5k', courses: '380', services: '620', tags: ['Manufacturing', 'Trade', 'Tech', 'Business'], popular: '#Trade #Manufacturing', trending: true },
  { code: 'JP', id: 'japan', name: 'Japan', region: 'Asia', subRegion: 'East Asia', jobs: '28.5k', employers: '720', courses: '210', services: '410', tags: ['Tech', 'Jobs', 'Visa', 'Education'], popular: '#TechJobs #Study', trending: true },
  { code: 'KR', id: 'southkorea', name: 'South Korea', region: 'Asia', subRegion: 'East Asia', jobs: '24.1k', employers: '610', courses: '180', services: '350', tags: ['Tech', 'Manufacturing', 'Education'], popular: '#Tech #Jobs', trending: true },
  { code: 'KP', id: 'northkorea', name: 'North Korea', region: 'Asia', subRegion: 'East Asia', jobs: '0.5k', employers: '10', courses: '5', services: '15', tags: ['Trade'], popular: '#Trade', trending: false },
  { code: 'MN', id: 'mongolia', name: 'Mongolia', region: 'Asia', subRegion: 'East Asia', jobs: '2.8k', employers: '80', courses: '25', services: '65', tags: ['Mining', 'Trade'], popular: '#Jobs', trending: false },
  { code: 'TW', id: 'taiwan', name: 'Taiwan', region: 'Asia', subRegion: 'East Asia', jobs: '18.9k', employers: '450', courses: '140', services: '280', tags: ['Tech', 'Manufacturing', 'Trade'], popular: '#Tech #Trade', trending: true },

  // Central Asia
  { code: 'KZ', id: 'kazakhstan', name: 'Kazakhstan', region: 'Asia', subRegion: 'Central Asia', jobs: '7.5k', employers: '190', courses: '55', services: '120', tags: ['Trade', 'Energy', 'Business'], popular: '#Jobs #Trade', trending: false },
  { code: 'UZ', id: 'uzbekistan', name: 'Uzbekistan', region: 'Asia', subRegion: 'Central Asia', jobs: '6.2k', employers: '160', courses: '45', services: '110', tags: ['Manpower', 'Trade'], popular: '#Manpower', trending: false },
  { code: 'TM', id: 'turkmenistan', name: 'Turkmenistan', region: 'Asia', subRegion: 'Central Asia', jobs: '2.1k', employers: '60', courses: '15', services: '40', tags: ['Energy', 'Trade'], popular: '#Trade', trending: false },
  { code: 'KG', id: 'kyrgyzstan', name: 'Kyrgyzstan', region: 'Asia', subRegion: 'Central Asia', jobs: '3.4k', employers: '85', courses: '25', services: '70', tags: ['Manpower', 'Trade'], popular: '#Jobs', trending: false },
  { code: 'TJ', id: 'tajikistan', name: 'Tajikistan', region: 'Asia', subRegion: 'Central Asia', jobs: '2.8k', employers: '75', courses: '20', services: '60', tags: ['Manpower', 'Trade'], popular: '#Jobs', trending: false },

  // West Asia / Middle East
  { code: 'AE', id: 'uae', name: 'UAE', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '25.1k', employers: '850', courses: '45', services: '320', tags: ['Jobs', 'Manpower', 'Visa', 'Business', 'Trade'], popular: '#DubaiJobs #BusinessSetup', trending: true },
  { code: 'SA', id: 'saudi', name: 'Saudi Arabia', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '30.5k', employers: '600', courses: '30', services: '250', tags: ['Jobs', 'Manpower', 'Visa', 'Business'], popular: '#RiyadhJobs #Vision2030', trending: true },
  { code: 'QA', id: 'qatar', name: 'Qatar', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '15.2k', employers: '310', courses: '25', services: '180', tags: ['Jobs', 'Manpower', 'Visa', 'Projects'], popular: '#QatarJobs', trending: true },
  { code: 'KW', id: 'kuwait', name: 'Kuwait', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '12.8k', employers: '260', courses: '20', services: '150', tags: ['Jobs', 'Manpower', 'Trade'], popular: '#KuwaitJobs', trending: false },
  { code: 'OM', id: 'oman', name: 'Oman', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '9.5k', employers: '210', courses: '25', services: '120', tags: ['Jobs', 'Manpower', 'Business'], popular: '#OmanJobs', trending: false },
  { code: 'BH', id: 'bahrain', name: 'Bahrain', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '8.2k', employers: '190', courses: '30', services: '110', tags: ['Jobs', 'Finance', 'Business'], popular: '#BahrainJobs', trending: false },
  { code: 'YE', id: 'yemen', name: 'Yemen', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '1.5k', employers: '40', courses: '10', services: '35', tags: ['Trade', 'Services'], popular: '#Trade', trending: false },
  { code: 'IQ', id: 'iraq', name: 'Iraq', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '5.2k', employers: '140', courses: '35', services: '90', tags: ['Jobs', 'Trade', 'Construction'], popular: '#Jobs', trending: false },
  { code: 'IR', id: 'iran', name: 'Iran', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '8.5k', employers: '210', courses: '65', services: '140', tags: ['Trade', 'Manufacturing'], popular: '#Trade', trending: false },
  { code: 'JO', id: 'jordan', name: 'Jordan', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '6.8k', employers: '170', courses: '55', services: '115', tags: ['Jobs', 'Services', 'Education'], popular: '#Jobs', trending: false },
  { code: 'LB', id: 'lebanon', name: 'Lebanon', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '4.5k', employers: '120', courses: '45', services: '85', tags: ['Services', 'Trade', 'Education'], popular: '#Jobs', trending: false },
  { code: 'IL', id: 'israel', name: 'Israel', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '14.2k', employers: '380', courses: '90', services: '210', tags: ['Tech', 'Jobs', 'Business'], popular: '#Tech #Jobs', trending: true },
  { code: 'PS', id: 'palestine', name: 'Palestine', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '2.1k', employers: '55', courses: '20', services: '45', tags: ['Services', 'Trade'], popular: '#Jobs', trending: false },
  { code: 'SY', id: 'syria', name: 'Syria', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '1.8k', employers: '45', courses: '15', services: '35', tags: ['Trade', 'Services'], popular: '#Jobs', trending: false },
  { code: 'TR', id: 'turkiye', name: 'Türkiye', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '22.5k', employers: '540', courses: '160', services: '310', tags: ['Manufacturing', 'Trade', 'Tourism', 'Jobs'], popular: '#Jobs #Trade', trending: true },
  { code: 'AM', id: 'armenia', name: 'Armenia', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '3.2k', employers: '85', courses: '30', services: '65', tags: ['Tech', 'Services'], popular: '#Jobs', trending: false },
  { code: 'AZ', id: 'azerbaijan', name: 'Azerbaijan', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '4.8k', employers: '125', courses: '40', services: '90', tags: ['Energy', 'Trade', 'Jobs'], popular: '#Jobs', trending: false },
  { code: 'GE', id: 'georgia', name: 'Georgia', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '3.6k', employers: '95', courses: '35', services: '75', tags: ['Business', 'Tourism', 'Relocation'], popular: '#Jobs', trending: false },
  { code: 'CY', id: 'cyprus', name: 'Cyprus', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: '4.1k', employers: '110', courses: '45', services: '85', tags: ['Finance', 'Business', 'Relocation'], popular: '#Business #Relocation', trending: false },

  // 2. EUROPE
  { code: 'GB', id: 'uk', name: 'United Kingdom', region: 'Europe', subRegion: 'Western Europe', jobs: '35.6k', employers: '880', courses: '420', services: '510', tags: ['Jobs', 'Education', 'Visa', 'Finance', 'Healthcare'], popular: '#NHSJobs #UKStudy', trending: true },
  { code: 'IE', id: 'ireland', name: 'Ireland', region: 'Europe', subRegion: 'Western Europe', jobs: '15.2k', employers: '380', courses: '110', services: '220', tags: ['Tech', 'Jobs', 'Visa', 'Education'], popular: '#TechJobs #Study', trending: true },
  { code: 'FR', id: 'france', name: 'France', region: 'Europe', subRegion: 'Western Europe', jobs: '28.4k', employers: '690', courses: '280', services: '410', tags: ['Jobs', 'Education', 'Business', 'Tourism'], popular: '#Jobs #Study', trending: true },
  { code: 'DE', id: 'germany', name: 'Germany', region: 'Europe', subRegion: 'Western Europe', jobs: '42.4k', employers: '920', courses: '385', services: '540', tags: ['Jobs', 'Manpower', 'Visa', 'Education', 'Relocation'], popular: '#Jobs #StudyAbroad', trending: true },
  { code: 'BE', id: 'belgium', name: 'Belgium', region: 'Europe', subRegion: 'Western Europe', jobs: '18.4k', employers: '450', courses: '120', services: '210', tags: ['Business', 'Jobs', 'Logistics'], popular: '#Jobs #EU', trending: false },
  { code: 'NL', id: 'netherlands', name: 'Netherlands', region: 'Europe', subRegion: 'Western Europe', jobs: '21.8k', employers: '540', courses: '190', services: '310', tags: ['Tech', 'Jobs', 'Visa', 'Business'], popular: '#Tech #Relocation', trending: true },
  { code: 'LU', id: 'luxembourg', name: 'Luxembourg', region: 'Europe', subRegion: 'Western Europe', jobs: '6.5k', employers: '150', courses: '25', services: '90', tags: ['Finance', 'Jobs', 'Business'], popular: '#Finance', trending: false },
  { code: 'CH', id: 'switzerland', name: 'Switzerland', region: 'Europe', subRegion: 'Western Europe', jobs: '25.4k', employers: '590', courses: '160', services: '320', tags: ['Finance', 'Tech', 'Jobs', 'Visa'], popular: '#Jobs #Finance', trending: true },
  { code: 'AT', id: 'austria', name: 'Austria', region: 'Europe', subRegion: 'Western Europe', jobs: '14.2k', employers: '350', courses: '110', services: '190', tags: ['Jobs', 'Education', 'Business'], popular: '#Jobs', trending: false },
  
  // Northern Europe
  { code: 'DK', id: 'denmark', name: 'Denmark', region: 'Europe', subRegion: 'Northern Europe', jobs: '12.5k', employers: '310', courses: '140', services: '180', tags: ['Tech', 'Jobs', 'Design'], popular: '#Jobs', trending: false },
  { code: 'SE', id: 'sweden', name: 'Sweden', region: 'Europe', subRegion: 'Northern Europe', jobs: '19.8k', employers: '480', courses: '180', services: '270', tags: ['Tech', 'Jobs', 'Visa', 'Innovation'], popular: '#Jobs #Tech', trending: true },
  { code: 'NO', id: 'norway', name: 'Norway', region: 'Europe', subRegion: 'Northern Europe', jobs: '14.4k', employers: '340', courses: '120', services: '210', tags: ['Energy', 'Jobs', 'Visa'], popular: '#Jobs', trending: false },
  { code: 'FI', id: 'finland', name: 'Finland', region: 'Europe', subRegion: 'Northern Europe', jobs: '11.2k', employers: '290', courses: '130', services: '160', tags: ['Tech', 'Education', 'Jobs'], popular: '#Study #Tech', trending: false },

  // Southern Europe
  { code: 'IT', id: 'italy', name: 'Italy', region: 'Europe', subRegion: 'Southern Europe', jobs: '22.5k', employers: '580', courses: '240', services: '340', tags: ['Manufacturing', 'Jobs', 'Visa', 'Tourism'], popular: '#Jobs #Study', trending: true },
  { code: 'ES', id: 'spain', name: 'Spain', region: 'Europe', subRegion: 'Southern Europe', jobs: '24.8k', employers: '620', courses: '260', services: '370', tags: ['Tourism', 'Jobs', 'Visa', 'Education'], popular: '#Jobs #Study', trending: true },
  { code: 'PT', id: 'portugal', name: 'Portugal', region: 'Europe', subRegion: 'Southern Europe', jobs: '12.4k', employers: '320', courses: '110', services: '190', tags: ['Tech', 'Digital Nomad', 'Relocation', 'Jobs'], popular: '#Relocation #Jobs', trending: true },
  { code: 'GR', id: 'greece', name: 'Greece', region: 'Europe', subRegion: 'Southern Europe', jobs: '9.5k', employers: '250', courses: '90', services: '150', tags: ['Tourism', 'Jobs', 'Maritime'], popular: '#Jobs', trending: false },

  // Eastern Europe
  { code: 'PL', id: 'poland', name: 'Poland', region: 'Europe', subRegion: 'Eastern Europe', jobs: '25.4k', employers: '640', courses: '210', services: '380', tags: ['Tech', 'Manpower', 'Visa', 'Business'], popular: '#Jobs #Tech', trending: true },
  { code: 'RO', id: 'romania', name: 'Romania', region: 'Europe', subRegion: 'Eastern Europe', jobs: '16.8k', employers: '420', courses: '150', services: '260', tags: ['Tech', 'Jobs', 'Business'], popular: '#Jobs #Tech', trending: false },
  { code: 'CZ', id: 'czechia', name: 'Czechia', region: 'Europe', subRegion: 'Eastern Europe', jobs: '14.5k', employers: '360', courses: '120', services: '210', tags: ['Manufacturing', 'Jobs', 'Tech'], popular: '#Jobs', trending: false },
  { code: 'HU', id: 'hungary', name: 'Hungary', region: 'Europe', subRegion: 'Eastern Europe', jobs: '12.2k', employers: '310', courses: '110', services: '180', tags: ['Business', 'Jobs', 'Education'], popular: '#Jobs', trending: false },
  { code: 'UA', id: 'ukraine', name: 'Ukraine', region: 'Europe', subRegion: 'Eastern Europe', jobs: '8.4k', employers: '210', courses: '90', services: '150', tags: ['Tech', 'Agriculture', 'Services'], popular: '#Tech', trending: false },
  { code: 'RU', id: 'russia', name: 'Russia', region: 'Europe', subRegion: 'Eastern Europe', jobs: '35.4k', employers: '750', courses: '280', services: '420', tags: ['Energy', 'Manpower', 'Construction'], popular: '#Jobs', trending: true },
  
  // 3. AFRICA
  { code: 'ZA', id: 'southafrica', name: 'South Africa', region: 'Africa', subRegion: 'Southern Africa', jobs: '28.5k', employers: '710', courses: '240', services: '420', tags: ['Finance', 'Jobs', 'Education', 'Business'], popular: '#Jobs #Business', trending: true },
  { code: 'NG', id: 'nigeria', name: 'Nigeria', region: 'Africa', subRegion: 'West Africa', jobs: '22.5k', employers: '550', courses: '180', services: '320', tags: ['Tech', 'Trade', 'Business', 'Jobs'], popular: '#Tech #Jobs', trending: true },
  { code: 'EG', id: 'egypt', name: 'Egypt', region: 'Africa', subRegion: 'North Africa', jobs: '14.2k', employers: '350', courses: '120', services: '210', tags: ['Manpower', 'Trade', 'Services'], popular: '#Jobs #Trade', trending: false },
  { code: 'KE', id: 'kenya', name: 'Kenya', region: 'Africa', subRegion: 'East Africa', jobs: '16.5k', employers: '410', courses: '140', services: '250', tags: ['Tech', 'Jobs', 'Trade', 'Services'], popular: '#Tech #Jobs', trending: true },
  { code: 'MA', id: 'morocco', name: 'Morocco', region: 'Africa', subRegion: 'North Africa', jobs: '9.8k', employers: '240', courses: '85', services: '150', tags: ['Manpower', 'Trade', 'Tourism'], popular: '#Jobs', trending: false },
  { code: 'DZ', id: 'algeria', name: 'Algeria', region: 'Africa', subRegion: 'North Africa', jobs: '8.5k', employers: '210', courses: '60', services: '130', tags: ['Energy', 'Trade'], popular: '#Jobs', trending: false },
  { code: 'GH', id: 'ghana', name: 'Ghana', region: 'Africa', subRegion: 'West Africa', jobs: '9.2k', employers: '230', courses: '95', services: '140', tags: ['Trade', 'Business', 'Services'], popular: '#Business', trending: false },

  // 4. NORTH AMERICA
  { code: 'US', id: 'usa', name: 'USA', region: 'North America', subRegion: 'North America', jobs: '85.4k', employers: '2.5k', courses: '850', services: '1.2k', tags: ['Tech', 'Jobs', 'Visa', 'Relocation', 'Business'], popular: '#TechJobs #StudyInUSA', trending: true },
  { code: 'CA', id: 'canada', name: 'Canada', region: 'North America', subRegion: 'North America', jobs: '38.2k', employers: '910', courses: '310', services: '480', tags: ['Jobs', 'Visa', 'Immigration', 'Relocation', 'Education'], popular: '#ExpressEntry #StudyInCanada', trending: true },
  { code: 'MX', id: 'mexico', name: 'Mexico', region: 'North America', subRegion: 'North America', jobs: '22.8k', employers: '570', courses: '190', services: '320', tags: ['Manufacturing', 'Trade', 'Jobs', 'Services'], popular: '#Jobs #Trade', trending: false },
  { code: 'CR', id: 'costarica', name: 'Costa Rica', region: 'North America', subRegion: 'Central America', jobs: '6.8k', employers: '170', courses: '60', services: '115', tags: ['Tech', 'Tourism', 'Business'], popular: '#Jobs #Business', trending: false },
  
  // 5. SOUTH AMERICA
  { code: 'BR', id: 'brazil', name: 'Brazil', region: 'South America', subRegion: 'South America', jobs: '35.4k', employers: '880', courses: '290', services: '460', tags: ['Tech', 'Agriculture', 'Business', 'Jobs'], popular: '#Jobs #Tech', trending: true },
  { code: 'AR', id: 'argentina', name: 'Argentina', region: 'South America', subRegion: 'South America', jobs: '18.2k', employers: '450', courses: '150', services: '280', tags: ['Tech', 'Agriculture', 'Education'], popular: '#Jobs #Study', trending: false },
  { code: 'CO', id: 'colombia', name: 'Colombia', region: 'South America', subRegion: 'South America', jobs: '16.5k', employers: '410', courses: '140', services: '240', tags: ['Tech', 'BPO', 'Business', 'Jobs'], popular: '#Jobs #BPO', trending: true },
  { code: 'CL', id: 'chile', name: 'Chile', region: 'South America', subRegion: 'South America', jobs: '12.8k', employers: '320', courses: '110', services: '190', tags: ['Mining', 'Tech', 'Business'], popular: '#Jobs #Business', trending: false },
  { code: 'PE', id: 'peru', name: 'Peru', region: 'South America', subRegion: 'South America', jobs: '11.5k', employers: '290', courses: '95', services: '160', tags: ['Mining', 'Trade', 'Jobs'], popular: '#Jobs', trending: false },

  // 6. OCEANIA
  { code: 'AU', id: 'australia', name: 'Australia', region: 'Oceania', subRegion: 'Australia & New Zealand', jobs: '28.5k', employers: '710', courses: '240', services: '410', tags: ['Jobs', 'Visa', 'Relocation', 'Trades', 'Education'], popular: '#SkilledVisa #AussieJobs', trending: true },
  { code: 'NZ', id: 'newzealand', name: 'New Zealand', region: 'Oceania', subRegion: 'Australia & New Zealand', jobs: '12.4k', employers: '310', courses: '110', services: '190', tags: ['Jobs', 'Visa', 'Immigration', 'Relocation', 'Education'], popular: '#Jobs #Study', trending: true },
  { code: 'FJ', id: 'fiji', name: 'Fiji', region: 'Oceania', subRegion: 'Pacific Islands', jobs: '2.8k', employers: '70', courses: '25', services: '50', tags: ['Tourism', 'Trade', 'Services'], popular: '#Jobs', trending: false },
];

const menuCategories = [
  { id: 'countries_explorer', label: '🌍 Countries' },
  { id: 'manpower_career', label: '🧑‍💼 Manpower' },
  { id: 'goods', label: '📦 Goods' },
  { id: 'services', label: '🛠 Services' },
  { id: 'business', label: '💼 Business' },
];

const manpowerData = [
  { title: "Find Jobs", icon: "💼", tags: ["All Jobs", "Gulf Jobs", "Remote"] },
  { title: "Hire Manpower", icon: "🧑‍🔧", tags: ["Bulk Hiring", "Skilled"] },
  { title: "Recruiters", icon: "🤝", tags: ["Agencies", "Post a Job"] },
  { title: "Education", icon: "🎓", tags: ["Courses", "Study Abroad"] },
];

const goodsData = [
  { title: "Electronics", icon: "💻", tags: ["Mobiles", "Laptops"] },
  { title: "Fashion", icon: "👕", tags: ["Men", "Women", "Kids"] },
  { title: "Industrial", icon: "🏭", tags: ["Machinery", "Tools"] },
  { title: "Wholesale (B2B)", icon: "📦", tags: ["Bulk Orders", "Logistics"] },
];

const servicesData = [
  { title: "Professional", icon: "👔", tags: ["Legal", "Accounting", "IT"] },
  { title: "Business Setup", icon: "🏢", tags: ["Registration", "Consulting"] },
  { title: "Global Mobility", icon: "✈️", tags: ["Visas", "Relocation"] },
  { title: "Healthcare", icon: "🏥", tags: ["Consultations", "Nursing"] },
];

const businessData = [
  { title: "For Employers", icon: "🏢", tags: ["Hire Staff", "Post Jobs"] },
  { title: "For Suppliers", icon: "🚚", tags: ["Sell Products", "RFQs"] },
  { title: "B2B Marketplace", icon: "🛒", tags: ["Buy", "Sell", "Procurement"] },
];

const manpowerBanners = [
  { id: 1, title: 'Walk-in Interviews', label: 'URGENT HIRING', tags: ['Spot Offer', 'Multiple Locations'], cta: 'View Schedule', img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80', icon: '🏃‍♂️' },
  { id: 2, title: 'Client Interviews', label: 'FACE TO FACE', tags: ['Dubai', 'Saudi Arabia', 'Gulf'], cta: 'Apply Now', img: 'https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=800&q=80', icon: '🏢' },
  { id: 3, title: 'Jobs in Europe', label: 'PREMIUM', tags: ['Germany', 'Poland', 'Schengen'], cta: 'Explore Jobs', img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80', icon: '🇪🇺' },
  { id: 4, title: 'PR in Canada', label: 'IMMIGRATION', tags: ['Express Entry', 'PNP'], cta: 'Check Eligibility', img: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80', icon: '🍁' },
  { id: 5, title: 'Direct Selection', label: 'FAST TRACK', tags: ['Gulf Jobs', 'CV Selection'], cta: 'Upload CV', img: 'https://images.unsplash.com/photo-1504307651254-35680f356f12?w=800&q=80', icon: '⚡' },
  { id: 6, title: 'Zoom Interviews', label: 'VIRTUAL', tags: ['Remote Process', 'Gulf'], cta: 'Book Slot', img: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60d60?w=800&q=80', icon: '💻' },
  { id: 7, title: 'Russia Jobs', label: 'NEW', tags: ['Construction', 'Oil & Gas'], cta: 'Apply Now', img: 'https://images.unsplash.com/photo-1513622470522-26c318a0aeea?w=800&q=80', icon: '🇷🇺' },
  { id: 8, title: 'Turkey Jobs', label: 'HOT JOBS', tags: ['Hospitality', 'Tourism'], cta: 'Apply Now', img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80', icon: '🇹🇷' },
  { id: 9, title: 'Maldives Jobs', label: 'URGENT', tags: ['Hotels', 'Resorts'], cta: 'Apply Now', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80', icon: '🇲🇻' },
  { id: 10, title: 'Malaysia Jobs', label: 'POPULAR', tags: ['Factory', 'Manufacturing'], cta: 'Apply Now', img: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80', icon: '🇲🇾' },
];

const countryMarketplaceServices = [
  { title: "WORK & MANPOWER", icon: "💼", dotColor: "bg-blue-500", items: ["Jobs", "Employers", "Manpower", "Recruitment", "Placement", "Staffing", "Employer Requirements", "Candidate Search", "Workforce Outsourcing"] },
  { title: "EDUCATION", icon: "🎓", dotColor: "bg-emerald-500", items: ["Study Abroad", "Universities", "Colleges", "Admissions", "Courses", "Vocational Training", "Language Training", "Professional Training", "Scholarships"] },
  { title: "VISA & MOBILITY", icon: "🛂", dotColor: "bg-indigo-500", items: ["Visit / Tourist", "Business", "Student / Study", "Work", "Skilled Worker", "Family / Dependent", "Transit", "Residence", "Long-Term Residence", "Other Immigration Routes", "Visa Information", "Work Permit Info", "Immigration Info", "Documentation", "Translation", "Attestation", "PCC / Passport Services"] },
  { title: "RESIDENCY", icon: "🏡", dotColor: "bg-teal-500", items: ["Temporary Residence", "Long-Term Residence", "Permanent Residence"] },
  { title: "CITIZENSHIP", icon: "🪪", dotColor: "bg-cyan-500", items: ["Citizenship Information", "Naturalization", "Family-Based Routes", "Other Legal Routes"] },
  { title: "RELOCATION", icon: "🏠", dotColor: "bg-amber-500", items: ["Accommodation", "Transportation", "Local Orientation", "Settlement Assistance", "Local Services", "Moving Services"] },
  { title: "BUSINESS", icon: "🏢", dotColor: "bg-purple-500", items: ["Business Setup", "Company Services", "B2B Marketplace", "Suppliers", "Procurement", "Trade", "Import / Export", "Business Consulting"] },
  { title: "GOODS", icon: "📦", dotColor: "bg-orange-500", items: ["Consumer Products", "Industrial Products", "Machinery", "Workforce Equipment", "PPE", "Wholesale", "Suppliers", "Manufacturers", "B2B Purchasing"] },
  { title: "SERVICES", icon: "🛠", dotColor: "bg-rose-500", items: ["Professional Services", "Legal", "Accounting", "HR", "IT", "Marketing", "Design", "Consulting", "Local Services", "Digital Services"] },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('menu');
  const [activeMenuTab, setActiveMenuTab] = useState('countries_explorer');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiPlaceholder, setAiPlaceholder] = useState('Ask AI to search manpower, services...');
  const [isListening, setIsListening] = useState(false);
  const [menuScrollIndex, setMenuScrollIndex] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [continentFilter, setContinentFilter] = useState('All Countries');

  const bannerScrollRef = useRef(null);
  const continents = ['All Countries', 'Asia', 'Europe', 'Africa', 'Americas', 'Oceania', 'Middle East'];

  useEffect(() => {
    const placeholders = [
      "Ask AI to find services...",
      "Search for Jobs in Germany...",
      "Find wholesale suppliers...",
      "Get visa consultation...",
      "Search country or opportunity..."
    ];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % placeholders.length;
      setAiPlaceholder(placeholders[i]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let scrollInterval;
    if (activeTab === 'menu' && activeMenuTab === 'manpower_career') {
      scrollInterval = setInterval(() => {
        if (bannerScrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = bannerScrollRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            bannerScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            bannerScrollRef.current.scrollBy({ left: clientWidth, behavior: 'smooth' });
          }
        }
      }, 3500);
    }
    return () => clearInterval(scrollInterval);
  }, [activeTab, activeMenuTab]);

  const handleMicClick = () => {
    setIsListening(true);
    setTimeout(() => {
      setSearchQuery("Jobs in UAE");
      setIsListening(false);
    }, 2000);
  };

  const handleMenuScroll = (direction) => {
    if (direction === 'left' && menuScrollIndex > 0) {
      setMenuScrollIndex(menuScrollIndex - 1);
    } else if (direction === 'right' && menuScrollIndex < menuCategories.length - 3) {
      setMenuScrollIndex(menuScrollIndex + 1);
    }
  };

  const visibleMenuTabs = menuCategories.slice(menuScrollIndex, menuScrollIndex + 3);

  const getFilteredCountries = () => {
    let filtered = countryData;
    if (continentFilter !== 'All Countries') {
      filtered = filtered.filter(c => {
        if (continentFilter === 'Americas') return c.region === 'North America' || c.region === 'South America';
        if (continentFilter === 'Middle East') return c.subRegion === 'West Asia / Middle East';
        return c.region === continentFilter;
      });
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        c.name.toLowerCase().includes(q) || 
        c.region.toLowerCase().includes(q) ||
        (c.subRegion && c.subRegion.toLowerCase().includes(q))
      );
    }
    return filtered;
  };

  const renderCountryDetails = () => (
    <div className="flex-1 overflow-y-auto pb-24 bg-gray-50 animate-in slide-in-from-right-4">
      <div className="bg-white p-4 shadow-sm border-b sticky top-0 z-20 flex items-center gap-3">
        <button onClick={() => setSelectedCountry(null)} className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-inner border border-gray-100 relative shrink-0">
            <img src={`https://flagcdn.com/w160/${selectedCountry.code.toLowerCase()}.png`} alt={selectedCountry.name} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 shadow-[inset_0_4px_8px_rgba(255,255,255,0.4),inset_0_-4px_8px_rgba(0,0,0,0.2)] rounded-full z-10 pointer-events-none"></div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 leading-tight uppercase">{selectedCountry.name}</h2>
            <span className="text-xs text-blue-600 font-semibold">{selectedCountry.region}</span>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {countryMarketplaceServices.map((domain, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 border-b-[4px] transition-transform active:scale-[0.98]">
            <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2 uppercase">
              <span className="text-xl">{domain.icon}</span> {domain.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {domain.items.map((item, j) => (
                <div key={j} className="bg-gray-50 p-2.5 rounded-xl text-xs font-semibold text-gray-600 flex items-start gap-2 hover:bg-gray-100 cursor-pointer border border-transparent hover:border-gray-200 transition-all group">
                  <span className={`w-1.5 h-1.5 mt-1 rounded-full shrink-0 ${domain.dotColor} group-hover:scale-125 transition-transform`}></span>
                  <span className="leading-tight">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCountriesExplorer = () => {
    if (selectedCountry) return renderCountryDetails();

    return (
      <div className="flex-1 overflow-y-auto pb-24 bg-gray-50">
        
        {/* Sticky Filters Tab */}
        <div className="sticky top-0 z-20 bg-white/85 backdrop-blur-md border-b border-gray-100 shadow-sm py-2 px-3 overflow-x-auto whitespace-nowrap scrollbar-hide flex gap-2">
          {continents.map(cont => (
            <button 
              key={cont}
              onClick={() => setContinentFilter(cont)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border ${
                continentFilter === cont 
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-transparent shadow-md' 
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cont}
            </button>
          ))}
        </div>

        {/* Global Programs Banner */}
        <div className="px-4 pt-4 pb-2">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {globalPrograms.map(prog => (
              <div key={prog.id} className={`shrink-0 w-[200px] p-4 rounded-2xl bg-gradient-to-br ${prog.color} text-white shadow-lg relative overflow-hidden group`}>
                <div className="absolute right-[-10px] top-[-10px] text-5xl opacity-20 transform group-hover:scale-110 transition-transform">{prog.icon}</div>
                <h3 className="font-bold text-sm mb-1">{prog.title}</h3>
                <p className="text-[10px] font-semibold opacity-90 mb-3">{prog.count}</p>
                <button className="cta-btn-hover text-[10px] font-bold py-1.5 px-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white w-full text-left">
                  Explore Global →
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Country Marketplace Grid */}
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {getFilteredCountries().map(country => (
             <div key={country.id} className="bg-white rounded-2xl border border-gray-200 border-b-[4px] shadow-sm flex flex-col p-4 transition-transform active:scale-[0.98]">
               
               <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                   {/* 3D Light Orb Flag (No Animation) */}
                   <div className="w-12 h-12 rounded-full overflow-hidden shadow-inner border border-gray-100 relative shrink-0">
                     <img src={`https://flagcdn.com/w160/${country.code.toLowerCase()}.png`} alt={country.name} className="absolute inset-0 w-full h-full object-cover" />
                     <div className="absolute inset-0 shadow-[inset_0_4px_8px_rgba(255,255,255,0.4),inset_0_-4px_8px_rgba(0,0,0,0.2)] rounded-full z-10 pointer-events-none"></div>
                   </div>
                   
                   <div>
                     <h3 className="font-extrabold text-gray-900 text-sm uppercase leading-tight">{country.name}</h3>
                     <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">{country.region}</span>
                   </div>
                 </div>
                 {country.trending && <span className="px-2 py-0.5 bg-gray-900 text-white text-[8px] font-bold rounded shadow-sm uppercase tracking-wider">Trending</span>}
               </div>
               
               {/* Expanded Service Tags */}
               <div className="flex flex-wrap gap-1.5 mb-4">
                 {country.tags.map((tag, i) => (
                   <span key={i} className="px-2 py-1 bg-gray-50 border border-gray-100 rounded text-[9px] font-semibold text-gray-600 flex items-center gap-1">
                     <span className="w-1 h-1 rounded-full bg-indigo-400"></span> {tag}
                   </span>
                 ))}
               </div>
               
               <div className="text-[10px] font-semibold text-gray-400 mb-4">{country.popular}</div>
               
               {/* No-background vibrant CTA */}
               <button onClick={() => setSelectedCountry(country)} className="mt-auto cta-btn-hover w-full text-xs font-bold text-indigo-600 py-2.5 rounded-xl border border-indigo-100 bg-transparent transition-all shadow-sm">
                 EXPLORE NOW →
               </button>
             </div>
          ))}
        </div>
      </div>
    );
  };

  const renderManpowerBanners = () => (
    <div className="bg-white pt-4 pb-2 border-b border-gray-100 shrink-0">
      <div ref={bannerScrollRef} className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-3 px-4 pb-2">
        {manpowerBanners.map(banner => (
          <div key={banner.id} className="flex-shrink-0 w-[85vw] sm:w-[320px] h-[180px] relative rounded-2xl overflow-hidden shadow-sm snap-center group cursor-pointer">
            <img src={banner.img} alt={banner.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/50 to-transparent"></div>
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="px-2.5 py-1 bg-red-600/90 backdrop-blur-md text-white text-[9px] font-bold uppercase tracking-wider rounded border border-white/20 shadow-lg">{banner.label}</span>
                <span className="text-3xl drop-shadow-xl">{banner.icon}</span>
              </div>
              <div>
                <h3 className="text-white font-extrabold text-lg sm:text-xl leading-tight mb-2 drop-shadow-md">{banner.title}</h3>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {banner.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white/20 backdrop-blur-md border border-white/20 text-white text-[9px] font-semibold rounded-full drop-shadow-sm">{tag}</span>
                  ))}
                </div>
                <button className="cta-btn-hover w-auto px-4 py-1.5 text-[10px] font-bold text-gray-900 bg-white/90 backdrop-blur rounded-lg shadow-xl border border-transparent flex items-center gap-1">
                  {banner.cta} <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMegaMenuGrid = (data, headerContent = null) => (
    <div className="flex-1 overflow-y-auto pb-24 bg-gray-50 flex flex-col">
      {headerContent}
      <div className="p-4 grid grid-cols-2 gap-3 sm:gap-4 content-start">
        {data.map((item, idx) => (
          <div key={idx} className="bg-white p-3 rounded-2xl border border-gray-200 border-b-[4px] shadow-sm flex flex-col transition-transform active:scale-[0.98]">
            <div className="text-2xl sm:text-3xl mb-2">{item.icon}</div>
            <h3 className="font-bold text-gray-800 text-xs sm:text-sm mb-2 uppercase">{item.title}</h3>
            
            <div className="flex flex-wrap gap-1 mb-3">
              {item.tags.map((tag, i) => (
                <span key={i} className="px-1.5 py-0.5 bg-gray-50 border border-gray-100 rounded text-[9px] sm:text-[10px] font-semibold text-gray-600">
                  {tag}
                </span>
              ))}
            </div>
            
            <button className="mt-auto w-full text-[10px] sm:text-xs font-bold text-indigo-600 py-1.5 border border-indigo-100 rounded-lg cta-btn-hover transition-all bg-transparent">
              Explore →
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div dangerouslySetInnerHTML={{__html: `
        <style>
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          
          /* Modern Global CTA Hover */
          .cta-btn-hover {
             position: relative;
             overflow: hidden;
             z-index: 1;
          }
          .cta-btn-hover::before {
             content: '';
             position: absolute;
             top: 0; left: -100%; width: 100%; height: 100%;
             background: linear-gradient(90deg, rgba(59,130,246,0.1), rgba(99,102,241,0.2), rgba(59,130,246,0.1));
             transition: all 0.4s ease;
             z-index: -1;
          }
          .cta-btn-hover:hover::before, .cta-btn-hover:active::before { left: 0; }
          .cta-btn-hover:hover, .cta-btn-hover:active { border-color: rgba(99,102,241,0.5); }

          /* 3D Flip Effects for Footer Avatar */
          .perspective-1000 { perspective: 1000px; }
          .transform-style-preserve-3d { transform-style: preserve-3d; }
          .backface-hidden { backface-visibility: hidden; }
          .rotate-y-180 { transform: rotateY(180deg); }
          
          /* Auto-flip animation using keyframes */
          @keyframes autoFlip {
              0%, 40% { transform: rotateY(0deg); }
              50%, 100% { transform: rotateY(180deg); }
          }
          .auto-flip-avatar {
              animation: autoFlip 6s infinite ease-in-out;
          }
        </style>
      `}} />

      <div className="flex flex-col h-screen max-w-md mx-auto bg-gray-50 relative overflow-hidden shadow-2xl">
        
        {activeTab !== 'menu' && (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-in fade-in pb-24">
             <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4 shadow-inner">
               {activeTab === 'home' && <Home className="w-10 h-10 text-blue-600" />}
             </div>
             <h2 className="text-2xl font-bold text-gray-900 capitalize mb-2">{activeTab} View</h2>
             <p className="text-gray-500 text-sm max-w-xs">Tap the Menu tab to explore the global marketplace.</p>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            {/* AI Search Bar */}
            <div className="p-4 bg-white z-10 shrink-0">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <div className="relative bg-white border border-gray-200 rounded-2xl flex items-center overflow-hidden shadow-sm">
                  <div className="pl-3 text-blue-500 animate-bounce"><Sparkles className="w-5 h-5" /></div>
                  <input 
                    type="text" 
                    placeholder={aiPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-3.5 px-3 text-sm font-medium text-gray-800 outline-none placeholder-gray-400 bg-transparent"
                  />
                  <button onClick={handleMicClick} className={`pr-4 pl-2 ${isListening ? 'text-red-500' : 'text-gray-400'} hover:text-blue-600 transition-colors`}>
                    <Mic className={`w-5 h-5 ${isListening ? 'animate-pulse' : ''}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Slidable Tab Menu Bar */}
            <div className="bg-white border-b border-gray-100 shadow-sm shrink-0 flex items-center px-2 py-2">
              <button onClick={() => handleMenuScroll('left')} className={`p-1.5 text-gray-400 hover:text-blue-600 ${menuScrollIndex === 0 ? 'opacity-30 cursor-not-allowed' : ''}`}>
                 <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex-1 flex overflow-hidden gap-2 px-1">
                 {visibleMenuTabs.map((tab) => (
                   <button
                     key={tab.id}
                     onClick={() => { setActiveMenuTab(tab.id); setSelectedCountry(null); }}
                     className={`w-1/3 py-2 px-1 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center whitespace-nowrap overflow-hidden text-ellipsis border
                       ${activeMenuTab === tab.id 
                       ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-transparent shadow-md' 
                       : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'}`}
                 >
                   {tab.label}
                 </button>
               ))}
            </div>

            <button onClick={() => handleMenuScroll('right')} className={`p-1.5 text-gray-400 hover:text-blue-600 transition-colors ${menuScrollIndex >= menuCategories.length - 3 ? 'opacity-30 cursor-not-allowed' : ''}`}>
               <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Conditional Menu Content */}
          {activeMenuTab === 'countries_explorer' && renderCountriesExplorer()}
          {activeMenuTab === 'manpower_career' && renderMegaMenuGrid(manpowerData, renderManpowerBanners())}
          {activeMenuTab === 'goods' && renderMegaMenuGrid(goodsData)}
          {activeMenuTab === 'services' && renderMegaMenuGrid(servicesData)}
          {activeMenuTab === 'business' && renderMegaMenuGrid(businessData)}
        </div>
      )}

      {/* Modern App Footer */}
      <div className="bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex justify-around items-center pb-safe pt-2 shrink-0 relative z-50">
        
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400'}`}>
          <Home className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-semibold">Home</span>
        </button>
        
        {/* Restored Original Menu Icon */}
        <button onClick={() => { setActiveTab('menu'); setActiveMenuTab('countries_explorer'); }} className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'menu' ? 'text-blue-600' : 'text-gray-400'}`}>
          <Menu className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-semibold">Menu</span>
        </button>

        {/* 3D Animated Auto-Flipping Avatar */}
        <button className={`flex flex-col items-center p-2 transition-colors relative w-14 h-14 -mt-3 bg-white rounded-full border-4 border-gray-50 shadow-lg text-gray-400 perspective-1000`}>
          <div className="relative w-full h-full transform-style-preserve-3d auto-flip-avatar">
              <div className="absolute inset-0 backface-hidden flex items-center justify-center bg-gray-100 rounded-full">
                  <UserPlus className="w-5 h-5 text-gray-500" />
              </div>
              <div className="absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center bg-gradient-to-br from-green-400 to-emerald-600 rounded-full overflow-hidden">
                  <img src="https://img.freepik.com/premium-psd/3d-cartoon-character-avatar-isolated-3d-rendering_235528-1111.jpg" alt="3D Avatar" className="w-full h-full object-cover scale-110" />
              </div>
          </div>
          <span className="absolute -bottom-5 text-[10px] font-semibold text-gray-500">Account</span>
        </button>

      </div>
    </div>
  </>
  );
}