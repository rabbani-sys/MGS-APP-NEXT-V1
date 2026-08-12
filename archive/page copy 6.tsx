"use client";

import React, { useState, useEffect } from 'react';
import { 
  Home, Menu, UserPlus, Search, ChevronRight, ChevronLeft, 
  Users, Briefcase, Package, MapPin, Globe, Building2, 
  GraduationCap, Plane, FileText, ArrowRight, TrendingUp,
  Landmark
} from 'lucide-react';

const countryData = [
  // 🌏 ASIA (South Asia)
  { name: "India", code: "in", continent: "Asia", subRegion: "South Asia", tags: ["Jobs", "Manpower", "Education", "Services"] },
  { name: "Pakistan", code: "pk", continent: "Asia", subRegion: "South Asia", tags: ["Manpower", "Jobs", "Services"] },
  { name: "Bangladesh", code: "bd", continent: "Asia", subRegion: "South Asia", tags: ["Manpower", "Jobs", "Textiles"] },
  { name: "Nepal", code: "np", continent: "Asia", subRegion: "South Asia", tags: ["Manpower", "Tourism"] },
  { name: "Sri Lanka", code: "lk", continent: "Asia", subRegion: "South Asia", tags: ["Manpower", "Education", "Tourism"] },
  { name: "Bhutan", code: "bt", continent: "Asia", subRegion: "South Asia", tags: ["Tourism", "Agriculture"] },
  { name: "Maldives", code: "mv", continent: "Asia", subRegion: "South Asia", tags: ["Tourism", "Hospitality", "Jobs"] },
  { name: "Afghanistan", code: "af", continent: "Asia", subRegion: "South Asia", tags: ["Agriculture", "Trade"] },
  
  // Southeast Asia
  { name: "Malaysia", code: "my", continent: "Asia", subRegion: "Southeast Asia", tags: ["Jobs", "Education", "Business"] },
  { name: "Singapore", code: "sg", continent: "Asia", subRegion: "Southeast Asia", tags: ["Business", "Jobs", "Finance"] },
  { name: "Indonesia", code: "id", continent: "Asia", subRegion: "Southeast Asia", tags: ["Manpower", "Trade", "Tourism"] },
  { name: "Thailand", code: "th", continent: "Asia", subRegion: "Southeast Asia", tags: ["Tourism", "Business", "Jobs"] },
  { name: "Vietnam", code: "vn", continent: "Asia", subRegion: "Southeast Asia", tags: ["Trade", "Manpower", "Manufacturing"] },
  { name: "Philippines", code: "ph", continent: "Asia", subRegion: "Southeast Asia", tags: ["Manpower", "BPO", "Services"] },
  { name: "Myanmar", code: "mm", continent: "Asia", subRegion: "Southeast Asia", tags: ["Agriculture", "Trade"] },
  { name: "Cambodia", code: "kh", continent: "Asia", subRegion: "Southeast Asia", tags: ["Textiles", "Tourism"] },
  { name: "Laos", code: "la", continent: "Asia", subRegion: "Southeast Asia", tags: ["Energy", "Agriculture"] },
  { name: "Brunei", code: "bn", continent: "Asia", subRegion: "Southeast Asia", tags: ["Energy", "Finance"] },
  { name: "Timor-Leste", code: "tl", continent: "Asia", subRegion: "Southeast Asia", tags: ["Energy", "Agriculture"] },

  // East Asia
  { name: "China", code: "cn", continent: "Asia", subRegion: "East Asia", tags: ["Trade", "Manufacturing", "Business", "Goods"] },
  { name: "Japan", code: "jp", continent: "Asia", subRegion: "East Asia", tags: ["Jobs", "Technology", "Education"] },
  { name: "South Korea", code: "kr", continent: "Asia", subRegion: "East Asia", tags: ["Jobs", "Education", "Technology"] },
  { name: "North Korea", code: "kp", continent: "Asia", subRegion: "East Asia", tags: ["Manufacturing"] },
  { name: "Mongolia", code: "mn", continent: "Asia", subRegion: "East Asia", tags: ["Mining", "Agriculture"] },
  { name: "Taiwan", code: "tw", continent: "Asia", subRegion: "East Asia", tags: ["Technology", "Trade", "Business"] },

  // Central Asia
  { name: "Kazakhstan", code: "kz", continent: "Asia", subRegion: "Central Asia", tags: ["Trade", "Energy", "Business"] },
  { name: "Uzbekistan", code: "uz", continent: "Asia", subRegion: "Central Asia", tags: ["Agriculture", "Mining"] },
  { name: "Turkmenistan", code: "tm", continent: "Asia", subRegion: "Central Asia", tags: ["Energy", "Trade"] },
  { name: "Kyrgyzstan", code: "kg", continent: "Asia", subRegion: "Central Asia", tags: ["Agriculture", "Trade"] },
  { name: "Tajikistan", code: "tj", continent: "Asia", subRegion: "Central Asia", tags: ["Agriculture", "Manpower"] },

  // West Asia / Middle East
  { name: "UAE", code: "ae", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Jobs", "Business", "Trade", "Real Estate"] },
  { name: "Saudi Arabia", code: "sa", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Jobs", "Manpower", "Business", "Construction"] },
  { name: "Qatar", code: "qa", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Jobs", "Construction", "Finance"] },
  { name: "Kuwait", code: "kw", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Jobs", "Manpower", "Energy"] },
  { name: "Oman", code: "om", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Jobs", "Business", "Tourism"] },
  { name: "Bahrain", code: "bh", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Jobs", "Finance", "Business"] },
  { name: "Yemen", code: "ye", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Agriculture", "Trade"] },
  { name: "Iraq", code: "iq", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Energy", "Construction"] },
  { name: "Iran", code: "ir", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Energy", "Manufacturing"] },
  { name: "Jordan", code: "jo", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Tourism", "Services", "Manpower"] },
  { name: "Lebanon", code: "lb", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Finance", "Services", "Trade"] },
  { name: "Israel", code: "il", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Technology", "Business", "Jobs"] },
  { name: "Palestine", code: "ps", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Agriculture", "Trade"] },
  { name: "Syria", code: "sy", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Agriculture", "Trade"] },
  { name: "Türkiye", code: "tr", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Trade", "Tourism", "Real Estate"] },
  { name: "Armenia", code: "am", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Technology", "Tourism"] },
  { name: "Azerbaijan", code: "az", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Energy", "Trade"] },
  { name: "Georgia", code: "ge", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Tourism", "Real Estate"] },
  { name: "Cyprus", code: "cy", continent: "Asia", subRegion: "West Asia / Middle East", tags: ["Tourism", "Finance", "Real Estate"] },

  // 🌍 EUROPE (Western Europe)
  { name: "United Kingdom", code: "gb", continent: "Europe", subRegion: "Western Europe", tags: ["Jobs", "Education", "Healthcare"] },
  { name: "Ireland", code: "ie", continent: "Europe", subRegion: "Western Europe", tags: ["Jobs", "Technology", "Education"] },
  { name: "France", code: "fr", continent: "Europe", subRegion: "Western Europe", tags: ["Education", "Business", "Tourism"] },
  { name: "Germany", code: "de", continent: "Europe", subRegion: "Western Europe", tags: ["Jobs", "Education", "Engineering", "Blue Card"] },
  { name: "Belgium", code: "be", continent: "Europe", subRegion: "Western Europe", tags: ["Business", "Jobs", "Trade"] },
  { name: "Netherlands", code: "nl", continent: "Europe", subRegion: "Western Europe", tags: ["Business", "Jobs", "Agriculture"] },
  { name: "Luxembourg", code: "lu", continent: "Europe", subRegion: "Western Europe", tags: ["Finance", "Business", "Jobs"] },
  { name: "Switzerland", code: "ch", continent: "Europe", subRegion: "Western Europe", tags: ["Finance", "Jobs", "Business"] },
  { name: "Austria", code: "at", continent: "Europe", subRegion: "Western Europe", tags: ["Tourism", "Business", "Jobs"] },
  { name: "Monaco", code: "mc", continent: "Europe", subRegion: "Western Europe", tags: ["Finance", "Tourism", "Real Estate"] },
  { name: "Liechtenstein", code: "li", continent: "Europe", subRegion: "Western Europe", tags: ["Finance", "Business"] },

  // Northern Europe
  { name: "Denmark", code: "dk", continent: "Europe", subRegion: "Northern Europe", tags: ["Business", "Jobs", "Education"] },
  { name: "Sweden", code: "se", continent: "Europe", subRegion: "Northern Europe", tags: ["Jobs", "Education", "Technology"] },
  { name: "Norway", code: "no", continent: "Europe", subRegion: "Northern Europe", tags: ["Energy", "Jobs", "Business"] },
  { name: "Finland", code: "fi", continent: "Europe", subRegion: "Northern Europe", tags: ["Technology", "Education", "Jobs"] },
  { name: "Iceland", code: "is", continent: "Europe", subRegion: "Northern Europe", tags: ["Tourism", "Energy"] },
  { name: "Estonia", code: "ee", continent: "Europe", subRegion: "Northern Europe", tags: ["Technology", "Digital Nomad", "Business"] },
  { name: "Latvia", code: "lv", continent: "Europe", subRegion: "Northern Europe", tags: ["Trade", "Logistics"] },
  { name: "Lithuania", code: "lt", continent: "Europe", subRegion: "Northern Europe", tags: ["Trade", "Technology"] },

  // Southern Europe
  { name: "Italy", code: "it", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism", "Business", "Trade"] },
  { name: "Spain", code: "es", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism", "Education", "Jobs"] },
  { name: "Portugal", code: "pt", continent: "Europe", subRegion: "Southern Europe", tags: ["Golden Visa", "Real Estate", "Jobs"] },
  { name: "Greece", code: "gr", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism", "Real Estate", "Golden Visa"] },
  { name: "Malta", code: "mt", continent: "Europe", subRegion: "Southern Europe", tags: ["Finance", "Jobs", "Tourism"] },
  { name: "Croatia", code: "hr", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism", "Real Estate"] },
  { name: "Slovenia", code: "si", continent: "Europe", subRegion: "Southern Europe", tags: ["Manufacturing", "Tourism"] },
  { name: "Andorra", code: "ad", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism", "Finance"] },
  { name: "San Marino", code: "sm", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism", "Finance"] },
  { name: "Vatican City", code: "va", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism"] },
  { name: "Montenegro", code: "me", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism", "Real Estate"] },
  { name: "Albania", code: "al", continent: "Europe", subRegion: "Southern Europe", tags: ["Tourism", "Manpower"] },
  { name: "North Macedonia", code: "mk", continent: "Europe", subRegion: "Southern Europe", tags: ["Agriculture", "Manufacturing"] },
  { name: "Bosnia & Herzegovina", code: "ba", continent: "Europe", subRegion: "Southern Europe", tags: ["Manufacturing", "Tourism"] },
  { name: "Serbia", code: "rs", continent: "Europe", subRegion: "Southern Europe", tags: ["Agriculture", "IT", "Manufacturing"] },
  { name: "Kosovo", code: "xk", continent: "Europe", subRegion: "Southern Europe", tags: ["Mining", "Agriculture"] },

  // Eastern Europe
  { name: "Poland", code: "pl", continent: "Europe", subRegion: "Eastern Europe", tags: ["Jobs", "Manpower", "Education"] },
  { name: "Romania", code: "ro", continent: "Europe", subRegion: "Eastern Europe", tags: ["Jobs", "IT", "Agriculture"] },
  { name: "Bulgaria", code: "bg", continent: "Europe", subRegion: "Eastern Europe", tags: ["Tourism", "IT", "Agriculture"] },
  { name: "Hungary", code: "hu", continent: "Europe", subRegion: "Eastern Europe", tags: ["Manufacturing", "Tourism", "IT"] },
  { name: "Czechia", code: "cz", continent: "Europe", subRegion: "Eastern Europe", tags: ["Manufacturing", "IT", "Tourism"] },
  { name: "Slovakia", code: "sk", continent: "Europe", subRegion: "Eastern Europe", tags: ["Manufacturing", "Automotive"] },
  { name: "Ukraine", code: "ua", continent: "Europe", subRegion: "Eastern Europe", tags: ["IT", "Agriculture", "Manpower"] },
  { name: "Moldova", code: "md", continent: "Europe", subRegion: "Eastern Europe", tags: ["Agriculture", "Wine"] },
  { name: "Belarus", code: "by", continent: "Europe", subRegion: "Eastern Europe", tags: ["Manufacturing", "Agriculture"] },
  { name: "Russia", code: "ru", continent: "Europe", subRegion: "Eastern Europe", tags: ["Energy", "Trade", "Manpower"] },

  // 🌍 AFRICA (North Africa)
  { name: "Egypt", code: "eg", continent: "Africa", subRegion: "North Africa", tags: ["Manpower", "Tourism", "Trade"] },
  { name: "Morocco", code: "ma", continent: "Africa", subRegion: "North Africa", tags: ["Tourism", "Trade", "Manpower"] },
  { name: "Algeria", code: "dz", continent: "Africa", subRegion: "North Africa", tags: ["Energy", "Trade"] },
  { name: "Tunisia", code: "tn", continent: "Africa", subRegion: "North Africa", tags: ["Tourism", "Manufacturing"] },
  { name: "Libya", code: "ly", continent: "Africa", subRegion: "North Africa", tags: ["Energy", "Construction"] },
  { name: "Sudan", code: "sd", continent: "Africa", subRegion: "North Africa", tags: ["Agriculture", "Mining"] },
  
  // West Africa
  { name: "Nigeria", code: "ng", continent: "Africa", subRegion: "West Africa", tags: ["Business", "Energy", "Trade"] },
  { name: "Ghana", code: "gh", continent: "Africa", subRegion: "West Africa", tags: ["Trade", "Business", "Mining"] },
  { name: "Senegal", code: "sn", continent: "Africa", subRegion: "West Africa", tags: ["Agriculture", "Tourism"] },
  { name: "Côte d'Ivoire", code: "ci", continent: "Africa", subRegion: "West Africa", tags: ["Agriculture", "Trade"] },
  { name: "Gambia", code: "gm", continent: "Africa", subRegion: "West Africa", tags: ["Tourism", "Agriculture"] },
  { name: "Guinea", code: "gn", continent: "Africa", subRegion: "West Africa", tags: ["Mining", "Agriculture"] },
  { name: "Guinea-Bissau", code: "gw", continent: "Africa", subRegion: "West Africa", tags: ["Agriculture"] },
  { name: "Sierra Leone", code: "sl", continent: "Africa", subRegion: "West Africa", tags: ["Mining", "Agriculture"] },
  { name: "Liberia", code: "lr", continent: "Africa", subRegion: "West Africa", tags: ["Mining", "Shipping"] },
  { name: "Mali", code: "ml", continent: "Africa", subRegion: "West Africa", tags: ["Mining", "Agriculture"] },
  { name: "Burkina Faso", code: "bf", continent: "Africa", subRegion: "West Africa", tags: ["Mining", "Agriculture"] },
  { name: "Niger", code: "ne", continent: "Africa", subRegion: "West Africa", tags: ["Mining", "Agriculture"] },
  { name: "Benin", code: "bj", continent: "Africa", subRegion: "West Africa", tags: ["Agriculture", "Trade"] },
  { name: "Togo", code: "tg", continent: "Africa", subRegion: "West Africa", tags: ["Agriculture", "Trade"] },
  { name: "Cabo Verde", code: "cv", continent: "Africa", subRegion: "West Africa", tags: ["Tourism", "Services"] },
  { name: "Mauritania", code: "mr", continent: "Africa", subRegion: "West Africa", tags: ["Mining", "Fishing"] },

  // East Africa
  { name: "Kenya", code: "ke", continent: "Africa", subRegion: "East Africa", tags: ["Technology", "Tourism", "Trade"] },
  { name: "Uganda", code: "ug", continent: "Africa", subRegion: "East Africa", tags: ["Agriculture", "Tourism"] },
  { name: "Tanzania", code: "tz", continent: "Africa", subRegion: "East Africa", tags: ["Tourism", "Mining", "Trade"] },
  { name: "Rwanda", code: "rw", continent: "Africa", subRegion: "East Africa", tags: ["Technology", "Tourism", "Business"] },
  { name: "Burundi", code: "bi", continent: "Africa", subRegion: "East Africa", tags: ["Agriculture", "Mining"] },
  { name: "Ethiopia", code: "et", continent: "Africa", subRegion: "East Africa", tags: ["Agriculture", "Manufacturing", "Aviation"] },
  { name: "Eritrea", code: "er", continent: "Africa", subRegion: "East Africa", tags: ["Mining", "Agriculture"] },
  { name: "Djibouti", code: "dj", continent: "Africa", subRegion: "East Africa", tags: ["Logistics", "Trade"] },
  { name: "Somalia", code: "so", continent: "Africa", subRegion: "East Africa", tags: ["Agriculture", "Livestock"] },
  { name: "South Sudan", code: "ss", continent: "Africa", subRegion: "East Africa", tags: ["Energy", "Agriculture"] },
  { name: "Seychelles", code: "sc", continent: "Africa", subRegion: "East Africa", tags: ["Tourism", "Finance"] },
  { name: "Mauritius", code: "mu", continent: "Africa", subRegion: "East Africa", tags: ["Finance", "Tourism", "Textiles"] },
  { name: "Madagascar", code: "mg", continent: "Africa", subRegion: "East Africa", tags: ["Agriculture", "Mining", "Tourism"] },
  { name: "Comoros", code: "km", continent: "Africa", subRegion: "East Africa", tags: ["Agriculture", "Tourism"] },

  // Central Africa
  { name: "DR Congo", code: "cd", continent: "Africa", subRegion: "Central Africa", tags: ["Mining", "Energy"] },
  { name: "Republic of the Congo", code: "cg", continent: "Africa", subRegion: "Central Africa", tags: ["Energy", "Forestry"] },
  { name: "Cameroon", code: "cm", continent: "Africa", subRegion: "Central Africa", tags: ["Agriculture", "Energy"] },
  { name: "Central African Republic", code: "cf", continent: "Africa", subRegion: "Central Africa", tags: ["Mining", "Agriculture"] },
  { name: "Chad", code: "td", continent: "Africa", subRegion: "Central Africa", tags: ["Energy", "Agriculture"] },
  { name: "Gabon", code: "ga", continent: "Africa", subRegion: "Central Africa", tags: ["Energy", "Mining"] },
  { name: "Equatorial Guinea", code: "gq", continent: "Africa", subRegion: "Central Africa", tags: ["Energy", "Forestry"] },
  { name: "São Tomé & Príncipe", code: "st", continent: "Africa", subRegion: "Central Africa", tags: ["Agriculture", "Tourism"] },
  { name: "Angola", code: "ao", continent: "Africa", subRegion: "Central Africa", tags: ["Energy", "Mining", "Construction"] },

  // Southern Africa
  { name: "South Africa", code: "za", continent: "Africa", subRegion: "Southern Africa", tags: ["Business", "Mining", "Jobs"] },
  { name: "Namibia", code: "na", continent: "Africa", subRegion: "Southern Africa", tags: ["Mining", "Tourism"] },
  { name: "Botswana", code: "bw", continent: "Africa", subRegion: "Southern Africa", tags: ["Mining", "Tourism"] },
  { name: "Zambia", code: "zm", continent: "Africa", subRegion: "Southern Africa", tags: ["Mining", "Agriculture"] },
  { name: "Zimbabwe", code: "zw", continent: "Africa", subRegion: "Southern Africa", tags: ["Mining", "Agriculture"] },
  { name: "Mozambique", code: "mz", continent: "Africa", subRegion: "Southern Africa", tags: ["Energy", "Agriculture"] },
  { name: "Malawi", code: "mw", continent: "Africa", subRegion: "Southern Africa", tags: ["Agriculture", "Tourism"] },
  { name: "Lesotho", code: "ls", continent: "Africa", subRegion: "Southern Africa", tags: ["Textiles", "Water"] },
  { name: "Eswatini", code: "sz", continent: "Africa", subRegion: "Southern Africa", tags: ["Agriculture", "Manufacturing"] },

  // 🌎 NORTH AMERICA
  { name: "USA", code: "us", continent: "Americas", subRegion: "North America", tags: ["Jobs", "Education", "Business", "Tech"] },
  { name: "Canada", code: "ca", continent: "Americas", subRegion: "North America", tags: ["PR", "Education", "Jobs", "Healthcare"] },
  { name: "Mexico", code: "mx", continent: "Americas", subRegion: "North America", tags: ["Manufacturing", "Trade", "Tourism"] },
  { name: "Guatemala", code: "gt", continent: "Americas", subRegion: "North America", tags: ["Agriculture", "Textiles"] },
  { name: "Belize", code: "bz", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Agriculture"] },
  { name: "Honduras", code: "hn", continent: "Americas", subRegion: "North America", tags: ["Manufacturing", "Agriculture"] },
  { name: "El Salvador", code: "sv", continent: "Americas", subRegion: "North America", tags: ["Remittances", "Manufacturing"] },
  { name: "Nicaragua", code: "ni", continent: "Americas", subRegion: "North America", tags: ["Agriculture", "Manufacturing"] },
  { name: "Costa Rica", code: "cr", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Technology", "Agriculture"] },
  { name: "Panama", code: "pa", continent: "Americas", subRegion: "North America", tags: ["Logistics", "Finance", "Trade"] },
  { name: "Cuba", code: "cu", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Healthcare"] },
  { name: "Jamaica", code: "jm", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Mining"] },
  { name: "Haiti", code: "ht", continent: "Americas", subRegion: "North America", tags: ["Agriculture", "Textiles"] },
  { name: "Dominican Republic", code: "do", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Manufacturing"] },
  { name: "Bahamas", code: "bs", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Finance"] },
  { name: "Barbados", code: "bb", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Finance"] },
  { name: "Trinidad & Tobago", code: "tt", continent: "Americas", subRegion: "North America", tags: ["Energy", "Manufacturing"] },
  { name: "Antigua & Barbuda", code: "ag", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Finance"] },
  { name: "Dominica", code: "dm", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Agriculture"] },
  { name: "Grenada", code: "gd", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Agriculture"] },
  { name: "Saint Kitts & Nevis", code: "kn", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Citizenship"] },
  { name: "Saint Lucia", code: "lc", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Agriculture"] },
  { name: "Saint Vincent & Grenadines", code: "vc", continent: "Americas", subRegion: "North America", tags: ["Tourism", "Agriculture"] },

  // 🌎 SOUTH AMERICA
  { name: "Brazil", code: "br", continent: "Americas", subRegion: "South America", tags: ["Agriculture", "Business", "Trade"] },
  { name: "Argentina", code: "ar", continent: "Americas", subRegion: "South America", tags: ["Agriculture", "Technology", "Tourism"] },
  { name: "Chile", code: "cl", continent: "Americas", subRegion: "South America", tags: ["Mining", "Agriculture", "Business"] },
  { name: "Colombia", code: "co", continent: "Americas", subRegion: "South America", tags: ["BPO", "Tourism", "Trade"] },
  { name: "Peru", code: "pe", continent: "Americas", subRegion: "South America", tags: ["Mining", "Tourism", "Agriculture"] },
  { name: "Ecuador", code: "ec", continent: "Americas", subRegion: "South America", tags: ["Energy", "Agriculture"] },
  { name: "Bolivia", code: "bo", continent: "Americas", subRegion: "South America", tags: ["Mining", "Energy"] },
  { name: "Paraguay", code: "py", continent: "Americas", subRegion: "South America", tags: ["Agriculture", "Energy"] },
  { name: "Uruguay", code: "uy", continent: "Americas", subRegion: "South America", tags: ["Agriculture", "Technology"] },
  { name: "Venezuela", code: "ve", continent: "Americas", subRegion: "South America", tags: ["Energy", "Mining"] },
  { name: "Guyana", code: "gy", continent: "Americas", subRegion: "South America", tags: ["Energy", "Mining"] },
  { name: "Suriname", code: "sr", continent: "Americas", subRegion: "South America", tags: ["Mining", "Agriculture"] },

  // 🌊 OCEANIA
  { name: "Australia", code: "au", continent: "Oceania", subRegion: "Australia & New Zealand", tags: ["PR", "Education", "Jobs", "Mining"] },
  { name: "New Zealand", code: "nz", continent: "Oceania", subRegion: "Australia & New Zealand", tags: ["Jobs", "Education", "Agriculture"] },
  { name: "Fiji", code: "fj", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Tourism", "Agriculture"] },
  { name: "Papua New Guinea", code: "pg", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Mining", "Agriculture"] },
  { name: "Samoa", code: "ws", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Agriculture", "Tourism"] },
  { name: "Tonga", code: "to", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Agriculture", "Tourism"] },
  { name: "Vanuatu", code: "vu", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Tourism", "Agriculture"] },
  { name: "Solomon Islands", code: "sb", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Agriculture", "Logging"] },
  { name: "Kiribati", code: "ki", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Fishing", "Tourism"] },
  { name: "Micronesia", code: "fm", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Fishing", "Tourism"] },
  { name: "Marshall Islands", code: "mh", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Fishing", "Maritime"] },
  { name: "Palau", code: "pw", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Tourism", "Fishing"] },
  { name: "Nauru", code: "nr", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Mining", "Phosphate"] },
  { name: "Tuvalu", code: "tv", continent: "Oceania", subRegion: "Pacific Islands", tags: ["Fishing", "Tourism"] }
];

const countryMarketplaceServices = [
  {
    title: "WORK & MANPOWER", icon: Users, color: "text-blue-600", bg: "bg-blue-50",
    services: ["Jobs", "Employers", "Manpower", "Recruitment", "Placement", "Staffing", "Employer Requirements", "Candidate Search", "Workforce Outsourcing"]
  },
  {
    title: "EDUCATION", icon: GraduationCap, color: "text-indigo-600", bg: "bg-indigo-50",
    services: ["Study Abroad", "Universities", "Colleges", "Admissions", "Courses", "Vocational Training", "Language Training", "Professional Training", "Scholarships"]
  },
  {
    title: "VISA & MOBILITY", icon: Plane, color: "text-sky-600", bg: "bg-sky-50",
    services: ["Visit / Tourist", "Business", "Student / Study", "Work", "Skilled Worker", "Family / Dependent", "Transit", "Residence", "Long-Term Residence", "Other Immigration Routes"]
  },
  {
    title: "RESIDENCY", icon: Home, color: "text-teal-600", bg: "bg-teal-50",
    services: ["Temporary Residence", "Long-Term Residence", "Permanent Residence"]
  },
  {
    title: "CITIZENSHIP", icon: Landmark, color: "text-emerald-600", bg: "bg-emerald-50",
    services: ["Citizenship Information", "Naturalization", "Family-Based Routes", "Other Legal Routes"]
  },
  {
    title: "RELOCATION", icon: MapPin, color: "text-orange-600", bg: "bg-orange-50",
    services: ["Accommodation", "Transportation", "Local Orientation", "Settlement Assistance", "Local Services", "Moving Services"]
  },
  {
    title: "BUSINESS", icon: Building2, color: "text-purple-600", bg: "bg-purple-50",
    services: ["Business Setup", "Company Services", "B2B Marketplace", "Suppliers", "Procurement", "Trade", "Import/Export", "Business Consulting"]
  },
  {
    title: "GOODS", icon: Package, color: "text-amber-600", bg: "bg-amber-50",
    services: ["Consumer Products", "Industrial Products", "Machinery", "Workforce Equipment", "PPE", "Wholesale", "Suppliers", "Manufacturers", "B2B Purchasing"]
  },
  {
    title: "SERVICES", icon: Briefcase, color: "text-rose-600", bg: "bg-rose-50",
    services: ["Professional Services", "Legal", "Accounting", "HR", "IT", "Marketing", "Design", "Consulting", "Local Services", "Digital Services"]
  }
];

const menuTabs = [
  { id: 'countries_explorer', label: 'Countries', icon: Globe },
  { id: 'manpower_career', label: 'Manpower', icon: Users },
  { id: 'goods', label: 'Goods', icon: Package },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'business', label: 'Business', icon: Building2 },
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

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState('menu');
  const [activeMenuTab, setActiveMenuTab] = useState('countries_explorer');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const continents = ['All', 'Asia', 'Middle East', 'Europe', 'Africa', 'Americas', 'Oceania'];
  
  const [tabStartIndex, setTabStartIndex] = useState(0);
  const visibleTabsCount = 3;

  const [currentBanner, setCurrentBanner] = useState(0);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const manifest = {
      name: "Global Marketplace App",
      short_name: "Marketplace",
      description: "Explore global opportunities, jobs, and services.",
      start_url: "/",
      display: "standalone",
      background_color: "#f9fafb",
      theme_color: "#ffffff",
      icons: [{ src: "https://cdn-icons-png.flaticon.com/512/3176/3176366.png", sizes: "512x512", type: "image/png" }]
    };
    const stringManifest = JSON.stringify(manifest);
    const blob = new Blob([stringManifest], {type: 'application/json'});
    const manifestURL = URL.createObjectURL(blob);
    
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = manifestURL;
    document.head.appendChild(link);

    if ('serviceWorker' in navigator) {
      const swCode = `
        self.addEventListener('install', (e) => { e.waitUntil(self.skipWaiting()); });
        self.addEventListener('fetch', (e) => { e.respondWith(fetch(e.request).catch(() => new Response('Offline'))); });
      `;
      const swBlob = new Blob([swCode], {type: 'application/javascript'});
      const swUrl = URL.createObjectURL(swBlob);
      navigator.serviceWorker.register(swUrl).catch(err => console.log('SW registration failed:', err));
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    });

    return () => {
      document.head.removeChild(link);
      URL.revokeObjectURL(manifestURL);
    };
  }, []);

  useEffect(() => {
    if (activeMenuTab === 'manpower_career') {
      const interval = setInterval(() => {
        setCurrentBanner((prev) => (prev + 1) % manpowerBanners.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [activeMenuTab]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setShowInstallPrompt(false);
      }
    }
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

  const filteredCountries = countryData.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedContinent === 'All') return matchesSearch;
    if (selectedContinent === 'Middle East') return matchesSearch && c.subRegion === 'West Asia / Middle East';
    if (selectedContinent === 'Americas') return matchesSearch && c.continent === 'Americas';
    return matchesSearch && c.continent === selectedContinent;
  });

  const handleFooterNav = (mainTab: string, subTab?: string) => {
    setActiveTab(mainTab);
    if (subTab) {
      setActiveMenuTab(subTab);
      const tabIndex = menuTabs.findIndex(t => t.id === subTab);
      if (tabIndex !== -1) {
        if (tabIndex < tabStartIndex) setTabStartIndex(tabIndex);
        else if (tabIndex >= tabStartIndex + visibleTabsCount) {
          setTabStartIndex(Math.min(tabIndex - visibleTabsCount + 1, menuTabs.length - visibleTabsCount));
        }
      }
    }
  };

  return (
    <>
      <div dangerouslySetInnerHTML={{__html: `
        <style>
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          
          .cta-btn-hover {
             position: relative;
             overflow: hidden;
             z-index: 1;
             transition: all 0.3s ease;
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
          .cta-btn-hover:active { transform: scale(0.97); }
          
          .glass-header {
             background: rgba(255, 255, 255, 0.85);
             backdrop-filter: blur(12px);
             -webkit-backdrop-filter: blur(12px);
          }

          .pb-safe { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
          .pt-safe { padding-top: max(12px, env(safe-area-inset-top)); }
        </style>
      `}} />

      {}
      <div className="flex flex-col h-[100dvh] w-full max-w-md mx-auto bg-gray-50 relative overflow-hidden sm:shadow-2xl">
        
        {activeTab !== 'menu' && (
          <div className="flex-1 overflow-y-auto scrollbar-hide pb-20">
             <div className="flex flex-col items-center justify-center min-h-full p-6 text-center">
                {activeTab === 'home' && (
                  <>
                    <div className="w-20 h-20 bg-blue-100 rounded-3xl flex items-center justify-center mb-6 shadow-sm">
                      <Home className="w-10 h-10 text-blue-600" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">Welcome Home</h1>
                    <p className="text-gray-500 text-sm mb-8 max-w-[250px]">Your personal dashboard for global opportunities.</p>
                  </>
                )}
                {activeTab === 'account' && (
                  <>
                    <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center mb-6 shadow-sm">
                      <UserPlus className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">My Profile</h1>
                    <p className="text-gray-500 text-sm mb-8 max-w-[250px]">Manage your applications and account settings.</p>
                  </>
                )}

                {showInstallPrompt && (
                   <button onClick={handleInstallClick} className="cta-btn-hover w-full max-w-[280px] bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl py-4 font-bold shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2">
                     <TrendingUp className="w-5 h-5" />
                     Install App to Home Screen
                   </button>
                )}
             </div>
          </div>
        )}

        {}
        {activeTab === 'menu' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden relative">
            <div className="pt-safe pb-3 px-4 bg-white shrink-0 z-20 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] pt-6">
               <div className="flex items-center gap-3 mb-4">
                 <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
                   <Globe className="w-5 h-5 text-white" />
                 </div>
                 <div className="flex-1">
                   <h2 className="text-lg font-extrabold text-gray-900 leading-tight">Global Market</h2>
                   <p className="text-xs text-gray-500 font-medium">Explore Worldwide</p>
                 </div>
               </div>

               <div className="relative">
                 <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                 <input 
                   type="text" 
                   placeholder="Search countries, jobs, services..." 
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-400"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
               </div>
            </div>

            {}
            <div className="bg-white px-2 py-3 shrink-0 border-b border-gray-100 flex items-center justify-between gap-1 z-20">
               <button onClick={prevTabs} disabled={tabStartIndex === 0} className={`p-1.5 rounded-full ${tabStartIndex === 0 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}>
                 <ChevronLeft className="w-5 h-5" />
               </button>
               
               <div className="flex-1 flex overflow-hidden gap-2">
                 {menuTabs.slice(tabStartIndex, tabStartIndex + visibleTabsCount).map((tab) => {
                   const isActive = activeMenuTab === tab.id;
                   const Icon = tab.icon;
                   return (
                     <button 
                       key={tab.id}
                       onClick={() => setActiveMenuTab(tab.id)}
                       className={`flex-1 flex flex-col items-center justify-center py-2.5 px-1 rounded-xl transition-all duration-300 relative min-w-0 ${isActive ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border border-indigo-100 shadow-sm' : 'bg-transparent border border-transparent hover:bg-gray-50'}`}
                     >
                       <Icon className={`w-5 h-5 mb-1.5 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`} />
                       <span className={`text-[10px] font-bold tracking-tight truncate w-full text-center ${isActive ? 'text-indigo-900' : 'text-gray-500'}`}>
                         {tab.label}
                       </span>
                     </button>
                   );
                 })}
               </div>

               <button onClick={nextTabs} disabled={tabStartIndex + visibleTabsCount >= menuTabs.length} className={`p-1.5 rounded-full ${tabStartIndex + visibleTabsCount >= menuTabs.length ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}>
                 <ChevronRight className="w-5 h-5" />
               </button>
            </div>

            {}
            <div className="flex-1 overflow-y-auto scrollbar-hide bg-gray-50 pb-24 relative content-start">
              
              {/* Countries Explorer Grid */}
              {activeMenuTab === 'countries_explorer' && (
                <>
                  <div className="sticky top-0 z-30 glass-header border-b border-gray-100 shadow-[0_4px_15px_-10px_rgba(0,0,0,0.1)] px-4 py-3 shrink-0 flex items-center gap-2 overflow-x-auto scrollbar-hide">
                    {continents.map(continent => (
                      <button 
                        key={continent}
                        onClick={() => setSelectedContinent(continent)}
                        className={`cta-btn-hover whitespace-nowrap px-4 py-2 rounded-xl text-[11px] font-bold transition-all border ${selectedContinent === continent ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-indigo-200 text-indigo-700 shadow-sm' : 'bg-white border-gray-200 text-gray-600'}`}
                      >
                        {continent}
                      </button>
                    ))}
                  </div>

                  <div className="p-4 grid grid-cols-3 gap-2.5">
                    {filteredCountries.map((country, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => setSelectedCountry(country)} 
                        className="bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.03)] border-b-[4px] border border-gray-100 border-b-gray-200 p-2.5 flex flex-col items-center justify-start cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden min-w-0"
                      >
                        <div className="flex flex-col items-center mb-1.5 w-full">
                          <div className="w-12 h-12 rounded-full overflow-hidden shadow-inner border border-gray-100 relative shrink-0 mb-2">
                            <img src={`https://flagcdn.com/w160/${country.code.toLowerCase()}.png`} alt={country.name} className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 shadow-[inset_0_4px_8px_rgba(255,255,255,0.4),inset_0_-4px_8px_rgba(0,0,0,0.2)] rounded-full z-10 pointer-events-none"></div>
                          </div>
                          
                          <h3 className="font-extrabold text-gray-900 text-[10px] uppercase text-center leading-tight line-clamp-2 min-h-[24px] flex items-center justify-center w-full break-words px-0.5">
                            {country.name}
                          </h3>
                        </div>
                        
                        <div className="flex justify-center w-full mt-auto">
                          <span className="bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 border border-indigo-100 text-[8px] font-bold px-1.5 py-0.5 rounded-md truncate max-w-full">
                            {country.tags[0]}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {}
              {activeMenuTab === 'manpower_career' && (
                <div className="p-4 flex flex-col gap-4">
                   <div className="relative w-full h-48 rounded-2xl overflow-hidden shadow-lg group">
                      {manpowerBanners.map((banner, idx) => (
                        <div 
                          key={idx}
                          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${idx === currentBanner ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                        >
                          <img src={banner.bg} alt={banner.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>
                          
                          <div className="absolute top-3 left-3 bg-red-600 text-white text-[9px] font-black px-2 py-1 rounded shadow-sm tracking-wider">
                            {banner.label}
                          </div>
                          
                          <div className="absolute bottom-4 left-4 right-4">
                             <h2 className="text-white text-lg font-extrabold leading-tight mb-1">{banner.title}</h2>
                             <p className="text-gray-200 text-xs font-medium mb-3">{banner.desc}</p>
                             <button className="cta-btn-hover bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1 w-fit">
                               Apply Now <ArrowRight className="w-3 h-3" />
                             </button>
                          </div>
                        </div>
                      ))}
                      
                      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 z-20">
                        {manpowerBanners.map((_, idx) => (
                          <div key={idx} className={`h-1 rounded-full transition-all duration-300 ${idx === currentBanner ? 'w-4 bg-white' : 'w-1.5 bg-white/40'}`}></div>
                        ))}
                      </div>
                   </div>

                   <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm mt-2">
                     <Users className="w-12 h-12 text-blue-200 mx-auto mb-3" />
                     <h3 className="font-bold text-gray-800 mb-1">Manpower Directory</h3>
                     <p className="text-xs text-gray-500">Browse workforce options globally.</p>
                   </div>
                </div>
              )}

              {/* Other Placeholders */}
              {(activeMenuTab === 'goods' || activeMenuTab === 'services' || activeMenuTab === 'business') && (
                <div className="flex flex-col items-center justify-center pt-20 px-6 text-center">
                   <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                     <FileText className="w-8 h-8 text-gray-400" />
                   </div>
                   <h3 className="font-bold text-gray-800 text-lg mb-2">{activeMenuTab.toUpperCase()}</h3>
                   <p className="text-sm text-gray-500">Premium marketplace features for this category are being updated.</p>
                </div>
              )}

            </div>
          </div>
        )}

        {}
        {selectedCountry && (
          <div className="absolute inset-0 bg-gray-50 z-50 flex flex-col h-[100dvh]">
            <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center gap-3 shrink-0 pt-safe pt-4">
              <button onClick={() => setSelectedCountry(null)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors">
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm border border-gray-100 relative shrink-0">
                  <img src={`https://flagcdn.com/w80/${selectedCountry.code.toLowerCase()}.png`} alt={selectedCountry.name} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 shadow-[inset_0_4px_8px_rgba(255,255,255,0.4),inset_0_-4px_8px_rgba(0,0,0,0.2)] rounded-full z-10 pointer-events-none"></div>
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-gray-900 leading-tight uppercase">{selectedCountry.name}</h2>
                  <p className="text-[10px] text-gray-500 font-medium">{selectedCountry.subRegion}</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-1">Opportunity Hub</h3>
              
              <div className="flex flex-col gap-3">
                {countryMarketplaceServices.map((section, idx) => {
                  const SectionIcon = section.icon;
                  return (
                    <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm relative overflow-hidden group">
                      <div className="flex items-center gap-3 mb-3 relative z-10">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${section.bg}`}>
                          <SectionIcon className={`w-5 h-5 ${section.color}`} />
                        </div>
                        <h4 className="font-bold text-gray-900 text-sm">{section.title}</h4>
                      </div>
                      
                      <div className="flex flex-wrap gap-1.5 relative z-10">
                        {section.services.map((service, sIdx) => (
                          <span key={sIdx} className="bg-gray-50 text-gray-600 border border-gray-100 text-[10px] font-semibold px-2.5 py-1 rounded-lg">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white border-t border-gray-100 p-4 shrink-0 pb-safe shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
              <button className="cta-btn-hover w-full bg-transparent border-2 border-indigo-600 text-indigo-700 rounded-2xl py-4 font-bold flex items-center justify-center gap-2">
                Explore {selectedCountry.name} Marketplace <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {}
        <div className="bg-white border-t border-gray-100 shadow-[0_-4px_12px_rgba(0,0,0,0.04)] flex justify-between items-center px-1 pt-2 pb-safe shrink-0 relative z-50 h-[70px]">
          
          <button onClick={() => handleFooterNav('home')} className={`flex-1 flex flex-col items-center justify-center h-full transition-colors min-w-0 ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Home className="w-5 h-5 mb-1 shrink-0" />
            <span className="text-[9px] font-bold tracking-tight truncate w-full text-center">Home</span>
          </button>
          
          <button onClick={() => handleFooterNav('menu', 'manpower_career')} className={`flex-1 flex flex-col items-center justify-center h-full transition-colors min-w-0 ${activeTab === 'menu' && activeMenuTab === 'manpower_career' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Users className="w-5 h-5 mb-1 shrink-0" />
            <span className="text-[9px] font-bold tracking-tight truncate w-full text-center">Manpower</span>
          </button>

          <button onClick={() => handleFooterNav('menu', 'goods')} className={`flex-1 flex flex-col items-center justify-center h-full transition-colors min-w-0 ${activeTab === 'menu' && activeMenuTab === 'goods' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Package className="w-5 h-5 mb-1 shrink-0" />
            <span className="text-[9px] font-bold tracking-tight truncate w-full text-center">Goods</span>
          </button>

          <button onClick={() => handleFooterNav('menu', 'services')} className={`flex-1 flex flex-col items-center justify-center h-full transition-colors min-w-0 ${activeTab === 'menu' && activeMenuTab === 'services' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Briefcase className="w-5 h-5 mb-1 shrink-0" />
            <span className="text-[9px] font-bold tracking-tight truncate w-full text-center">Services</span>
          </button>

          <button onClick={() => handleFooterNav('menu', 'countries_explorer')} className={`flex-1 flex flex-col items-center justify-center h-full transition-colors min-w-0 ${activeTab === 'menu' && activeMenuTab === 'countries_explorer' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Menu className="w-5 h-5 mb-1 shrink-0" />
            <span className="text-[9px] font-bold tracking-tight truncate w-full text-center">Menu</span>
          </button>

          <button onClick={() => handleFooterNav('account')} className={`flex-1 flex flex-col items-center justify-center h-full transition-colors min-w-0 ${activeTab === 'account' ? 'text-blue-600' : 'text-gray-400'}`}>
            <UserPlus className="w-5 h-5 mb-1 shrink-0" />
            <span className="text-[9px] font-bold tracking-tight truncate w-full text-center">Account</span>
          </button>

        </div>
      </div>
    </>
  );
}