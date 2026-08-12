"use client";

import React, { useState, useEffect } from 'react';
import { 
  Home, Menu, UserPlus, Search, ChevronRight, ChevronLeft, 
  Users, Briefcase, Package, MapPin, Globe, Building2, 
  GraduationCap, Plane, FileText, ArrowRight, TrendingUp,
  Landmark, ShoppingCart, Star, CheckCircle, Lock, Mail, 
  CreditCard, LogOut, Heart, ShieldCheck
} from 'lucide-react';

const countryData = [
  // 🌏 ASIA
  // South Asia
  { name: 'India', iso: 'in', region: 'Asia', subRegion: 'South Asia', jobs: 24.5, courses: 890, flagUrl: 'https://flagcdn.com/w320/in.png', tags: ['Jobs', 'Education', 'IT', 'Healthcare', 'Manpower'], trending: true },
  { name: 'Pakistan', iso: 'pk', region: 'Asia', subRegion: 'South Asia', jobs: 12.1, courses: 320, flagUrl: 'https://flagcdn.com/w320/pk.png', tags: ['Manpower', 'Construction', 'Agriculture'] },
  { name: 'Bangladesh', iso: 'bd', region: 'Asia', subRegion: 'South Asia', jobs: 8.5, courses: 210, flagUrl: 'https://flagcdn.com/w320/bd.png', tags: ['Garments', 'Manpower', 'Agriculture'] },
  { name: 'Nepal', iso: 'np', region: 'Asia', subRegion: 'South Asia', jobs: 5.2, courses: 150, flagUrl: 'https://flagcdn.com/w320/np.png', tags: ['Hospitality', 'Manpower', 'Tourism'] },
  { name: 'Sri Lanka', iso: 'lk', region: 'Asia', subRegion: 'South Asia', jobs: 4.8, courses: 180, flagUrl: 'https://flagcdn.com/w320/lk.png', tags: ['Tourism', 'Garments', 'IT'] },
  { name: 'Bhutan', iso: 'bt', region: 'Asia', subRegion: 'South Asia', jobs: 1.2, courses: 40, flagUrl: 'https://flagcdn.com/w320/bt.png', tags: ['Tourism', 'Hydropower'] },
  { name: 'Maldives', iso: 'mv', region: 'Asia', subRegion: 'South Asia', jobs: 3.1, courses: 60, flagUrl: 'https://flagcdn.com/w320/mv.png', tags: ['Tourism', 'Hospitality', 'Resorts'], trending: true },
  { name: 'Afghanistan', iso: 'af', region: 'Asia', subRegion: 'South Asia', jobs: 2.1, courses: 30, flagUrl: 'https://flagcdn.com/w320/af.png', tags: ['Agriculture', 'Mining'] },

  // Southeast Asia
  { name: 'Malaysia', iso: 'my', region: 'Asia', subRegion: 'Southeast Asia', jobs: 15.2, courses: 450, flagUrl: 'https://flagcdn.com/w320/my.png', tags: ['Manufacturing', 'IT', 'Education', 'Tourism'], trending: true },
  { name: 'Singapore', iso: 'sg', region: 'Asia', subRegion: 'Southeast Asia', jobs: 18.9, courses: 620, flagUrl: 'https://flagcdn.com/w320/sg.png', tags: ['Finance', 'Tech', 'Business', 'Trade'], trending: true },
  { name: 'Indonesia', iso: 'id', region: 'Asia', subRegion: 'Southeast Asia', jobs: 14.1, courses: 380, flagUrl: 'https://flagcdn.com/w320/id.png', tags: ['Mining', 'Agriculture', 'Tourism'] },
  { name: 'Thailand', iso: 'th', region: 'Asia', subRegion: 'Southeast Asia', jobs: 11.5, courses: 410, flagUrl: 'https://flagcdn.com/w320/th.png', tags: ['Tourism', 'Manufacturing', 'Agriculture'] },
  { name: 'Vietnam', iso: 'vn', region: 'Asia', subRegion: 'Southeast Asia', jobs: 13.2, courses: 290, flagUrl: 'https://flagcdn.com/w320/vn.png', tags: ['Manufacturing', 'IT', 'Garments'] },
  { name: 'Philippines', iso: 'ph', region: 'Asia', subRegion: 'Southeast Asia', jobs: 16.8, courses: 510, flagUrl: 'https://flagcdn.com/w320/ph.png', tags: ['BPO', 'Healthcare', 'Manpower'] },
  { name: 'Myanmar', iso: 'mm', region: 'Asia', subRegion: 'Southeast Asia', jobs: 4.5, courses: 120, flagUrl: 'https://flagcdn.com/w320/mm.png', tags: ['Agriculture', 'Garments'] },
  { name: 'Cambodia', iso: 'kh', region: 'Asia', subRegion: 'Southeast Asia', jobs: 5.1, courses: 140, flagUrl: 'https://flagcdn.com/w320/kh.png', tags: ['Garments', 'Tourism', 'Construction'] },
  { name: 'Laos', iso: 'la', region: 'Asia', subRegion: 'Southeast Asia', jobs: 2.8, courses: 80, flagUrl: 'https://flagcdn.com/w320/la.png', tags: ['Mining', 'Hydropower'] },
  { name: 'Brunei', iso: 'bn', region: 'Asia', subRegion: 'Southeast Asia', jobs: 1.9, courses: 50, flagUrl: 'https://flagcdn.com/w320/bn.png', tags: ['Oil & Gas'] },
  { name: 'Timor-Leste', iso: 'tl', region: 'Asia', subRegion: 'Southeast Asia', jobs: 1.1, courses: 20, flagUrl: 'https://flagcdn.com/w320/tl.png', tags: ['Oil', 'Agriculture'] },

  // East Asia
  { name: 'China', iso: 'cn', region: 'Asia', subRegion: 'East Asia', jobs: 45.5, courses: 1200, flagUrl: 'https://flagcdn.com/w320/cn.png', tags: ['Manufacturing', 'Tech', 'Trade', 'Education'] },
  { name: 'Japan', iso: 'jp', region: 'Asia', subRegion: 'East Asia', jobs: 28.4, courses: 850, flagUrl: 'https://flagcdn.com/w320/jp.png', tags: ['Tech', 'Engineering', 'Education', 'Manpower'] },
  { name: 'South Korea', iso: 'kr', region: 'Asia', subRegion: 'East Asia', jobs: 22.1, courses: 720, flagUrl: 'https://flagcdn.com/w320/kr.png', tags: ['Tech', 'Manufacturing', 'Education'] },
  { name: 'North Korea', iso: 'kp', region: 'Asia', subRegion: 'East Asia', jobs: 0.5, courses: 10, flagUrl: 'https://flagcdn.com/w320/kp.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Mongolia', iso: 'mn', region: 'Asia', subRegion: 'East Asia', jobs: 3.2, courses: 90, flagUrl: 'https://flagcdn.com/w320/mn.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Taiwan', iso: 'tw', region: 'Asia', subRegion: 'East Asia', jobs: 19.5, courses: 540, flagUrl: 'https://flagcdn.com/w320/tw.png', tags: ['Tech', 'Semiconductors', 'Manufacturing'] },

  // Central Asia
  { name: 'Kazakhstan', iso: 'kz', region: 'Asia', subRegion: 'Central Asia', jobs: 8.4, courses: 210, flagUrl: 'https://flagcdn.com/w320/kz.png', tags: ['Oil & Gas', 'Mining', 'Agriculture'] },
  { name: 'Uzbekistan', iso: 'uz', region: 'Asia', subRegion: 'Central Asia', jobs: 7.2, courses: 180, flagUrl: 'https://flagcdn.com/w320/uz.png', tags: ['Agriculture', 'Mining', 'Textiles'] },
  { name: 'Turkmenistan', iso: 'tm', region: 'Asia', subRegion: 'Central Asia', jobs: 3.5, courses: 80, flagUrl: 'https://flagcdn.com/w320/tm.png', tags: ['Gas', 'Agriculture'] },
  { name: 'Kyrgyzstan', iso: 'kg', region: 'Asia', subRegion: 'Central Asia', jobs: 2.9, courses: 70, flagUrl: 'https://flagcdn.com/w320/kg.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Tajikistan', iso: 'tj', region: 'Asia', subRegion: 'Central Asia', jobs: 2.5, courses: 60, flagUrl: 'https://flagcdn.com/w320/tj.png', tags: ['Mining', 'Agriculture'] },

  // West Asia / Middle East
  { name: 'UAE', iso: 'ae', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 35.2, courses: 410, flagUrl: 'https://flagcdn.com/w320/ae.png', tags: ['Construction', 'Trade', 'Finance', 'Tourism', 'Jobs'], trending: true },
  { name: 'Saudi Arabia', iso: 'sa', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 42.1, courses: 380, flagUrl: 'https://flagcdn.com/w320/sa.png', tags: ['Oil', 'Construction', 'Healthcare', 'Manpower'], trending: true },
  { name: 'Qatar', iso: 'qa', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 18.5, courses: 150, flagUrl: 'https://flagcdn.com/w320/qa.png', tags: ['Oil & Gas', 'Construction', 'Finance'] },
  { name: 'Kuwait', iso: 'kw', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 12.4, courses: 120, flagUrl: 'https://flagcdn.com/w320/kw.png', tags: ['Oil', 'Finance', 'Construction'] },
  { name: 'Oman', iso: 'om', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 10.8, courses: 110, flagUrl: 'https://flagcdn.com/w320/om.png', tags: ['Oil', 'Tourism', 'Construction'] },
  { name: 'Bahrain', iso: 'bh', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 8.2, courses: 90, flagUrl: 'https://flagcdn.com/w320/bh.png', tags: ['Finance', 'Oil', 'Tourism'] },
  { name: 'Yemen', iso: 'ye', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 1.5, courses: 40, flagUrl: 'https://flagcdn.com/w320/ye.png', tags: ['Agriculture', 'Oil'] },
  { name: 'Iraq', iso: 'iq', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 9.5, courses: 160, flagUrl: 'https://flagcdn.com/w320/iq.png', tags: ['Oil', 'Construction', 'Agriculture'] },
  { name: 'Iran', iso: 'ir', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 14.2, courses: 350, flagUrl: 'https://flagcdn.com/w320/ir.png', tags: ['Oil', 'Manufacturing', 'Agriculture'] },
  { name: 'Jordan', iso: 'jo', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 6.8, courses: 140, flagUrl: 'https://flagcdn.com/w320/jo.png', tags: ['IT', 'Tourism', 'Healthcare'] },
  { name: 'Lebanon', iso: 'lb', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 4.5, courses: 110, flagUrl: 'https://flagcdn.com/w320/lb.png', tags: ['Banking', 'Tourism', 'Education'] },
  { name: 'Israel', iso: 'il', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 16.5, courses: 420, flagUrl: 'https://flagcdn.com/w320/il.png', tags: ['Tech', 'Healthcare', 'Defense'] },
  { name: 'Palestine', iso: 'ps', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 2.1, courses: 60, flagUrl: 'https://flagcdn.com/w320/ps.png', tags: ['Agriculture', 'Construction'] },
  { name: 'Syria', iso: 'sy', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 1.8, courses: 50, flagUrl: 'https://flagcdn.com/w320/sy.png', tags: ['Agriculture', 'Oil'] },
  { name: 'Türkiye', iso: 'tr', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 22.4, courses: 580, flagUrl: 'https://flagcdn.com/w320/tr.png', tags: ['Tourism', 'Manufacturing', 'Textiles'] },
  { name: 'Armenia', iso: 'am', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 3.4, courses: 80, flagUrl: 'https://flagcdn.com/w320/am.png', tags: ['IT', 'Agriculture', 'Mining'] },
  { name: 'Azerbaijan', iso: 'az', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 5.6, courses: 120, flagUrl: 'https://flagcdn.com/w320/az.png', tags: ['Oil & Gas', 'Agriculture'] },
  { name: 'Georgia', iso: 'ge', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 4.2, courses: 100, flagUrl: 'https://flagcdn.com/w320/ge.png', tags: ['Tourism', 'Agriculture'] },
  { name: 'Cyprus', iso: 'cy', region: 'Asia', subRegion: 'West Asia / Middle East', jobs: 3.8, courses: 90, flagUrl: 'https://flagcdn.com/w320/cy.png', tags: ['Tourism', 'Finance', 'Shipping'] },

  // 🌍 EUROPE
  // Western Europe
  { name: 'United Kingdom', iso: 'gb', region: 'Europe', subRegion: 'Western Europe', jobs: 38.5, courses: 1450, flagUrl: 'https://flagcdn.com/w320/gb.png', tags: ['Finance', 'Tech', 'Education', 'Healthcare'], trending: true },
  { name: 'Ireland', iso: 'ie', region: 'Europe', subRegion: 'Western Europe', jobs: 14.2, courses: 380, flagUrl: 'https://flagcdn.com/w320/ie.png', tags: ['Tech', 'Pharma', 'Finance'] },
  { name: 'France', iso: 'fr', region: 'Europe', subRegion: 'Western Europe', jobs: 32.1, courses: 950, flagUrl: 'https://flagcdn.com/w320/fr.png', tags: ['Tourism', 'Manufacturing', 'Tech', 'Fashion'] },
  { name: 'Germany', iso: 'de', region: 'Europe', subRegion: 'Western Europe', jobs: 45.2, courses: 1120, flagUrl: 'https://flagcdn.com/w320/de.png', tags: ['Engineering', 'Automotive', 'Tech', 'Education'], trending: true },
  { name: 'Belgium', iso: 'be', region: 'Europe', subRegion: 'Western Europe', jobs: 12.8, courses: 310, flagUrl: 'https://flagcdn.com/w320/be.png', tags: ['Trade', 'Logistics', 'Finance'] },
  { name: 'Netherlands', iso: 'nl', region: 'Europe', subRegion: 'Western Europe', jobs: 18.5, courses: 520, flagUrl: 'https://flagcdn.com/w320/nl.png', tags: ['Trade', 'Tech', 'Agriculture', 'Logistics'] },
  { name: 'Luxembourg', iso: 'lu', region: 'Europe', subRegion: 'Western Europe', jobs: 4.2, courses: 80, flagUrl: 'https://flagcdn.com/w320/lu.png', tags: ['Finance', 'Tech'] },
  { name: 'Switzerland', iso: 'ch', region: 'Europe', subRegion: 'Western Europe', jobs: 15.6, courses: 410, flagUrl: 'https://flagcdn.com/w320/ch.png', tags: ['Finance', 'Pharma', 'Tech', 'Manufacturing'] },
  { name: 'Austria', iso: 'at', region: 'Europe', subRegion: 'Western Europe', jobs: 11.2, courses: 290, flagUrl: 'https://flagcdn.com/w320/at.png', tags: ['Tourism', 'Manufacturing', 'Tech'] },
  { name: 'Monaco', iso: 'mc', region: 'Europe', subRegion: 'Western Europe', jobs: 1.5, courses: 20, flagUrl: 'https://flagcdn.com/w320/mc.png', tags: ['Finance', 'Tourism'] },
  { name: 'Liechtenstein', iso: 'li', region: 'Europe', subRegion: 'Western Europe', jobs: 0.8, courses: 10, flagUrl: 'https://flagcdn.com/w320/li.png', tags: ['Finance', 'Manufacturing'] },

  // Northern Europe
  { name: 'Denmark', iso: 'dk', region: 'Europe', subRegion: 'Northern Europe', jobs: 9.5, courses: 280, flagUrl: 'https://flagcdn.com/w320/dk.png', tags: ['Tech', 'Design', 'Energy'] },
  { name: 'Sweden', iso: 'se', region: 'Europe', subRegion: 'Northern Europe', jobs: 14.1, courses: 420, flagUrl: 'https://flagcdn.com/w320/se.png', tags: ['Tech', 'Manufacturing', 'Design'] },
  { name: 'Norway', iso: 'no', region: 'Europe', subRegion: 'Northern Europe', jobs: 10.2, courses: 250, flagUrl: 'https://flagcdn.com/w320/no.png', tags: ['Energy', 'Shipping', 'Tech'] },
  { name: 'Finland', iso: 'fi', region: 'Europe', subRegion: 'Northern Europe', jobs: 8.8, courses: 210, flagUrl: 'https://flagcdn.com/w320/fi.png', tags: ['Tech', 'Education', 'Forestry'] },
  { name: 'Iceland', iso: 'is', region: 'Europe', subRegion: 'Northern Europe', jobs: 2.1, courses: 50, flagUrl: 'https://flagcdn.com/w320/is.png', tags: ['Tourism', 'Energy', 'Fishing'] },
  { name: 'Estonia', iso: 'ee', region: 'Europe', subRegion: 'Northern Europe', jobs: 3.5, courses: 90, flagUrl: 'https://flagcdn.com/w320/ee.png', tags: ['IT', 'Tech', 'Startup'] },
  { name: 'Latvia', iso: 'lv', region: 'Europe', subRegion: 'Northern Europe', jobs: 2.8, courses: 70, flagUrl: 'https://flagcdn.com/w320/lv.png', tags: ['Logistics', 'Woodworking', 'IT'] },
  { name: 'Lithuania', iso: 'lt', region: 'Europe', subRegion: 'Northern Europe', jobs: 3.2, courses: 85, flagUrl: 'https://flagcdn.com/w320/lt.png', tags: ['IT', 'Logistics', 'Manufacturing'] },

  // Southern Europe
  { name: 'Italy', iso: 'it', region: 'Europe', subRegion: 'Southern Europe', jobs: 25.4, courses: 780, flagUrl: 'https://flagcdn.com/w320/it.png', tags: ['Tourism', 'Fashion', 'Manufacturing'] },
  { name: 'Spain', iso: 'es', region: 'Europe', subRegion: 'Southern Europe', jobs: 22.8, courses: 650, flagUrl: 'https://flagcdn.com/w320/es.png', tags: ['Tourism', 'Agriculture', 'Tech'] },
  { name: 'Portugal', iso: 'pt', region: 'Europe', subRegion: 'Southern Europe', jobs: 11.5, courses: 290, flagUrl: 'https://flagcdn.com/w320/pt.png', tags: ['Tourism', 'Tech', 'Agriculture'] },
  { name: 'Greece', iso: 'gr', region: 'Europe', subRegion: 'Southern Europe', jobs: 8.4, courses: 210, flagUrl: 'https://flagcdn.com/w320/gr.png', tags: ['Tourism', 'Shipping', 'Agriculture'] },
  { name: 'Malta', iso: 'mt', region: 'Europe', subRegion: 'Southern Europe', jobs: 2.9, courses: 60, flagUrl: 'https://flagcdn.com/w320/mt.png', tags: ['Gaming', 'Finance', 'Tourism'] },
  { name: 'Croatia', iso: 'hr', region: 'Europe', subRegion: 'Southern Europe', jobs: 4.1, courses: 90, flagUrl: 'https://flagcdn.com/w320/hr.png', tags: ['Tourism', 'IT', 'Manufacturing'] },
  { name: 'Slovenia', iso: 'si', region: 'Europe', subRegion: 'Southern Europe', jobs: 3.2, courses: 75, flagUrl: 'https://flagcdn.com/w320/si.png', tags: ['Manufacturing', 'Tourism'] },
  { name: 'Andorra', iso: 'ad', region: 'Europe', subRegion: 'Southern Europe', jobs: 0.9, courses: 15, flagUrl: 'https://flagcdn.com/w320/ad.png', tags: ['Tourism', 'Finance'] },
  { name: 'San Marino', iso: 'sm', region: 'Europe', subRegion: 'Southern Europe', jobs: 0.5, courses: 10, flagUrl: 'https://flagcdn.com/w320/sm.png', tags: ['Tourism', 'Finance'] },
  { name: 'Vatican City', iso: 'va', region: 'Europe', subRegion: 'Southern Europe', jobs: 0.1, courses: 5, flagUrl: 'https://flagcdn.com/w320/va.png', tags: ['Tourism', 'Administration'] },
  { name: 'Montenegro', iso: 'me', region: 'Europe', subRegion: 'Southern Europe', jobs: 1.8, courses: 40, flagUrl: 'https://flagcdn.com/w320/me.png', tags: ['Tourism', 'Energy'] },
  { name: 'Albania', iso: 'al', region: 'Europe', subRegion: 'Southern Europe', jobs: 2.4, courses: 55, flagUrl: 'https://flagcdn.com/w320/al.png', tags: ['Agriculture', 'Tourism', 'Mining'] },
  { name: 'North Macedonia', iso: 'mk', region: 'Europe', subRegion: 'Southern Europe', jobs: 2.1, courses: 50, flagUrl: 'https://flagcdn.com/w320/mk.png', tags: ['Agriculture', 'Manufacturing'] },
  { name: 'Bosnia & Herzegovina', iso: 'ba', region: 'Europe', subRegion: 'Southern Europe', jobs: 2.5, courses: 60, flagUrl: 'https://flagcdn.com/w320/ba.png', tags: ['Manufacturing', 'Agriculture'] },
  { name: 'Serbia', iso: 'rs', region: 'Europe', subRegion: 'Southern Europe', jobs: 5.2, courses: 130, flagUrl: 'https://flagcdn.com/w320/rs.png', tags: ['IT', 'Agriculture', 'Manufacturing'] },
  { name: 'Kosovo', iso: 'xk', region: 'Europe', subRegion: 'Southern Europe', jobs: 1.5, courses: 35, flagUrl: 'https://flagcdn.com/w320/xk.png', tags: ['Mining', 'Agriculture'] },

  // Eastern Europe
  { name: 'Poland', iso: 'pl', region: 'Europe', subRegion: 'Eastern Europe', jobs: 19.5, courses: 580, flagUrl: 'https://flagcdn.com/w320/pl.png', tags: ['IT', 'Manufacturing', 'Logistics'] },
  { name: 'Romania', iso: 'ro', region: 'Europe', subRegion: 'Eastern Europe', jobs: 14.8, courses: 410, flagUrl: 'https://flagcdn.com/w320/ro.png', tags: ['IT', 'Agriculture', 'Manufacturing'] },
  { name: 'Bulgaria', iso: 'bg', region: 'Europe', subRegion: 'Eastern Europe', jobs: 6.2, courses: 180, flagUrl: 'https://flagcdn.com/w320/bg.png', tags: ['IT', 'Tourism', 'Agriculture'] },
  { name: 'Hungary', iso: 'hu', region: 'Europe', subRegion: 'Eastern Europe', jobs: 8.5, courses: 240, flagUrl: 'https://flagcdn.com/w320/hu.png', tags: ['Manufacturing', 'IT', 'Tourism'] },
  { name: 'Czechia', iso: 'cz', region: 'Europe', subRegion: 'Eastern Europe', jobs: 9.8, courses: 290, flagUrl: 'https://flagcdn.com/w320/cz.png', tags: ['Manufacturing', 'IT', 'Tourism'] },
  { name: 'Slovakia', iso: 'sk', region: 'Europe', subRegion: 'Eastern Europe', jobs: 5.1, courses: 150, flagUrl: 'https://flagcdn.com/w320/sk.png', tags: ['Automotive', 'IT', 'Manufacturing'] },
  { name: 'Ukraine', iso: 'ua', region: 'Europe', subRegion: 'Eastern Europe', jobs: 11.2, courses: 320, flagUrl: 'https://flagcdn.com/w320/ua.png', tags: ['IT', 'Agriculture', 'Manufacturing'] },
  { name: 'Moldova', iso: 'md', region: 'Europe', subRegion: 'Eastern Europe', jobs: 1.8, courses: 45, flagUrl: 'https://flagcdn.com/w320/md.png', tags: ['Agriculture', 'IT'] },
  { name: 'Belarus', iso: 'by', region: 'Europe', subRegion: 'Eastern Europe', jobs: 4.5, courses: 120, flagUrl: 'https://flagcdn.com/w320/by.png', tags: ['IT', 'Manufacturing', 'Agriculture'] },
  { name: 'Russia', iso: 'ru', region: 'Europe', subRegion: 'Eastern Europe', jobs: 28.5, courses: 810, flagUrl: 'https://flagcdn.com/w320/ru.png', tags: ['Energy', 'Mining', 'IT', 'Manufacturing'] },

  // 🌍 AFRICA
  // North Africa
  { name: 'Egypt', iso: 'eg', region: 'Africa', subRegion: 'North Africa', jobs: 18.5, courses: 450, flagUrl: 'https://flagcdn.com/w320/eg.png', tags: ['Tourism', 'Construction', 'Agriculture'] },
  { name: 'Morocco', iso: 'ma', region: 'Africa', subRegion: 'North Africa', jobs: 11.2, courses: 280, flagUrl: 'https://flagcdn.com/w320/ma.png', tags: ['Tourism', 'Agriculture', 'Manufacturing'] },
  { name: 'Algeria', iso: 'dz', region: 'Africa', subRegion: 'North Africa', jobs: 8.5, courses: 210, flagUrl: 'https://flagcdn.com/w320/dz.png', tags: ['Oil & Gas', 'Agriculture'] },
  { name: 'Tunisia', iso: 'tn', region: 'Africa', subRegion: 'North Africa', jobs: 5.4, courses: 140, flagUrl: 'https://flagcdn.com/w320/tn.png', tags: ['Tourism', 'Agriculture', 'Manufacturing'] },
  { name: 'Libya', iso: 'ly', region: 'Africa', subRegion: 'North Africa', jobs: 3.1, courses: 70, flagUrl: 'https://flagcdn.com/w320/ly.png', tags: ['Oil & Gas', 'Construction'] },
  { name: 'Sudan', iso: 'sd', region: 'Africa', subRegion: 'North Africa', jobs: 4.2, courses: 90, flagUrl: 'https://flagcdn.com/w320/sd.png', tags: ['Agriculture', 'Mining'] },

  // West Africa
  { name: 'Nigeria', iso: 'ng', region: 'Africa', subRegion: 'West Africa', jobs: 25.8, courses: 610, flagUrl: 'https://flagcdn.com/w320/ng.png', tags: ['Oil & Gas', 'Tech', 'Agriculture', 'Finance'] },
  { name: 'Ghana', iso: 'gh', region: 'Africa', subRegion: 'West Africa', jobs: 12.5, courses: 320, flagUrl: 'https://flagcdn.com/w320/gh.png', tags: ['Mining', 'Agriculture', 'Tech'] },
  { name: 'Senegal', iso: 'sn', region: 'Africa', subRegion: 'West Africa', jobs: 5.8, courses: 150, flagUrl: 'https://flagcdn.com/w320/sn.png', tags: ['Agriculture', 'Fishing', 'Tourism'] },
  { name: "Côte d'Ivoire", iso: 'ci', region: 'Africa', subRegion: 'West Africa', jobs: 6.2, courses: 160, flagUrl: 'https://flagcdn.com/w320/ci.png', tags: ['Agriculture', 'Mining'] },
  { name: 'Gambia', iso: 'gm', region: 'Africa', subRegion: 'West Africa', jobs: 1.5, courses: 40, flagUrl: 'https://flagcdn.com/w320/gm.png', tags: ['Tourism', 'Agriculture'] },
  { name: 'Guinea', iso: 'gn', region: 'Africa', subRegion: 'West Africa', jobs: 3.2, courses: 80, flagUrl: 'https://flagcdn.com/w320/gn.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Guinea-Bissau', iso: 'gw', region: 'Africa', subRegion: 'West Africa', jobs: 1.1, courses: 25, flagUrl: 'https://flagcdn.com/w320/gw.png', tags: ['Agriculture'] },
  { name: 'Sierra Leone', iso: 'sl', region: 'Africa', subRegion: 'West Africa', jobs: 2.4, courses: 60, flagUrl: 'https://flagcdn.com/w320/sl.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Liberia', iso: 'lr', region: 'Africa', subRegion: 'West Africa', jobs: 1.8, courses: 45, flagUrl: 'https://flagcdn.com/w320/lr.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Mali', iso: 'ml', region: 'Africa', subRegion: 'West Africa', jobs: 3.5, courses: 90, flagUrl: 'https://flagcdn.com/w320/ml.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Burkina Faso', iso: 'bf', region: 'Africa', subRegion: 'West Africa', jobs: 2.9, courses: 75, flagUrl: 'https://flagcdn.com/w320/bf.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Niger', iso: 'ne', region: 'Africa', subRegion: 'West Africa', jobs: 2.1, courses: 55, flagUrl: 'https://flagcdn.com/w320/ne.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Benin', iso: 'bj', region: 'Africa', subRegion: 'West Africa', jobs: 2.5, courses: 65, flagUrl: 'https://flagcdn.com/w320/bj.png', tags: ['Agriculture', 'Trade'] },
  { name: 'Togo', iso: 'tg', region: 'Africa', subRegion: 'West Africa', jobs: 1.9, courses: 50, flagUrl: 'https://flagcdn.com/w320/tg.png', tags: ['Agriculture', 'Mining'] },
  { name: 'Cabo Verde', iso: 'cv', region: 'Africa', subRegion: 'West Africa', jobs: 1.2, courses: 30, flagUrl: 'https://flagcdn.com/w320/cv.png', tags: ['Tourism', 'Fishing'] },
  { name: 'Mauritania', iso: 'mr', region: 'Africa', subRegion: 'West Africa', jobs: 1.5, courses: 40, flagUrl: 'https://flagcdn.com/w320/mr.png', tags: ['Mining', 'Fishing'] },

  // East Africa
  { name: 'Kenya', iso: 'ke', region: 'Africa', subRegion: 'East Africa', jobs: 16.5, courses: 420, flagUrl: 'https://flagcdn.com/w320/ke.png', tags: ['Tech', 'Agriculture', 'Tourism', 'Finance'] },
  { name: 'Uganda', iso: 'ug', region: 'Africa', subRegion: 'East Africa', jobs: 8.2, courses: 210, flagUrl: 'https://flagcdn.com/w320/ug.png', tags: ['Agriculture', 'Tourism'] },
  { name: 'Tanzania', iso: 'tz', region: 'Africa', subRegion: 'East Africa', jobs: 9.5, courses: 240, flagUrl: 'https://flagcdn.com/w320/tz.png', tags: ['Tourism', 'Mining', 'Agriculture'] },
  { name: 'Rwanda', iso: 'rw', region: 'Africa', subRegion: 'East Africa', jobs: 4.8, courses: 130, flagUrl: 'https://flagcdn.com/w320/rw.png', tags: ['Tech', 'Tourism', 'Agriculture'] },
  { name: 'Burundi', iso: 'bi', region: 'Africa', subRegion: 'East Africa', jobs: 1.5, courses: 40, flagUrl: 'https://flagcdn.com/w320/bi.png', tags: ['Agriculture'] },
  { name: 'Ethiopia', iso: 'et', region: 'Africa', subRegion: 'East Africa', jobs: 14.2, courses: 350, flagUrl: 'https://flagcdn.com/w320/et.png', tags: ['Agriculture', 'Manufacturing', 'Aviation'] },
  { name: 'Eritrea', iso: 'er', region: 'Africa', subRegion: 'East Africa', jobs: 1.1, courses: 25, flagUrl: 'https://flagcdn.com/w320/er.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Djibouti', iso: 'dj', region: 'Africa', subRegion: 'East Africa', jobs: 1.8, courses: 45, flagUrl: 'https://flagcdn.com/w320/dj.png', tags: ['Logistics', 'Services'] },
  { name: 'Somalia', iso: 'so', region: 'Africa', subRegion: 'East Africa', jobs: 2.1, courses: 55, flagUrl: 'https://flagcdn.com/w320/so.png', tags: ['Agriculture', 'Livestock'] },
  { name: 'South Sudan', iso: 'ss', region: 'Africa', subRegion: 'East Africa', jobs: 1.5, courses: 35, flagUrl: 'https://flagcdn.com/w320/ss.png', tags: ['Oil', 'Agriculture'] },
  { name: 'Seychelles', iso: 'sc', region: 'Africa', subRegion: 'East Africa', jobs: 1.2, courses: 30, flagUrl: 'https://flagcdn.com/w320/sc.png', tags: ['Tourism', 'Fishing'] },
  { name: 'Mauritius', iso: 'mu', region: 'Africa', subRegion: 'East Africa', jobs: 3.5, courses: 90, flagUrl: 'https://flagcdn.com/w320/mu.png', tags: ['Tourism', 'Finance', 'IT'] },
  { name: 'Madagascar', iso: 'mg', region: 'Africa', subRegion: 'East Africa', jobs: 4.1, courses: 100, flagUrl: 'https://flagcdn.com/w320/mg.png', tags: ['Agriculture', 'Mining', 'Tourism'] },
  { name: 'Comoros', iso: 'km', region: 'Africa', subRegion: 'East Africa', jobs: 0.8, courses: 20, flagUrl: 'https://flagcdn.com/w320/km.png', tags: ['Agriculture', 'Fishing'] },

  // Central Africa
  { name: 'DR Congo', iso: 'cd', region: 'Africa', subRegion: 'Central Africa', jobs: 8.5, courses: 210, flagUrl: 'https://flagcdn.com/w320/cd.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Republic of the Congo', iso: 'cg', region: 'Africa', subRegion: 'Central Africa', jobs: 2.4, courses: 60, flagUrl: 'https://flagcdn.com/w320/cg.png', tags: ['Oil', 'Mining'] },
  { name: 'Cameroon', iso: 'cm', region: 'Africa', subRegion: 'Central Africa', jobs: 5.2, courses: 130, flagUrl: 'https://flagcdn.com/w320/cm.png', tags: ['Agriculture', 'Oil', 'Mining'] },
  { name: 'Central African Republic', iso: 'cf', region: 'Africa', subRegion: 'Central Africa', jobs: 1.2, courses: 30, flagUrl: 'https://flagcdn.com/w320/cf.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Chad', iso: 'td', region: 'Africa', subRegion: 'Central Africa', jobs: 2.1, courses: 50, flagUrl: 'https://flagcdn.com/w320/td.png', tags: ['Oil', 'Agriculture'] },
  { name: 'Gabon', iso: 'ga', region: 'Africa', subRegion: 'Central Africa', jobs: 1.8, courses: 45, flagUrl: 'https://flagcdn.com/w320/ga.png', tags: ['Oil', 'Mining', 'Timber'] },
  { name: 'Equatorial Guinea', iso: 'gq', region: 'Africa', subRegion: 'Central Africa', jobs: 1.1, courses: 25, flagUrl: 'https://flagcdn.com/w320/gq.png', tags: ['Oil', 'Gas'] },
  { name: 'São Tomé & Príncipe', iso: 'st', region: 'Africa', subRegion: 'Central Africa', jobs: 0.5, courses: 10, flagUrl: 'https://flagcdn.com/w320/st.png', tags: ['Agriculture', 'Tourism'] },
  { name: 'Angola', iso: 'ao', region: 'Africa', subRegion: 'Central Africa', jobs: 6.5, courses: 160, flagUrl: 'https://flagcdn.com/w320/ao.png', tags: ['Oil', 'Mining', 'Agriculture'] },

  // Southern Africa
  { name: 'South Africa', iso: 'za', region: 'Africa', subRegion: 'Southern Africa', jobs: 28.5, courses: 720, flagUrl: 'https://flagcdn.com/w320/za.png', tags: ['Finance', 'Mining', 'IT', 'Tourism'] },
  { name: 'Namibia', iso: 'na', region: 'Africa', subRegion: 'Southern Africa', jobs: 2.8, courses: 70, flagUrl: 'https://flagcdn.com/w320/na.png', tags: ['Mining', 'Tourism', 'Agriculture'] },
  { name: 'Botswana', iso: 'bw', region: 'Africa', subRegion: 'Southern Africa', jobs: 3.2, courses: 80, flagUrl: 'https://flagcdn.com/w320/bw.png', tags: ['Mining', 'Tourism', 'Finance'] },
  { name: 'Zambia', iso: 'zm', region: 'Africa', subRegion: 'Southern Africa', jobs: 4.5, courses: 110, flagUrl: 'https://flagcdn.com/w320/zm.png', tags: ['Mining', 'Agriculture', 'Tourism'] },
  { name: 'Zimbabwe', iso: 'zw', region: 'Africa', subRegion: 'Southern Africa', jobs: 3.8, courses: 95, flagUrl: 'https://flagcdn.com/w320/zw.png', tags: ['Mining', 'Agriculture', 'Tourism'] },
  { name: 'Mozambique', iso: 'mz', region: 'Africa', subRegion: 'Southern Africa', jobs: 5.1, courses: 130, flagUrl: 'https://flagcdn.com/w320/mz.png', tags: ['Mining', 'Agriculture', 'Energy'] },
  { name: 'Malawi', iso: 'mw', region: 'Africa', subRegion: 'Southern Africa', jobs: 2.4, courses: 60, flagUrl: 'https://flagcdn.com/w320/mw.png', tags: ['Agriculture', 'Tourism'] },
  { name: 'Lesotho', iso: 'ls', region: 'Africa', subRegion: 'Southern Africa', jobs: 1.2, courses: 30, flagUrl: 'https://flagcdn.com/w320/ls.png', tags: ['Manufacturing', 'Agriculture'] },
  { name: 'Eswatini', iso: 'sz', region: 'Africa', subRegion: 'Southern Africa', jobs: 1.1, courses: 25, flagUrl: 'https://flagcdn.com/w320/sz.png', tags: ['Agriculture', 'Manufacturing'] },

  // 🌎 NORTH AMERICA
  { name: 'USA', iso: 'us', region: 'Americas', subRegion: 'North America', jobs: 85.2, courses: 3200, flagUrl: 'https://flagcdn.com/w320/us.png', tags: ['Tech', 'Finance', 'Healthcare', 'Education'], trending: true },
  { name: 'Canada', iso: 'ca', region: 'Americas', subRegion: 'North America', jobs: 32.5, courses: 1100, flagUrl: 'https://flagcdn.com/w320/ca.png', tags: ['Tech', 'Immigration', 'Healthcare', 'Education'], trending: true },
  { name: 'Mexico', iso: 'mx', region: 'Americas', subRegion: 'North America', jobs: 24.1, courses: 580, flagUrl: 'https://flagcdn.com/w320/mx.png', tags: ['Manufacturing', 'Tourism', 'Tech'] },
  { name: 'Guatemala', iso: 'gt', region: 'Americas', subRegion: 'North America', jobs: 4.5, courses: 110, flagUrl: 'https://flagcdn.com/w320/gt.png', tags: ['Agriculture', 'Manufacturing'] },
  { name: 'Belize', iso: 'bz', region: 'Americas', subRegion: 'North America', jobs: 1.2, courses: 30, flagUrl: 'https://flagcdn.com/w320/bz.png', tags: ['Tourism', 'Agriculture'] },
  { name: 'Honduras', iso: 'hn', region: 'Americas', subRegion: 'North America', jobs: 3.8, courses: 90, flagUrl: 'https://flagcdn.com/w320/hn.png', tags: ['Agriculture', 'Manufacturing'] },
  { name: 'El Salvador', iso: 'sv', region: 'Americas', subRegion: 'North America', jobs: 3.1, courses: 80, flagUrl: 'https://flagcdn.com/w320/sv.png', tags: ['Manufacturing', 'Agriculture', 'Tech'] },
  { name: 'Nicaragua', iso: 'ni', region: 'Americas', subRegion: 'North America', jobs: 2.5, courses: 60, flagUrl: 'https://flagcdn.com/w320/ni.png', tags: ['Agriculture', 'Manufacturing'] },
  { name: 'Costa Rica', iso: 'cr', region: 'Americas', subRegion: 'North America', jobs: 5.2, courses: 130, flagUrl: 'https://flagcdn.com/w320/cr.png', tags: ['Tech', 'Tourism', 'Agriculture'] },
  { name: 'Panama', iso: 'pa', region: 'Americas', subRegion: 'North America', jobs: 4.8, courses: 120, flagUrl: 'https://flagcdn.com/w320/pa.png', tags: ['Finance', 'Logistics', 'Tourism'] },
  { name: 'Cuba', iso: 'cu', region: 'Americas', subRegion: 'North America', jobs: 3.5, courses: 90, flagUrl: 'https://flagcdn.com/w320/cu.png', tags: ['Tourism', 'Agriculture', 'Healthcare'] },
  { name: 'Jamaica', iso: 'jm', region: 'Americas', subRegion: 'North America', jobs: 2.8, courses: 70, flagUrl: 'https://flagcdn.com/w320/jm.png', tags: ['Tourism', 'Agriculture', 'Mining'] },
  { name: 'Haiti', iso: 'ht', region: 'Americas', subRegion: 'North America', jobs: 2.1, courses: 50, flagUrl: 'https://flagcdn.com/w320/ht.png', tags: ['Agriculture', 'Manufacturing'] },
  { name: 'Dominican Republic', iso: 'do', region: 'Americas', subRegion: 'North America', jobs: 5.5, courses: 140, flagUrl: 'https://flagcdn.com/w320/do.png', tags: ['Tourism', 'Manufacturing', 'Agriculture'] },
  { name: 'Bahamas', iso: 'bs', region: 'Americas', subRegion: 'North America', jobs: 1.5, courses: 40, flagUrl: 'https://flagcdn.com/w320/bs.png', tags: ['Tourism', 'Finance'] },
  { name: 'Barbados', iso: 'bb', region: 'Americas', subRegion: 'North America', jobs: 1.1, courses: 30, flagUrl: 'https://flagcdn.com/w320/bb.png', tags: ['Tourism', 'Finance'] },
  { name: 'Trinidad & Tobago', iso: 'tt', region: 'Americas', subRegion: 'North America', jobs: 2.2, courses: 55, flagUrl: 'https://flagcdn.com/w320/tt.png', tags: ['Energy', 'Manufacturing', 'Tourism'] },
  { name: 'Antigua & Barbuda', iso: 'ag', region: 'Americas', subRegion: 'North America', jobs: 0.8, courses: 20, flagUrl: 'https://flagcdn.com/w320/ag.png', tags: ['Tourism', 'Finance'] },
  { name: 'Dominica', iso: 'dm', region: 'Americas', subRegion: 'North America', jobs: 0.5, courses: 15, flagUrl: 'https://flagcdn.com/w320/dm.png', tags: ['Tourism', 'Agriculture'] },
  { name: 'Grenada', iso: 'gd', region: 'Americas', subRegion: 'North America', jobs: 0.6, courses: 15, flagUrl: 'https://flagcdn.com/w320/gd.png', tags: ['Tourism', 'Agriculture', 'Education'] },
  { name: 'Saint Kitts & Nevis', iso: 'kn', region: 'Americas', subRegion: 'North America', jobs: 0.4, courses: 10, flagUrl: 'https://flagcdn.com/w320/kn.png', tags: ['Tourism', 'Manufacturing'] },
  { name: 'Saint Lucia', iso: 'lc', region: 'Americas', subRegion: 'North America', jobs: 0.7, courses: 18, flagUrl: 'https://flagcdn.com/w320/lc.png', tags: ['Tourism', 'Agriculture'] },
  { name: 'Saint Vincent & the Grenadines', iso: 'vc', region: 'Americas', subRegion: 'North America', jobs: 0.6, courses: 15, flagUrl: 'https://flagcdn.com/w320/vc.png', tags: ['Tourism', 'Agriculture'] },

  // 🌎 SOUTH AMERICA
  { name: 'Brazil', iso: 'br', region: 'Americas', subRegion: 'South America', jobs: 38.5, courses: 920, flagUrl: 'https://flagcdn.com/w320/br.png', tags: ['Agriculture', 'Mining', 'Tech', 'Manufacturing'] },
  { name: 'Argentina', iso: 'ar', region: 'Americas', subRegion: 'South America', jobs: 18.2, courses: 480, flagUrl: 'https://flagcdn.com/w320/ar.png', tags: ['Agriculture', 'Tech', 'Manufacturing'] },
  { name: 'Chile', iso: 'cl', region: 'Americas', subRegion: 'South America', jobs: 12.5, courses: 310, flagUrl: 'https://flagcdn.com/w320/cl.png', tags: ['Mining', 'Agriculture', 'Tech'] },
  { name: 'Colombia', iso: 'co', region: 'Americas', subRegion: 'South America', jobs: 15.8, courses: 390, flagUrl: 'https://flagcdn.com/w320/co.png', tags: ['IT', 'Agriculture', 'Mining'] },
  { name: 'Peru', iso: 'pe', region: 'Americas', subRegion: 'South America', jobs: 11.2, courses: 280, flagUrl: 'https://flagcdn.com/w320/pe.png', tags: ['Mining', 'Agriculture', 'Tourism'] },
  { name: 'Ecuador', iso: 'ec', region: 'Americas', subRegion: 'South America', jobs: 6.5, courses: 160, flagUrl: 'https://flagcdn.com/w320/ec.png', tags: ['Oil', 'Agriculture', 'Tourism'] },
  { name: 'Bolivia', iso: 'bo', region: 'Americas', subRegion: 'South America', jobs: 4.2, courses: 110, flagUrl: 'https://flagcdn.com/w320/bo.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Paraguay', iso: 'py', region: 'Americas', subRegion: 'South America', jobs: 3.5, courses: 90, flagUrl: 'https://flagcdn.com/w320/py.png', tags: ['Agriculture', 'Energy'] },
  { name: 'Uruguay', iso: 'uy', region: 'Americas', subRegion: 'South America', jobs: 3.1, courses: 80, flagUrl: 'https://flagcdn.com/w320/uy.png', tags: ['Tech', 'Agriculture', 'Tourism'] },
  { name: 'Venezuela', iso: 've', region: 'Americas', subRegion: 'South America', jobs: 5.2, courses: 130, flagUrl: 'https://flagcdn.com/w320/ve.png', tags: ['Oil', 'Mining', 'Agriculture'] },
  { name: 'Guyana', iso: 'gy', region: 'Americas', subRegion: 'South America', jobs: 1.5, courses: 40, flagUrl: 'https://flagcdn.com/w320/gy.png', tags: ['Oil', 'Mining', 'Agriculture'] },
  { name: 'Suriname', iso: 'sr', region: 'Americas', subRegion: 'South America', jobs: 1.1, courses: 30, flagUrl: 'https://flagcdn.com/w320/sr.png', tags: ['Mining', 'Agriculture'] },

  // 🌊 OCEANIA
  // Australia & New Zealand
  { name: 'Australia', iso: 'au', region: 'Oceania', subRegion: 'Australia & New Zealand', jobs: 28.5, courses: 950, flagUrl: 'https://flagcdn.com/w320/au.png', tags: ['Mining', 'Education', 'Tech', 'Healthcare'], trending: true },
  { name: 'New Zealand', iso: 'nz', region: 'Oceania', subRegion: 'Australia & New Zealand', jobs: 12.4, courses: 380, flagUrl: 'https://flagcdn.com/w320/nz.png', tags: ['Agriculture', 'Tourism', 'Tech', 'Education'] },

  // Pacific Islands
  { name: 'Fiji', iso: 'fj', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 2.1, courses: 50, flagUrl: 'https://flagcdn.com/w320/fj.png', tags: ['Tourism', 'Agriculture'] },
  { name: 'Papua New Guinea', iso: 'pg', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 3.5, courses: 80, flagUrl: 'https://flagcdn.com/w320/pg.png', tags: ['Mining', 'Agriculture'] },
  { name: 'Samoa', iso: 'ws', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.8, courses: 20, flagUrl: 'https://flagcdn.com/w320/ws.png', tags: ['Tourism', 'Agriculture'] },
  { name: 'Tonga', iso: 'to', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.5, courses: 15, flagUrl: 'https://flagcdn.com/w320/to.png', tags: ['Agriculture', 'Tourism'] },
  { name: 'Vanuatu', iso: 'vu', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.6, courses: 15, flagUrl: 'https://flagcdn.com/w320/vu.png', tags: ['Tourism', 'Agriculture'] },
  { name: 'Solomon Islands', iso: 'sb', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.9, courses: 25, flagUrl: 'https://flagcdn.com/w320/sb.png', tags: ['Agriculture', 'Logging'] },
  { name: 'Kiribati', iso: 'ki', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.3, courses: 10, flagUrl: 'https://flagcdn.com/w320/ki.png', tags: ['Fishing', 'Tourism'] },
  { name: 'Micronesia', iso: 'fm', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.4, courses: 10, flagUrl: 'https://flagcdn.com/w320/fm.png', tags: ['Fishing', 'Tourism'] },
  { name: 'Marshall Islands', iso: 'mh', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.3, courses: 10, flagUrl: 'https://flagcdn.com/w320/mh.png', tags: ['Fishing', 'Tourism'] },
  { name: 'Palau', iso: 'pw', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.2, courses: 5, flagUrl: 'https://flagcdn.com/w320/pw.png', tags: ['Tourism', 'Fishing'] },
  { name: 'Nauru', iso: 'nr', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.1, courses: 5, flagUrl: 'https://flagcdn.com/w320/nr.png', tags: ['Mining'] },
  { name: 'Tuvalu', iso: 'tv', region: 'Oceania', subRegion: 'Pacific Islands', jobs: 0.1, courses: 5, flagUrl: 'https://flagcdn.com/w320/tv.png', tags: ['Fishing'] },
];

const countryMarketplaceServices = [
  {
    title: 'WORK & MANPOWER',
    icon: <Briefcase className="w-5 h-5 text-blue-600" />,
    items: ['Jobs', 'Employers', 'Manpower', 'Recruitment', 'Placement', 'Staffing', 'Employer Requirements', 'Candidate Search', 'Workforce Outsourcing']
  },
  {
    title: 'EDUCATION',
    icon: <GraduationCap className="w-5 h-5 text-indigo-600" />,
    items: ['Study Abroad', 'Universities', 'Colleges', 'Admissions', 'Courses', 'Vocational Education', 'Language Training', 'Professional Training', 'Scholarships']
  },
  {
    title: 'VISA & MOBILITY',
    icon: <Plane className="w-5 h-5 text-sky-600" />,
    items: ['Visit / Tourist', 'Business', 'Student / Study', 'Work', 'Skilled Worker', 'Family / Dependent', 'Transit', 'Residence', 'Long-Term Residence', 'Other Routes']
  },
  {
    title: 'RESIDENCY & PR',
    icon: <Globe className="w-5 h-5 text-teal-600" />,
    items: ['Temporary Residence', 'Long-Term Residence', 'Permanent Residence (PR)']
  },
  {
    title: 'CITIZENSHIP',
    icon: <ShieldCheck className="w-5 h-5 text-violet-600" />,
    items: ['Citizenship Information', 'Naturalization', 'Family-Based Routes', 'Other Legal Routes']
  },
  {
    title: 'RELOCATION',
    icon: <MapPin className="w-5 h-5 text-orange-600" />,
    items: ['Accommodation', 'Transportation', 'Local Orientation', 'Settlement Assistance', 'Local Services', 'Moving Services']
  },
  {
    title: 'BUSINESS',
    icon: <Building2 className="w-5 h-5 text-emerald-600" />,
    items: ['Business Setup', 'Company Services', 'B2B Marketplace', 'Suppliers', 'Procurement', 'Trade', 'Import / Export', 'Business Consulting']
  },
  {
    title: 'GOODS',
    icon: <Package className="w-5 h-5 text-amber-600" />,
    items: ['Consumer Products', 'Industrial Products', 'Machinery', 'Workforce Equipment', 'PPE', 'Wholesale', 'Suppliers', 'Manufacturers', 'B2B Purchasing']
  },
  {
    title: 'SERVICES',
    icon: <Briefcase className="w-5 h-5 text-rose-600" />,
    items: ['Professional Services', 'Legal', 'Accounting', 'HR', 'IT', 'Marketing', 'Design', 'Consulting', 'Local Services', 'Digital Services']
  }
];

const manpowerBanners = [
  { title: "Walk-in Interviews", desc: "Immediate Hiring - Apply Today", bg: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800", label: "URGENT" },
  { title: "Gulf Face-to-Face", desc: "Direct Client Interviews in City", bg: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800", label: "GULF" },
  { title: "Jobs in Europe", desc: "Skilled Worker Visas Available", bg: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=800", label: "EUROPE" },
  { title: "Canada PR Routes", desc: "Express Entry & PNP Programs", bg: "https://images.unsplash.com/photo-1550596334-7bb40a71b6bc?auto=format&fit=crop&q=80&w=800", label: "CANADA" },
  { title: "Zoom Interviews", desc: "Online Selection for Top Firms", bg: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800", label: "ONLINE" },
  { title: "Direct Selection", desc: "CV Shortlisting for Middle East", bg: "https://images.unsplash.com/photo-1554774853-719586f82d77?auto=format&fit=crop&q=80&w=800", label: "FAST TRACK" },
  { title: "Jobs in Russia", desc: "Construction & Engineering Roles", bg: "https://images.unsplash.com/photo-1513622470522-26c308a55ce8?auto=format&fit=crop&q=80&w=800", label: "RUSSIA" },
  { title: "Jobs in Turkey", desc: "Hospitality & Tourism Hiring", bg: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=800", label: "TURKEY" },
  { title: "Jobs in Maldives", desc: "Resort & Hotel Staff Required", bg: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800", label: "MALDIVES" },
  { title: "Jobs in Malaysia", desc: "Manufacturing & IT Openings", bg: "https://images.unsplash.com/photo-1596422846543-75c6fc197f0a?auto=format&fit=crop&q=80&w=800", label: "MALAYSIA" }
];

const mockProducts = [
  { id: 1, name: "Industrial Safety Helmet PRO", price: "$45.00", rating: 4.8, reviews: 124, img: "https://images.unsplash.com/photo-1596395819057-cb37330058b8?auto=format&fit=crop&q=80&w=500", desc: "Heavy-duty construction helmet with adjustable visor and superior impact resistance. Meets all international safety standards." },
  { id: 2, name: "Wholesale Cotton Textiles", price: "$12.00/m", rating: 4.5, reviews: 89, img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=500", desc: "Premium 100% organic cotton textiles for manufacturing and retail. Available in bulk pallets directly from certified mills." },
  { id: 3, name: "Global Trade Logistics Kit", price: "$299.00", rating: 4.9, reviews: 56, img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=500", desc: "Complete documentation and software suite for managing cross-border logistics, customs clearance, and freight tracking." },
  { id: 4, name: "Heavy Machinery Parts Set", price: "$850.00", rating: 4.7, reviews: 34, img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=500", desc: "OEM certified replacement parts for industrial excavators and loaders. High durability steel alloy construction." },
];

export default function MobileApp() {
  // Routing State
  const [activeTab, setActiveTab] = useState('home'); 
  const [activeMenuTab, setActiveMenuTab] = useState('countries_explorer');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Country App State
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const continents = ['All', 'Middle East', 'Asia', 'Europe', 'Africa', 'Americas', 'Oceania'];
  
  // UI State
  const [tabStartIndex, setTabStartIndex] = useState(0);
  const visibleTabsCount = 3;
  const [currentBanner, setCurrentBanner] = useState(0);

  // Auth & Product State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [orderStatus, setOrderStatus] = useState<'idle' | 'success'>('idle');

  // PWA State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % manpowerBanners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // PWA Manifest and Meta Tags Dynamic Injection
    const manifest = {
      name: "Global MGS App",
      short_name: "MGS",
      description: "Global Jobs, Goods, and Services Marketplace",
      start_url: "/",
      display: "standalone",
      background_color: "#f9fafb",
      theme_color: "#4f46e5",
      icons: [
        {
          src: "https://cdn-icons-png.flaticon.com/512/3063/3063822.png", // Globe Icon placeholder
          sizes: "192x192",
          type: "image/png"
        },
        {
          src: "https://cdn-icons-png.flaticon.com/512/3063/3063822.png",
          sizes: "512x512",
          type: "image/png"
        }
      ]
    };

    const manifestBlob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
    const manifestUrl = URL.createObjectURL(manifestBlob);
    
    let link = document.querySelector('link[rel="manifest"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'manifest');
      document.head.appendChild(link);
    }
    link.setAttribute('href', manifestUrl);

    let themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!themeMeta) {
      themeMeta = document.createElement('meta');
      themeMeta.setAttribute('name', 'theme-color');
      themeMeta.setAttribute('content', '#4f46e5');
      document.head.appendChild(themeMeta);
    }

    let appleTouchIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (!appleTouchIcon) {
      appleTouchIcon = document.createElement('link');
      appleTouchIcon.setAttribute('rel', 'apple-touch-icon');
      appleTouchIcon.setAttribute('href', 'https://cdn-icons-png.flaticon.com/512/3063/3063822.png');
      document.head.appendChild(appleTouchIcon);
    }

    if ('serviceWorker' in navigator) {
      const swCode = `
        self.addEventListener('install', (e) => { e.waitUntil(self.skipWaiting()); });
        self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
        self.addEventListener('fetch', (e) => { });
      `;
      const swBlob = new Blob([swCode], { type: 'application/javascript' });
      const swUrl = URL.createObjectURL(swBlob);
      navigator.serviceWorker.register(swUrl).catch(err => console.log('SW registration failed:', err));
    }

    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      URL.revokeObjectURL(manifestUrl);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowInstallPrompt(false);
      }
      setDeferredPrompt(null);
    }
  };

  const handleFooterNav = (mainTab: string, subTab?: string) => {
    if (mainTab === 'account') {
      setActiveTab(isLoggedIn ? 'dashboard' : 'login');
    } else {
      setActiveTab(mainTab);
    }
    if (subTab) {
      setActiveMenuTab(subTab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextTabs = () => {
    if (tabStartIndex + visibleTabsCount < menuTabs.length) {
      setTabStartIndex(tabStartIndex + 1);
    }
  };

  const prevTabs = () => {
    if (tabStartIndex > 0) {
      setTabStartIndex(tabStartIndex - 1);
    }
  };

  const menuTabs = [
    { id: 'countries_explorer', label: 'Countries', icon: Globe },
    { id: 'manpower_career', label: 'Manpower', icon: Users },
    { id: 'goods', label: 'Goods', icon: Package },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'business', label: 'Business', icon: Building2 },
    { id: 'partners', label: 'Partners', icon: UserPlus },
  ];

  const visibleTabs = menuTabs.slice(tabStartIndex, tabStartIndex + visibleTabsCount);

  // Filtering Logic
  const filteredCountries = countryData.filter(country => {
    const matchesSearch = country.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedContinent === 'All') return matchesSearch;
    if (selectedContinent === 'Middle East') return matchesSearch && country.subRegion === 'West Asia / Middle East';
    
    // Americas combining logic
    if (selectedContinent === 'Americas') {
        return matchesSearch && country.region === 'Americas';
    }
    
    return matchesSearch && country.region === selectedContinent;
  });

  return (
    <>
      {/* Global Styles injected safely to prevent compiler errors */}
      <div dangerouslySetInnerHTML={{__html: `
        <style>
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          
          /* The Global CTA Hover Animation */
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          .cta-btn-hover {
            background-size: 200% 200%;
            transition: all 0.3s ease;
          }
          
          .cta-btn-hover:hover, .cta-btn-hover:active {
            background-image: linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa);
            animation: gradientShift 3s ease infinite;
            transform: scale(0.98);
            box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.4);
            color: white !important;
            border-color: transparent !important;
          }
          
          /* 3D Static Orb Flag Style */
          .flag-3d {
            border-radius: 50%;
            box-shadow: inset -4px -4px 8px rgba(0,0,0,0.2), inset 4px 4px 8px rgba(255,255,255,0.7), 0 4px 6px -1px rgba(0,0,0,0.1);
            object-fit: cover;
          }
        </style>
      `}} />

      <div className="flex flex-col h-[100dvh] w-full max-w-md mx-auto bg-gray-50 relative overflow-hidden sm:shadow-2xl">
        
        {/* MULTI-PAGE ROUTING SYSTEM */}
        
        {/* ======================================= */}
        {/* 1. LANDING PAGE (HOME)                  */}
        {/* ======================================= */}
        {activeTab === 'home' && (
          <div className="flex-1 overflow-y-auto scrollbar-hide pb-24 relative bg-gray-50">
            {/* Hero Banner */}
            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 pt-12 pb-16 px-6 rounded-b-[40px] text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
              <h1 className="text-3xl font-extrabold tracking-tight leading-tight mb-2 relative z-10">Global<br/>Opportunities.</h1>
              <p className="text-indigo-100 text-sm mb-6 max-w-[250px] relative z-10">Your all-in-one platform for international jobs, trade, and services.</p>
              
              <div className="relative z-10 flex items-center bg-white/20 backdrop-blur-md rounded-2xl p-1 shadow-inner border border-white/20">
                <Search className="w-5 h-5 ml-3 text-white/80" />
                <input type="text" placeholder="Search the globe..." className="bg-transparent border-none outline-none text-white placeholder-indigo-200 text-sm w-full p-3" />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-3 px-4 -mt-8 relative z-20 mb-8">
              {[
                { icon: Users, label: 'Jobs', color: 'text-blue-600', bg: 'bg-blue-50', tab: 'menu', sub: 'manpower_career' },
                { icon: Plane, label: 'Visas', color: 'text-sky-600', bg: 'bg-sky-50', tab: 'menu', sub: 'countries_explorer' },
                { icon: Package, label: 'Goods', color: 'text-orange-600', bg: 'bg-orange-50', tab: 'menu', sub: 'goods' },
                { icon: Briefcase, label: 'Services', color: 'text-emerald-600', bg: 'bg-emerald-50', tab: 'menu', sub: 'services' },
              ].map((action, i) => (
                <button key={i} onClick={() => handleFooterNav(action.tab, action.sub)} className="flex flex-col items-center bg-white p-3 rounded-2xl shadow-sm border border-gray-100 transition-transform active:scale-95">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${action.bg} mb-2`}>
                    <action.icon className={`w-5 h-5 ${action.color}`} />
                  </div>
                  <span className="text-[10px] font-bold text-gray-700">{action.label}</span>
                </button>
              ))}
            </div>

            {/* Featured Trending */}
            <div className="px-5 mb-4 flex justify-between items-end">
              <h2 className="text-lg font-extrabold text-gray-900">Trending Now</h2>
              <span className="text-indigo-600 text-xs font-bold flex items-center gap-1 cursor-pointer">View All <ChevronRight className="w-3 h-3"/></span>
            </div>
            
            <div className="px-5 flex flex-col gap-4">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                  <Building2 className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm">Engineering Roles in UAE</h3>
                  <p className="text-gray-500 text-xs mt-0.5">Top-tier construction companies hiring.</p>
                  <div className="mt-2 flex items-center gap-2 text-[10px] font-bold">
                    <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded-md">URGENT</span>
                    <span className="bg-gray-50 text-gray-600 px-2 py-0.5 rounded-md">Dubai</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center shrink-0">
                  <GraduationCap className="w-8 h-8 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm">Study in Germany</h3>
                  <p className="text-gray-500 text-xs mt-0.5">Zero tuition fee public universities.</p>
                  <div className="mt-2 flex items-center gap-2 text-[10px] font-bold">
                    <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md">INTAKE OPEN</span>
                  </div>
                </div>
              </div>
            </div>

            {showInstallPrompt && (
              <div className="px-5 mt-6">
                <button onClick={handleInstallClick} className="cta-btn-hover w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl py-4 font-bold shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Install App to Home Screen
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================= */}
        {/* 2. MENU PAGES (COUNTRIES, MANPOWER, GOODS) */}
        {/* ======================================= */}
        {activeTab === 'menu' && (
          <div className="flex flex-col h-full bg-gray-50">
            {/* Top Search Bar */}
            <div className="bg-white px-4 pt-4 pb-3 border-b border-gray-100 shadow-sm z-20 shrink-0">
              <div className="flex items-center bg-gray-100 rounded-xl p-1 mb-3">
                <Search className="w-5 h-5 ml-3 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search countries, jobs, or services..." 
                  className="bg-transparent border-none outline-none text-gray-800 text-sm w-full p-3"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Slidable Horizontal Tabs Bar */}
              <div className="flex items-center gap-2 w-full">
                <button onClick={prevTabs} className="p-1 text-gray-400 hover:text-gray-700 bg-gray-50 rounded-full shrink-0">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                <div className="flex-1 flex gap-2 overflow-hidden">
                  {visibleTabs.map((tab) => (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveMenuTab(tab.id)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap overflow-hidden text-ellipsis ${
                        activeMenuTab === tab.id 
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md' 
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <tab.icon className="w-3.5 h-3.5 shrink-0" /> {tab.label}
                    </button>
                  ))}
                </div>
                
                <button onClick={nextTabs} className="p-1 text-gray-400 hover:text-gray-700 bg-gray-50 rounded-full shrink-0">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content Area for Menu Tabs */}
            <div className="flex-1 overflow-y-auto scrollbar-hide pb-24 relative content-start">
              
              {/* ----------------------------------- */}
              {/* COUNTRIES EXPLORER TAB              */}
              {/* ----------------------------------- */}
              {activeMenuTab === 'countries_explorer' && (
                <>
                  {!selectedCountry ? (
                    <div className="flex flex-col h-full relative">
                      
                      {/* Sticky Continental Tabs */}
                      <div className="sticky top-0 z-10 w-full overflow-x-auto scrollbar-hide py-3 px-4 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)]">
                        <div className="flex gap-2">
                          {continents.map((continent) => (
                            <button
                              key={continent}
                              onClick={() => setSelectedContinent(continent)}
                              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                                selectedContinent === continent 
                                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md' 
                                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                              }`}
                            >
                              {continent}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* 3-Column Mobile Compact Grid */}
                      <div className="p-4 grid grid-cols-3 gap-3">
                        {filteredCountries.map((country, index) => (
                          <div key={index} className="bg-white rounded-xl shadow-sm border-b-[3px] border-gray-200 border-x border-t p-2 flex flex-col items-center text-center relative hover:shadow-md transition-all active:scale-95 cursor-pointer" onClick={() => setSelectedCountry(country)}>
                            {country.trending && (
                              <div className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-sm shadow-sm z-10 animate-pulse">
                                HOT
                              </div>
                            )}
                            <div className="w-10 h-10 mb-2 relative">
                              <img src={country.flagUrl} alt={`${country.name} Flag`} className="w-full h-full flag-3d" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-[10px] leading-tight line-clamp-2 min-h-[24px] mb-1">{country.name}</h3>
                            <div className="bg-indigo-50 text-indigo-700 text-[8px] font-bold px-1.5 py-0.5 rounded w-full line-clamp-1">
                              {country.jobs}k Jobs
                            </div>
                          </div>
                        ))}
                      </div>
                      
                    </div>
                  ) : (
                    /* Detailed Country View (Opportunity Hub) */
                    <div className="flex flex-col bg-gray-50 h-full">
                      <div className="bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 pt-6 pb-12 px-6 rounded-b-[30px] relative overflow-hidden shadow-lg">
                        <button onClick={() => setSelectedCountry(null)} className="absolute top-4 left-4 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-colors z-20">
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <div className="flex flex-col items-center justify-center relative z-10 mt-6">
                           <div className="w-20 h-20 mb-4 rounded-full p-1 bg-white/20 backdrop-blur-md shadow-xl">
                              <img src={selectedCountry.flagUrl} alt={`${selectedCountry.name} Flag`} className="w-full h-full flag-3d" />
                           </div>
                           <h2 className="text-3xl font-black text-white text-center leading-tight">{selectedCountry.name.toUpperCase()}</h2>
                           <span className="text-indigo-200 font-bold text-sm tracking-widest uppercase mt-1">{selectedCountry.region}</span>
                        </div>
                      </div>

                      <div className="px-4 -mt-6 relative z-20 pb-8">
                         <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 mb-6">
                            <h3 className="font-black text-gray-900 text-lg mb-4 border-b border-gray-100 pb-3 flex items-center gap-2">
                               <MapPin className="w-5 h-5 text-indigo-600"/> Opportunity Hub
                            </h3>
                            
                            <div className="space-y-4">
                               {countryMarketplaceServices.map((section, idx) => (
                                 <div key={idx} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                                   <div className="flex items-center gap-2 mb-3">
                                      {section.icon}
                                      <h4 className="font-bold text-gray-800 text-xs tracking-wider">{section.title}</h4>
                                   </div>
                                   <div className="flex flex-wrap gap-1.5">
                                      {section.items.map((item, i) => (
                                        <span key={i} className="bg-white border border-gray-200 text-gray-600 text-[9px] font-semibold px-2 py-1 rounded-md shadow-sm">
                                          {item}
                                        </span>
                                      ))}
                                   </div>
                                 </div>
                               ))}
                            </div>
                         </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* ----------------------------------- */}
              {/* MANPOWER & CAREER TAB               */}
              {/* ----------------------------------- */}
              {activeMenuTab === 'manpower_career' && (
                <div className="flex flex-col pb-8">
                  {/* Automated Hero Banners */}
                  <div className="relative w-full h-56 bg-gray-900 overflow-hidden shrink-0">
                    {manpowerBanners.map((banner, index) => (
                      <div 
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentBanner ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                      >
                        <img src={banner.bg} alt={banner.title} className="w-full h-full object-cover opacity-60 mix-blend-overlay" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-5 w-full">
                          <span className="bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded mb-2 inline-block shadow-sm">
                            {banner.label}
                          </span>
                          <h2 className="text-2xl font-black text-white leading-tight mb-1 shadow-black drop-shadow-md">{banner.title}</h2>
                          <p className="text-gray-300 text-xs font-semibold mb-3">{banner.desc}</p>
                          <button className="bg-white/20 backdrop-blur-md text-white border border-white/40 text-xs font-bold py-2 px-4 rounded-lg shadow-lg active:scale-95 transition-transform flex items-center gap-1 w-max">
                            Apply Now <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    {/* Banner Indicators */}
                    <div className="absolute bottom-4 right-4 z-20 flex gap-1.5">
                      {manpowerBanners.map((_, i) => (
                        <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentBanner ? 'w-4 bg-white' : 'w-1.5 bg-white/40'}`}></div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 grid grid-cols-2 gap-3 mt-4">
                    {/* Placeholders for manpower grid */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col items-center text-center">
                       <Briefcase className="w-8 h-8 text-blue-600 mb-2"/>
                       <h3 className="font-bold text-gray-900 text-xs">Search Jobs</h3>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col items-center text-center">
                       <Users className="w-8 h-8 text-indigo-600 mb-2"/>
                       <h3 className="font-bold text-gray-900 text-xs">Post CV</h3>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------------------------- */}
              {/* GOODS TAB                           */}
              {/* ----------------------------------- */}
              {activeMenuTab === 'goods' && (
                <div className="p-4 grid grid-cols-2 gap-3">
                  {mockProducts.map((product) => (
                    <div 
                      key={product.id} 
                      onClick={() => { setSelectedProduct(product); setActiveTab('product_detail'); }}
                      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition-shadow flex flex-col group"
                    >
                      <div className="h-32 w-full overflow-hidden bg-gray-100 relative">
                        <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] font-bold text-gray-700 flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500"/> {product.rating}
                        </div>
                      </div>
                      <div className="p-3 flex flex-col flex-1">
                        <h3 className="font-bold text-gray-900 text-xs line-clamp-2 leading-tight mb-1">{product.name}</h3>
                        <span className="text-indigo-600 font-black text-sm mt-auto">{product.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Other Placeholders */}
              {(activeMenuTab === 'services' || activeMenuTab === 'business' || activeMenuTab === 'partners') && (
                <div className="flex flex-col items-center justify-center pt-20 px-6 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Globe className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="font-bold text-gray-900">Coming Soon</h3>
                  <p className="text-gray-500 text-sm mt-1">This section is currently under development.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* 3. PRODUCT DETAILS PAGE                 */}
        {/* ======================================= */}
        {activeTab === 'product_detail' && selectedProduct && (
          <div className="flex flex-col h-full bg-white relative overflow-y-auto pb-24 scrollbar-hide">
            <button onClick={() => {setActiveTab('menu'); setActiveMenuTab('goods');}} className="absolute top-4 left-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm">
              <ChevronLeft className="w-6 h-6 text-gray-800" />
            </button>
            <div className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm">
              <Heart className="w-5 h-5 text-gray-600" />
            </div>
            
            <div className="h-72 w-full shrink-0">
              <img src={selectedProduct.img} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1 bg-white -mt-6 rounded-t-3xl relative z-20 px-6 pt-8 pb-8 shadow-[0_-8px_20px_-10px_rgba(0,0,0,0.1)]">
              <div className="flex justify-between items-start mb-2">
                <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">{selectedProduct.name}</h1>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-black text-indigo-600">{selectedProduct.price}</span>
                <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-md text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-current" /> {selectedProduct.rating} ({selectedProduct.reviews})
                </div>
              </div>
              
              <h3 className="font-bold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{selectedProduct.desc}</p>
              
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 bg-emerald-50 p-3 rounded-xl border border-emerald-100 mb-8">
                <CheckCircle className="w-5 h-5" /> In Stock & Ready to Ship globally.
              </div>
              
              <button onClick={() => setActiveTab('checkout')} className="cta-btn-hover w-full bg-indigo-600 text-white rounded-2xl py-4 font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-indigo-200">
                <ShoppingCart className="w-5 h-5" /> Buy Now
              </button>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* 4. CHECKOUT PAGE                        */}
        {/* ======================================= */}
        {activeTab === 'checkout' && (
          <div className="h-full flex flex-col bg-gray-50 overflow-y-auto scrollbar-hide pb-24">
            {orderStatus === 'success' ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-12 h-12 text-emerald-600" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Order Confirmed!</h1>
                <p className="text-gray-500 text-sm mb-8">Your items will be processed securely. A confirmation email has been sent.</p>
                <button onClick={() => { setOrderStatus('idle'); setActiveTab('home'); }} className="cta-btn-hover w-full bg-emerald-600 text-white rounded-xl py-4 font-bold shadow-lg shadow-emerald-200">
                  Return to Home
                </button>
              </div>
            ) : (
              <div className="p-4">
                <div className="flex items-center gap-3 mb-6 pt-2">
                  <button onClick={() => setActiveTab('product_detail')} className="p-2 -ml-2 rounded-full hover:bg-gray-200">
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                  </button>
                  <h1 className="text-xl font-extrabold text-gray-900">Secure Checkout</h1>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
                  <h3 className="font-bold text-gray-800 text-sm mb-3">Order Summary</h3>
                  <div className="flex gap-4">
                    <img src={selectedProduct?.img} alt="Product" className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm line-clamp-1">{selectedProduct?.name}</h4>
                      <span className="text-indigo-600 font-black text-sm">{selectedProduct?.price}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
                  <h3 className="font-bold text-gray-800 text-sm mb-3">Shipping Details</h3>
                  <div className="space-y-3">
                    <input type="text" placeholder="Full Name" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-3 text-sm outline-none" />
                    <input type="text" placeholder="Complete Address" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-3 text-sm outline-none" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
                  <h3 className="font-bold text-gray-800 text-sm mb-3">Payment Method</h3>
                  <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-200 p-3 rounded-xl text-indigo-700 font-semibold text-sm">
                    <CreditCard className="w-5 h-5" /> Credit / Debit Card
                  </div>
                </div>

                <button onClick={() => setOrderStatus('success')} className="cta-btn-hover w-full bg-gray-900 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4" /> Pay Securely
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================= */}
        {/* 5. LOGIN PAGE                           */}
        {/* ======================================= */}
        {activeTab === 'login' && (
          <div className="h-full flex flex-col px-6 pt-12 pb-24 overflow-y-auto scrollbar-hide bg-white">
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
              <Lock className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Welcome Back</h1>
            <p className="text-gray-500 text-sm mb-10">Sign in to access your global dashboard.</p>
            
            <div className="space-y-4 mb-8">
              <div>
                <label className="text-xs font-bold text-gray-700 ml-1 mb-1 block">Email Address</label>
                <div className="relative">
                  <Mail className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" placeholder="you@example.com" className="w-full bg-white border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 ml-1 mb-1 block">Password</label>
                <div className="relative">
                  <Lock className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="password" placeholder="••••••••" className="w-full bg-white border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none" />
                </div>
              </div>
            </div>
            
            <button onClick={() => { setIsLoggedIn(true); setActiveTab('dashboard'); }} className="cta-btn-hover w-full bg-indigo-600 text-white rounded-xl py-4 font-bold shadow-lg shadow-indigo-200 mb-6">
              Sign In
            </button>
            
            <p className="text-center text-sm font-medium text-gray-500 mt-auto pt-8">
              Don't have an account? <button onClick={() => setActiveTab('signup')} className="text-indigo-600 font-bold">Sign Up</button>
            </p>
          </div>
        )}

        {/* ======================================= */}
        {/* 6. SIGNUP PAGE                          */}
        {/* ======================================= */}
        {activeTab === 'signup' && (
          <div className="h-full flex flex-col px-6 pt-12 pb-24 overflow-y-auto scrollbar-hide bg-white relative">
            <button onClick={() => setActiveTab('login')} className="absolute top-4 left-4 p-2 text-gray-500 hover:bg-gray-100 rounded-full">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 mt-4">
              <UserPlus className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Create Account</h1>
            <p className="text-gray-500 text-sm mb-8">Join the global marketplace today.</p>
            
            <div className="space-y-4 mb-8">
              <input type="text" placeholder="Full Name" className="w-full bg-white border border-gray-200 rounded-xl py-3.5 px-4 text-sm font-medium outline-none" />
              <input type="email" placeholder="Email Address" className="w-full bg-white border border-gray-200 rounded-xl py-3.5 px-4 text-sm font-medium outline-none" />
              <input type="password" placeholder="Create Password" className="w-full bg-white border border-gray-200 rounded-xl py-3.5 px-4 text-sm font-medium outline-none" />
            </div>
            
            <button onClick={() => { setIsLoggedIn(true); setActiveTab('dashboard'); }} className="cta-btn-hover w-full bg-blue-600 text-white rounded-xl py-4 font-bold shadow-lg shadow-blue-200">
              Create Account
            </button>
          </div>
        )}

        {/* ======================================= */}
        {/* 7. USER DASHBOARD                       */}
        {/* ======================================= */}
        {activeTab === 'dashboard' && (
          <div className="h-full overflow-y-auto scrollbar-hide pb-24 bg-gray-50">
            <div className="bg-indigo-600 pt-12 pb-24 px-6 text-white rounded-b-[40px] relative">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-2xl font-extrabold">Hello, User 👋</h1>
                  <p className="text-indigo-200 text-sm">Manage your global profile</p>
                </div>
                <button onClick={() => { setIsLoggedIn(false); setActiveTab('login'); }} className="p-2 bg-white/10 rounded-full">
                  <LogOut className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            <div className="px-5 -mt-16 relative z-10 space-y-4">
              <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">My Activity</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-black text-indigo-600 mb-1">3</div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Applications</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-blue-600 mb-1">12</div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Saved</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-emerald-600 mb-1">1</div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Orders</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 divide-y divide-gray-100">
                <div className="py-3 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center"><FileText className="w-5 h-5 text-gray-600"/></div>
                    <span className="font-semibold text-gray-800 text-sm">My Documents</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
                <div className="py-3 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-gray-600"/></div>
                    <span className="font-semibold text-gray-800 text-sm">Account Settings</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>

              {showInstallPrompt && (
                <div className="mt-4">
                  <button onClick={handleInstallClick} className="cta-btn-hover w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl py-4 font-bold shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Install App
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* 6-ICON MOBILE BOTTOM NAV FOOTER         */}
        {/* ======================================= */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-1 pt-2 pb-5 z-50 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          
          <button onClick={() => handleFooterNav('home')} className="flex flex-col items-center flex-1 min-w-0">
            <Home className={`w-5 h-5 mb-1 transition-colors ${activeTab === 'home' ? 'text-indigo-600' : 'text-gray-400'}`} />
            <span className={`text-[9px] font-bold truncate w-full text-center ${activeTab === 'home' ? 'text-indigo-600' : 'text-gray-400'}`}>Home</span>
          </button>
          
          <button onClick={() => handleFooterNav('menu', 'countries_explorer')} className="flex flex-col items-center flex-1 min-w-0">
            <Globe className={`w-5 h-5 mb-1 transition-colors ${(activeTab === 'menu' && activeMenuTab === 'countries_explorer') ? 'text-indigo-600' : 'text-gray-400'}`} />
            <span className={`text-[9px] font-bold truncate w-full text-center ${(activeTab === 'menu' && activeMenuTab === 'countries_explorer') ? 'text-indigo-600' : 'text-gray-400'}`}>Countries</span>
          </button>
          
          <button onClick={() => handleFooterNav('menu', 'manpower_career')} className="flex flex-col items-center flex-1 min-w-0">
            <Users className={`w-5 h-5 mb-1 transition-colors ${(activeTab === 'menu' && activeMenuTab === 'manpower_career') ? 'text-indigo-600' : 'text-gray-400'}`} />
            <span className={`text-[9px] font-bold truncate w-full text-center ${(activeTab === 'menu' && activeMenuTab === 'manpower_career') ? 'text-indigo-600' : 'text-gray-400'}`}>Manpower</span>
          </button>

          <button onClick={() => handleFooterNav('menu', 'goods')} className="flex flex-col items-center flex-1 min-w-0">
            <Package className={`w-5 h-5 mb-1 transition-colors ${(activeTab === 'menu' && activeMenuTab === 'goods') ? 'text-indigo-600' : 'text-gray-400'}`} />
            <span className={`text-[9px] font-bold truncate w-full text-center ${(activeTab === 'menu' && activeMenuTab === 'goods') ? 'text-indigo-600' : 'text-gray-400'}`}>Goods</span>
          </button>

          <button onClick={() => handleFooterNav('menu', 'services')} className="flex flex-col items-center flex-1 min-w-0">
            <Briefcase className={`w-5 h-5 mb-1 transition-colors ${(activeTab === 'menu' && activeMenuTab === 'services') ? 'text-indigo-600' : 'text-gray-400'}`} />
            <span className={`text-[9px] font-bold truncate w-full text-center ${(activeTab === 'menu' && activeMenuTab === 'services') ? 'text-indigo-600' : 'text-gray-400'}`}>Services</span>
          </button>
          
          <button onClick={() => handleFooterNav('account')} className="flex flex-col items-center flex-1 min-w-0">
            <UserPlus className={`w-5 h-5 mb-1 transition-colors ${['login', 'signup', 'dashboard'].includes(activeTab) ? 'text-indigo-600' : 'text-gray-400'}`} />
            <span className={`text-[9px] font-bold truncate w-full text-center ${['login', 'signup', 'dashboard'].includes(activeTab) ? 'text-indigo-600' : 'text-gray-400'}`}>Account</span>
          </button>

        </div>

      </div>
    </>
  );
}