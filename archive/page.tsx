"use client";
import React, { useState, useEffect } from 'react';
import { 
  Home, Users, Package, Briefcase, Menu, Search, 
  ChevronRight, ChevronDown, GraduationCap, PlaneTakeoff, 
  Globe2, Building2, Store, Handshake, Info, MoreHorizontal,
  Ship, UserPlus, Factory, BriefcaseBusiness, MapPin,
  Globe, Earth, Mic, Sparkles
} from 'lucide-react';

// --- DATA STRUCTURES ---

const manpowerSubMenu = [
  {
    category: "Jobs",
    icon: <Briefcase className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-sky-400 to-sky-600",
    bulletColor: "from-sky-400 to-sky-600",
    items: ["Find Jobs", "Latest Jobs", "International Jobs", "Domestic Jobs", "Remote Jobs", "Contract Jobs", "Featured Jobs"]
  },
  {
    category: "Placement & Recruitment",
    icon: <Users className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-indigo-400 to-indigo-600",
    bulletColor: "from-indigo-400 to-indigo-600",
    items: ["Job Placement", "Overseas Placement", "Recruitment", "Staffing", "Manpower Supply", "Outsourcing", "Recruitment Partners"]
  },
  {
    category: "Manpower",
    icon: <UserPlus className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-blue-500 to-blue-700",
    bulletColor: "from-blue-400 to-blue-600",
    items: ["Skilled Workforce", "Semi-Skilled Workforce", "Unskilled Workforce", "Professional Workforce", "Temporary Workforce", "Contract Workforce"]
  },
  {
    category: "Education",
    icon: <GraduationCap className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-emerald-400 to-emerald-600",
    bulletColor: "from-emerald-400 to-emerald-600",
    items: ["Study Abroad", "Admissions", "Universities", "Colleges", "Courses", "Language Training", "Education Consultancy"]
  },
  {
    category: "Training & Skills",
    icon: <Building2 className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-amber-400 to-amber-600",
    bulletColor: "from-amber-400 to-amber-600",
    items: ["Skill Development", "Vocational Training", "Job-Oriented Courses", "Certifications", "Apprenticeships", "Internships"]
  },
  {
    category: "Global Mobility",
    icon: <PlaneTakeoff className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-violet-500 to-violet-700",
    bulletColor: "from-violet-400 to-violet-600",
    items: ["Work Abroad", "Work Permit", "Visa Assistance", "Immigration", "Relocation", "Documentation", "Attestation", "Travel Assistance"]
  }
];

const goodsSubMenu = [
  {
    category: "Shop",
    icon: <Store className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-orange-500 to-orange-700",
    bulletColor: "from-orange-400 to-orange-600",
    items: ["All Products", "New Arrivals", "Best Sellers", "Deals"]
  },
  {
    category: "Categories",
    icon: <Package className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-amber-500 to-amber-700",
    bulletColor: "from-amber-400 to-amber-600",
    items: ["Electronics", "Fashion", "Home & Kitchen", "Grocery", "Personal Care", "Lifestyle"]
  },
  {
    category: "Business & Industrial",
    icon: <Building2 className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-slate-500 to-slate-700",
    bulletColor: "from-slate-400 to-slate-600",
    items: ["Office Supplies", "IT Equipment", "Machinery", "Tools", "Electrical", "Construction", "Safety & PPE"]
  },
  {
    category: "B2B Trade",
    icon: <Handshake className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-blue-500 to-blue-700",
    bulletColor: "from-blue-400 to-blue-600",
    items: ["Wholesale", "Bulk Orders", "RFQ", "Suppliers", "Manufacturers", "Distributors"]
  },
  {
    category: "Import & Export",
    icon: <Ship className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-cyan-500 to-cyan-700",
    bulletColor: "from-cyan-400 to-cyan-600",
    items: ["Import", "Export", "Global Suppliers", "Global Buyers"]
  },
  {
    category: "Sell on MGS",
    icon: <Factory className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-rose-500 to-rose-700",
    bulletColor: "from-rose-400 to-rose-600",
    items: ["Become a Seller", "Supplier Registration", "Manufacturer Registration", "Seller Dashboard"]
  }
];

const servicesSubMenu = [
  {
    category: "Find Services",
    icon: <Search className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-blue-500 to-blue-700",
    bulletColor: "from-blue-400 to-blue-600",
    items: ["All Services", "Popular Services", "Nearby Services", "Featured Providers"]
  },
  {
    category: "Professional Services",
    icon: <Briefcase className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-indigo-500 to-indigo-700",
    bulletColor: "from-indigo-400 to-indigo-600",
    items: ["Legal", "Accounting", "Consulting", "HR", "IT", "Marketing", "Design"]
  },
  {
    category: "Business Services",
    icon: <Building2 className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-emerald-500 to-emerald-700",
    bulletColor: "from-emerald-400 to-emerald-600",
    items: ["Company Registration", "Business Setup", "Accounting", "Payroll", "HR Outsourcing", "BPO", "Digital Services"]
  },
  {
    category: "Global Services",
    icon: <Globe2 className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-cyan-500 to-cyan-700",
    bulletColor: "from-cyan-400 to-cyan-600",
    items: ["Visa Services", "Immigration", "Travel", "Relocation", "Documentation", "Translation", "Attestation"]
  },
  {
    category: "Local Services",
    icon: <MapPin className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-orange-500 to-orange-700",
    bulletColor: "from-orange-400 to-orange-600",
    items: ["Home Services", "Repair", "Electrical", "Plumbing", "Cleaning", "Maintenance", "Transportation"]
  },
  {
    category: "Offer Your Services",
    icon: <UserPlus className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-violet-400 to-violet-600",
    bulletColor: "from-violet-300 to-violet-600",
    items: ["Become a Provider", "Provider Registration", "Provider Dashboard"]
  }
];

const businessSubMenu = [
  {
    category: "For Employers",
    icon: <Building2 className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-slate-500 to-slate-700",
    bulletColor: "from-slate-400 to-slate-600",
    items: ["Hire Manpower", "Post a Job", "Find Candidates", "Recruitment Solutions", "Employer Dashboard"]
  },
  {
    category: "For Suppliers",
    icon: <Factory className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-orange-500 to-orange-700",
    bulletColor: "from-orange-400 to-orange-600",
    items: ["Sell Products", "Find Buyers", "Receive RFQs", "Supplier Dashboard"]
  },
  {
    category: "For Service Providers",
    icon: <Briefcase className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-emerald-500 to-emerald-700",
    bulletColor: "from-emerald-400 to-emerald-600",
    items: ["List Services", "Find Customers", "Provider Dashboard"]
  },
  {
    category: "For Recruiters",
    icon: <UserPlus className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-indigo-500 to-indigo-700",
    bulletColor: "from-indigo-400 to-indigo-600",
    items: ["Recruiter Registration", "Candidate Sourcing", "Job Requirements", "Recruiter Dashboard"]
  },
  {
    category: "B2B Marketplace",
    icon: <Store className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-purple-500 to-purple-700",
    bulletColor: "from-purple-400 to-purple-600",
    items: ["Buy", "Sell", "RFQ", "Procurement", "Business Directory"]
  }
];

const globalSubMenu = [
  {
    category: "Countries",
    icon: <MapPin className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-cyan-500 to-cyan-700",
    bulletColor: "from-cyan-400 to-cyan-600",
    items: ["India", "Gulf", "Europe", "Asia", "North America", "Oceania"]
  },
  {
    category: "Work Abroad",
    icon: <PlaneTakeoff className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-blue-500 to-blue-700",
    bulletColor: "from-blue-400 to-blue-600",
    items: ["Gulf Jobs", "Europe Jobs", "Asia Jobs", "Other Countries"]
  },
  {
    category: "Study Abroad",
    icon: <GraduationCap className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-emerald-500 to-emerald-700",
    bulletColor: "from-emerald-400 to-emerald-600",
    items: ["Explore Programs", "Admissions", "Scholarships", "Universities"]
  },
  {
    category: "Global Trade",
    icon: <Ship className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-orange-500 to-orange-700",
    bulletColor: "from-orange-400 to-orange-600",
    items: ["Import / Export", "Customs Clearance", "Logistics", "Trade Finance"]
  },
  {
    category: "Global Services",
    icon: <Globe2 className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-violet-500 to-violet-700",
    bulletColor: "from-violet-400 to-violet-600",
    items: ["Visa & Immigration", "Attestation", "Legalization", "Translation"]
  },
  {
    category: "Global Mobility",
    icon: <Users className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-rose-500 to-rose-700",
    bulletColor: "from-rose-400 to-rose-600",
    items: ["Expat Settlement", "Work Permits", "Corporate Relocation", "Mobility Consultation"]
  }
];

// --- COUNTRIES DATA ---
const rawCountriesData = [
  {
    name: "Asia",
    regions: [
      { name: "South Asia", countries: [ {name: "India", flag: "🇮🇳"}, {name: "Pakistan", flag: "🇵🇰"}, {name: "Bangladesh", flag: "🇧🇩"}, {name: "Nepal", flag: "🇳🇵"}, {name: "Sri Lanka", flag: "🇱🇰"}, {name: "Bhutan", flag: "🇧🇹"}, {name: "Maldives", flag: "🇲🇻"}, {name: "Afghanistan", flag: "🇦🇫"} ] },
      { name: "Southeast Asia", countries: [ {name: "Malaysia", flag: "🇲🇾"}, {name: "Singapore", flag: "🇸🇬"}, {name: "Indonesia", flag: "🇮🇩"}, {name: "Thailand", flag: "🇹🇭"}, {name: "Vietnam", flag: "🇻🇳"}, {name: "Philippines", flag: "🇵🇭"}, {name: "Myanmar", flag: "🇲🇲"}, {name: "Cambodia", flag: "🇰🇭"}, {name: "Laos", flag: "🇱🇦"}, {name: "Brunei", flag: "🇧🇳"}, {name: "Timor-Leste", flag: "🇹🇱"} ] },
      { name: "East Asia", countries: [ {name: "China", flag: "🇨🇳"}, {name: "Japan", flag: "🇯🇵"}, {name: "South Korea", flag: "🇰🇷"}, {name: "North Korea", flag: "🇰🇵"}, {name: "Mongolia", flag: "🇲🇳"}, {name: "Taiwan", flag: "🇹🇼"} ] },
      { name: "Central Asia", countries: [ {name: "Kazakhstan", flag: "🇰🇿"}, {name: "Uzbekistan", flag: "🇺🇿"}, {name: "Turkmenistan", flag: "🇹🇲"}, {name: "Kyrgyzstan", flag: "🇰🇬"}, {name: "Tajikistan", flag: "🇹🇯"} ] },
      { name: "West Asia / Middle East", countries: [ {name: "UAE", flag: "🇦🇪"}, {name: "Saudi Arabia", flag: "🇸🇦"}, {name: "Qatar", flag: "🇶🇦"}, {name: "Kuwait", flag: "🇰🇼"}, {name: "Oman", flag: "🇴🇲"}, {name: "Bahrain", flag: "🇧🇭"}, {name: "Yemen", flag: "🇾🇪"}, {name: "Iraq", flag: "🇮🇶"}, {name: "Iran", flag: "🇮🇷"}, {name: "Jordan", flag: "🇯🇴"}, {name: "Lebanon", flag: "🇱🇧"}, {name: "Israel", flag: "🇮🇱"}, {name: "Palestine", flag: "🇵🇸"}, {name: "Syria", flag: "🇸🇾"}, {name: "Türkiye", flag: "🇹🇷"}, {name: "Armenia", flag: "🇦🇲"}, {name: "Azerbaijan", flag: "🇦🇿"}, {name: "Georgia", flag: "🇬🇪"}, {name: "Cyprus", flag: "🇨🇾"} ] }
    ]
  },
  {
    name: "Europe",
    regions: [
      { name: "Western Europe", countries: [ {name: "United Kingdom", flag: "🇬🇧"}, {name: "Ireland", flag: "🇮🇪"}, {name: "France", flag: "🇫🇷"}, {name: "Germany", flag: "🇩🇪"}, {name: "Belgium", flag: "🇧🇪"}, {name: "Netherlands", flag: "🇳🇱"}, {name: "Luxembourg", flag: "🇱🇺"}, {name: "Switzerland", flag: "🇨🇭"}, {name: "Austria", flag: "🇦🇹"}, {name: "Monaco", flag: "🇲🇨"}, {name: "Liechtenstein", flag: "🇱🇮"} ] },
      { name: "Northern Europe", countries: [ {name: "Denmark", flag: "🇩🇰"}, {name: "Sweden", flag: "🇸🇪"}, {name: "Norway", flag: "🇳🇴"}, {name: "Finland", flag: "🇫🇮"}, {name: "Iceland", flag: "🇮🇸"}, {name: "Estonia", flag: "🇪🇪"}, {name: "Latvia", flag: "🇱🇻"}, {name: "Lithuania", flag: "🇱🇹"} ] },
      { name: "Southern Europe", countries: [ {name: "Italy", flag: "🇮🇹"}, {name: "Spain", flag: "🇪🇸"}, {name: "Portugal", flag: "🇵🇹"}, {name: "Greece", flag: "🇬🇷"}, {name: "Malta", flag: "🇲🇹"}, {name: "Croatia", flag: "🇭🇷"}, {name: "Slovenia", flag: "🇸🇮"}, {name: "Andorra", flag: "🇦🇩"}, {name: "San Marino", flag: "🇸🇲"}, {name: "Vatican City", flag: "🇻🇦"}, {name: "Montenegro", flag: "🇲🇪"}, {name: "Albania", flag: "🇦🇱"}, {name: "North Macedonia", flag: "🇲🇰"}, {name: "Bosnia & Herz.", flag: "🇧🇦"}, {name: "Serbia", flag: "🇷🇸"}, {name: "Kosovo", flag: "🇽🇰"} ] },
      { name: "Eastern Europe", countries: [ {name: "Poland", flag: "🇵🇱"}, {name: "Romania", flag: "🇷🇴"}, {name: "Bulgaria", flag: "🇧🇬"}, {name: "Hungary", flag: "🇭🇺"}, {name: "Czechia", flag: "🇨🇿"}, {name: "Slovakia", flag: "🇸🇰"}, {name: "Ukraine", flag: "🇺🇦"}, {name: "Moldova", flag: "🇲🇩"}, {name: "Belarus", flag: "🇧🇾"}, {name: "Russia", flag: "🇷🇺"} ] }
    ]
  },
  {
    name: "Africa",
    regions: [
      { name: "North Africa", countries: [ {name: "Egypt", flag: "🇪🇬"}, {name: "Morocco", flag: "🇲🇦"}, {name: "Algeria", flag: "🇩🇿"}, {name: "Tunisia", flag: "🇹🇳"}, {name: "Libya", flag: "🇱🇾"}, {name: "Sudan", flag: "🇸🇩"} ] },
      { name: "West Africa", countries: [ {name: "Nigeria", flag: "🇳🇬"}, {name: "Ghana", flag: "🇬🇭"}, {name: "Senegal", flag: "🇸🇳"}, {name: "Côte d'Ivoire", flag: "🇨🇮"}, {name: "Gambia", flag: "🇬🇲"}, {name: "Guinea", flag: "🇬🇳"}, {name: "Guinea-Bissau", flag: "🇬🇼"}, {name: "Sierra Leone", flag: "🇸🇱"}, {name: "Liberia", flag: "🇱🇷"}, {name: "Mali", flag: "🇲🇱"}, {name: "Burkina Faso", flag: "🇧🇫"}, {name: "Niger", flag: "🇳🇪"}, {name: "Benin", flag: "🇧🇯"}, {name: "Togo", flag: "🇹🇬"}, {name: "Cabo Verde", flag: "🇨🇻"}, {name: "Mauritania", flag: "🇲🇷"} ] },
      { name: "East Africa", countries: [ {name: "Kenya", flag: "🇰🇪"}, {name: "Uganda", flag: "🇺🇬"}, {name: "Tanzania", flag: "🇹🇿"}, {name: "Rwanda", flag: "🇷🇼"}, {name: "Burundi", flag: "🇧🇮"}, {name: "Ethiopia", flag: "🇪🇹"}, {name: "Eritrea", flag: "🇪🇷"}, {name: "Djibouti", flag: "🇩🇯"}, {name: "Somalia", flag: "🇸🇴"}, {name: "South Sudan", flag: "🇸🇸"}, {name: "Seychelles", flag: "🇸🇨"}, {name: "Mauritius", flag: "🇲🇺"}, {name: "Madagascar", flag: "🇲🇬"}, {name: "Comoros", flag: "🇰🇲"} ] },
      { name: "Central Africa", countries: [ {name: "DR Congo", flag: "🇨🇩"}, {name: "Rep. of the Congo", flag: "🇨🇬"}, {name: "Cameroon", flag: "🇨🇲"}, {name: "Central African Rep.", flag: "🇨🇫"}, {name: "Chad", flag: "🇹🇩"}, {name: "Gabon", flag: "🇬🇦"}, {name: "Equatorial Guinea", flag: "🇬🇶"}, {name: "São Tomé & Príncipe", flag: "🇸🇹"}, {name: "Angola", flag: "🇦🇴"} ] },
      { name: "Southern Africa", countries: [ {name: "South Africa", flag: "🇿🇦"}, {name: "Namibia", flag: "🇳🇦"}, {name: "Botswana", flag: "🇧🇼"}, {name: "Zambia", flag: "🇿🇲"}, {name: "Zimbabwe", flag: "🇿🇼"}, {name: "Mozambique", flag: "🇲🇿"}, {name: "Malawi", flag: "🇲🇼"}, {name: "Lesotho", flag: "🇱🇸"}, {name: "Eswatini", flag: "🇸🇿"} ] }
    ]
  },
  {
    name: "North America",
    regions: [
      { name: "North America", countries: [ {name: "USA", flag: "🇺🇸"}, {name: "Canada", flag: "🇨🇦"}, {name: "Mexico", flag: "🇲🇽"}, {name: "Guatemala", flag: "🇬🇹"}, {name: "Belize", flag: "🇧🇿"}, {name: "Honduras", flag: "🇭🇳"}, {name: "El Salvador", flag: "🇸🇻"}, {name: "Nicaragua", flag: "🇳🇮"}, {name: "Costa Rica", flag: "🇨🇷"}, {name: "Panama", flag: "🇵🇦"}, {name: "Cuba", flag: "🇨🇺"}, {name: "Jamaica", flag: "🇯🇲"}, {name: "Haiti", flag: "🇭🇹"}, {name: "Dominican Republic", flag: "🇩🇴"}, {name: "Bahamas", flag: "🇧🇸"}, {name: "Barbados", flag: "🇧🇧"}, {name: "Trinidad & Tobago", flag: "🇹🇹"}, {name: "Antigua & Barbuda", flag: "🇦🇬"}, {name: "Dominica", flag: "🇩🇲"}, {name: "Grenada", flag: "🇬🇩"}, {name: "Saint Kitts & Nevis", flag: "🇰🇳"}, {name: "Saint Lucia", flag: "🇱🇨"}, {name: "St. Vincent & Grenadines", flag: "🇻🇨"} ] }
    ]
  },
  {
    name: "South America",
    regions: [
      { name: "South America", countries: [ {name: "Brazil", flag: "🇧🇷"}, {name: "Argentina", flag: "🇦🇷"}, {name: "Chile", flag: "🇨🇱"}, {name: "Colombia", flag: "🇨🇴"}, {name: "Peru", flag: "🇵🇪"}, {name: "Ecuador", flag: "🇪🇨"}, {name: "Bolivia", flag: "🇧🇴"}, {name: "Paraguay", flag: "🇵🇾"}, {name: "Uruguay", flag: "🇺🇾"}, {name: "Venezuela", flag: "🇻🇪"}, {name: "Guyana", flag: "🇬🇾"}, {name: "Suriname", flag: "🇸🇷"} ] }
    ]
  },
  {
    name: "Oceania",
    regions: [
      { name: "Australia & New Zealand", countries: [ {name: "Australia", flag: "🇦🇺"}, {name: "New Zealand", flag: "🇳🇿"} ] },
      { name: "Pacific Islands", countries: [ {name: "Fiji", flag: "🇫🇯"}, {name: "Papua New Guinea", flag: "🇵🇬"}, {name: "Samoa", flag: "🇼🇸"}, {name: "Tonga", flag: "🇹🇴"}, {name: "Vanuatu", flag: "🇻🇺"}, {name: "Solomon Islands", flag: "🇸🇧"}, {name: "Kiribati", flag: "🇰🇮"}, {name: "Micronesia", flag: "🇫🇲"}, {name: "Marshall Islands", flag: "🇲🇭"}, {name: "Palau", flag: "🇵🇼"}, {name: "Nauru", flag: "🇳🇷"}, {name: "Tuvalu", flag: "🇹🇻"} ] }
    ]
  }
];

// Helper function to simulate dynamic database stats based on country name
const getCountryStats = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const absHash = Math.abs(hash);
  return {
    jobs: (absHash % 45000) + 1500,
    employers: (absHash % 1500) + 120,
    courses: (absHash % 400) + 20,
    services: (absHash % 2500) + 80
  };
};

// Helper function to dynamically convert flag emoji to ISO country code (e.g., 🇮🇳 -> in)
const getIsoCode = (emoji: string) => {
  try {
    if (!emoji) return 'un';
    const cp1 = emoji.codePointAt(0);
    const cp2 = emoji.codePointAt(2);
    // Check if characters are valid Regional Indicator Symbols
    if (cp1 && cp2 && cp1 >= 0x1F1E6 && cp1 <= 0x1F1FF && cp2 >= 0x1F1E6 && cp2 <= 0x1F1FF) {
        return String.fromCharCode(cp1 - 127397, cp2 - 127397).toLowerCase();
    }
    return 'un';
  } catch (e) {
    return 'un';
  }
};

// --- MAIN APP ---

const menuItems = [
  { id: 'countries_explorer', label: 'COUNTRIES EXPLORER', icon: <Earth className="w-6 h-6 text-white drop-shadow-md" />, color: "from-teal-500 to-teal-700", hasMegaMenu: true },
  { id: 'home', label: 'Home', icon: <Home className="w-6 h-6 text-white drop-shadow-md" />, color: "from-blue-400 to-blue-600" },
  { id: 'manpower_career', label: 'MANPOWER & CAREER', icon: <Users className="w-6 h-6 text-white drop-shadow-md" />, color: "from-indigo-400 to-indigo-600", hasMegaMenu: true },
  { id: 'goods', label: 'GOODS', icon: <Package className="w-6 h-6 text-white drop-shadow-md" />, color: "from-orange-400 to-orange-600", hasMegaMenu: true },
  { id: 'services', label: 'SERVICES', icon: <Briefcase className="w-6 h-6 text-white drop-shadow-md" />, color: "from-emerald-400 to-emerald-600", hasMegaMenu: true },
  { id: 'business', label: 'BUSINESS', icon: <BriefcaseBusiness className="w-6 h-6 text-white drop-shadow-md" />, color: "from-gray-500 to-gray-700", hasMegaMenu: true },
  { id: 'global', label: 'GLOBAL', icon: <Globe2 className="w-6 h-6 text-white drop-shadow-md" />, color: "from-cyan-500 to-cyan-700", hasMegaMenu: true },
  { id: 'partners', label: 'PARTNERS', icon: <Handshake className="w-6 h-6 text-white drop-shadow-md" />, color: "from-amber-500 to-amber-700" },
  { id: 'about', label: 'ABOUT', icon: <Info className="w-6 h-6 text-white drop-shadow-md" />, color: "from-rose-500 to-rose-700" },
  { id: 'more', label: '☰ More', icon: <MoreHorizontal className="w-6 h-6 text-white drop-shadow-md" />, color: "from-slate-500 to-slate-700" },
];

const Bullet3D = ({ colorClass }: { colorClass: string }) => (
  <div className={`w-2.5 h-2.5 mt-1 rounded-full bg-gradient-to-br ${colorClass} shadow-[inset_-1px_-1px_2px_rgba(0,0,0,0.3),_1px_1px_2px_rgba(0,0,0,0.2)] shrink-0`} />
);

// --- COUNTRIES EXPLORER COMPONENT ---
const CountriesExplorerUI = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState('All Countries');
  
  const regionFilters = ['All Countries', 'Asia', 'Europe', 'Africa', 'Americas', 'Oceania', 'Middle East'];

  // Smart Search & Filter Logic
  const gulfCountries = ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain"];
  const isGulfSearch = searchQuery.toLowerCase().trim() === 'gulf';

  let filteredData = rawCountriesData.map(continent => ({
    ...continent,
    regions: continent.regions.map(region => ({
      ...region,
      countries: region.countries.filter(c => {
        // Handle semantic search for "gulf"
        if (isGulfSearch) return gulfCountries.includes(c.name);
        // Standard text search
        return c.name.toLowerCase().includes(searchQuery.toLowerCase().trim());
      })
    })).filter(r => r.countries.length > 0)
  })).filter(c => c.regions.length > 0);

  // Handle Chips Filter
  if (activeRegion !== 'All Countries') {
    if (activeRegion === 'Middle East') {
      filteredData = filteredData.map(continent => ({
        ...continent,
        regions: continent.regions.filter(r => r.name === 'West Asia / Middle East')
      })).filter(c => c.regions.length > 0);
    } else if (activeRegion === 'Americas') {
      filteredData = filteredData.filter(c => c.name === 'North America' || c.name === 'South America');
    } else {
      filteredData = filteredData.filter(c => c.name === activeRegion);
    }
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-5 bg-gradient-to-br from-teal-50 to-emerald-50 border-b border-teal-100 relative overflow-hidden">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-teal-100 rounded-full opacity-50 blur-xl"></div>
        <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2 relative z-10">
          🌍 Explore Countries
        </h2>
        <p className="text-sm text-gray-600 mt-2 leading-relaxed relative z-10 font-medium">
          Find jobs, manpower, education, goods and services across countries worldwide.
        </p>
      </div>

      {/* Search Input */}
      <div className="p-4 border-b border-gray-200 bg-white sticky top-0 z-20 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-teal-600 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search country (e.g., 'Germany' or 'Gulf')..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border-2 border-gray-100 rounded-xl focus:ring-0 focus:border-teal-500 focus:bg-white outline-none transition-all text-sm font-semibold text-gray-800 placeholder:font-normal placeholder:text-gray-400" 
          />
        </div>
      </div>

      {/* Chips Filter */}
      <div className="flex overflow-x-auto gap-2 p-3 border-b border-gray-200 bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.02)] scrollbar-hide">
        {regionFilters.map(region => (
          <button 
            key={region}
            onClick={() => setActiveRegion(region)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all border ${
              activeRegion === region 
                ? 'bg-teal-600 text-white border-teal-700 shadow-md scale-105' 
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      {/* Countries List - Grid View */}
      <div className="flex-1 overflow-y-auto p-4 space-y-8 pb-32">
        {filteredData.length === 0 ? (
          <div className="text-center text-gray-500 py-12 flex flex-col items-center justify-center h-full">
            <Earth className="w-16 h-16 text-gray-300 mb-4" />
            <p className="font-semibold text-lg">No countries found</p>
            <p className="text-sm">Try searching for a different region or country.</p>
          </div>
        ) : (
          filteredData.map((continent, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-xl font-black text-gray-800 border-b-2 border-teal-100 pb-2 inline-block pr-8">{continent.name}</h3>
              <div className="space-y-6">
                {continent.regions.map((region, rIdx) => (
                  <div key={rIdx}>
                    <h4 className="text-sm font-bold text-teal-600 mb-4 uppercase tracking-widest flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> {region.name}
                    </h4>
                    {/* Country Cards Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                      {region.countries.map((country, cIdx) => {
                        const stats = getCountryStats(country.name);
                        const isoCode = getIsoCode(country.flag);
                        
                        return (
                          <div key={cIdx} className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-3 sm:p-5 flex flex-col h-full hover:shadow-xl hover:border-teal-300 hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden">
                            {/* Decorative Background Element */}
                            <div className="absolute -right-6 -bottom-6 sm:-right-10 sm:-bottom-10 opacity-[0.02] text-7xl sm:text-9xl group-hover:scale-110 transition-transform duration-500 pointer-events-none grayscale">
                              {country.flag}
                            </div>
                            
                            <div className="flex items-center gap-2 sm:gap-4 mb-3 sm:mb-4">
                              {/* Dynamic 3D Rendered Flag Icon */}
                              <div className="relative w-10 h-10 sm:w-14 sm:h-14 shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                                {/* 3D Wrapper & Shadow effects */}
                                <div className="absolute inset-0 rounded-full border-[2px] sm:border-[3px] border-white shadow-[0_4px_8px_rgba(0,0,0,0.15),inset_0_-3px_4px_rgba(0,0,0,0.4),inset_0_3px_4px_rgba(255,255,255,0.9)] overflow-hidden z-10 bg-gray-100">
                                  <img 
                                    src={`https://flagcdn.com/w80/${isoCode}.png`} 
                                    alt={`${country.name} flag`} 
                                    className="w-full h-full object-cover transform scale-[1.3]" 
                                    loading="lazy"
                                  />
                                  {/* Glossy 3D Glare Overlay */}
                                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/60 rounded-full pointer-events-none"></div>
                                </div>
                              </div>
                              <h4 className="text-sm sm:text-xl font-black text-gray-900 leading-tight group-hover:text-teal-700 transition-colors line-clamp-2">{country.name}</h4>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-y-2 gap-x-1 sm:gap-y-3 sm:gap-x-2 text-[9px] sm:text-[11px] text-gray-500 mb-3 sm:mb-5 flex-1 font-medium bg-gray-50/70 p-2 sm:p-3 rounded-lg sm:rounded-xl border border-gray-100 shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)]">
                              <div className="flex flex-col"><span className="font-black text-gray-900 text-[10px] sm:text-[13px] truncate">{stats.jobs.toLocaleString()}</span> Jobs</div>
                              <div className="flex flex-col"><span className="font-black text-gray-900 text-[10px] sm:text-[13px] truncate">{stats.employers.toLocaleString()}</span> <span className="truncate">Employers</span></div>
                              <div className="flex flex-col"><span className="font-black text-gray-900 text-[10px] sm:text-[13px] truncate">{stats.courses.toLocaleString()}</span> Courses</div>
                              <div className="flex flex-col"><span className="font-black text-gray-900 text-[10px] sm:text-[13px] truncate">{stats.services.toLocaleString()}</span> Services</div>
                            </div>
                            
                            <button className="w-full py-2 sm:py-3 bg-gray-50 text-teal-700 rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-2 group-hover:bg-gradient-to-r group-hover:from-teal-500 group-hover:to-teal-600 group-hover:text-white transition-all shadow-sm border border-gray-200 group-hover:border-transparent group-hover:shadow-md active:scale-95">
                              Explore <span className="hidden sm:inline">Now</span> <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubCategory, setOpenSubCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Voice Search and AI Typing States
  const [isListening, setIsListening] = useState(false);
  const [placeholderText, setPlaceholderText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Auto-close subcategory when changing main menu
  useEffect(() => {
    setOpenSubCategory(null);
  }, [openMenu]);

  // AI Typing Effect for Search Placeholder
  useEffect(() => {
    const phrases = ["Ask AI to find services...", "Search manpower...", "Shop global goods...", "Explore countries...", "Hire top talent..."];
    const currentPhrase = phrases[phraseIndex];
    let timeout: NodeJS.Timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setPlaceholderText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex(c => c - 1);
      }, 40); // Delete speed
    } else {
      timeout = setTimeout(() => {
        setPlaceholderText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex(c => c + 1);
      }, 80); // Type speed
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000); // Pause before deleting
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex]);

  // Handle Voice Search Web Speech API
  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice search is not supported in this browser. Please try Chrome or Safari.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event);
      setIsListening(false);
    };
    
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  const handleMenuToggle = (id: string) => {
    if (id === 'home') {
      setActiveTab('home');
    } else {
      // Auto-closing accordion logic
      setOpenMenu(openMenu === id ? null : id);
    }
  };

  const handleSubCategoryEnter = (category: string) => {
    setOpenSubCategory(category);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-in fade-in duration-300">
            <div className="w-24 h-24 mb-6 rounded-3xl bg-gradient-to-br from-blue-400 to-blue-600 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.4),_4px_4px_10px_rgba(0,0,0,0.15)] flex items-center justify-center">
              <Home className="w-12 h-12 text-white drop-shadow-lg" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">HOME</h1>
            <p className="text-gray-600 max-w-sm">Overview of your daily metrics and quick actions. Welcome to the landing page.</p>
          </div>
        );
      case 'manpower':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-in fade-in duration-300">
            <div className="w-24 h-24 mb-6 rounded-3xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.4),_4px_4px_10px_rgba(0,0,0,0.15)] flex items-center justify-center">
              <Users className="w-12 h-12 text-white drop-shadow-lg" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">MANPOWER</h1>
            <p className="text-gray-600 max-w-sm">WORKFORCE GLOBAL MOBILITY PLATFORM</p>
          </div>
        );
      case 'goods':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-in fade-in duration-300">
            <div className="w-24 h-24 mb-6 rounded-3xl bg-gradient-to-br from-orange-500 to-orange-700 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.4),_4px_4px_10px_rgba(0,0,0,0.15)] flex items-center justify-center">
              <Package className="w-12 h-12 text-white drop-shadow-lg" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">GOODS</h1>
            <p className="text-gray-600 max-w-sm">GLOBAL MARKETPLACE FOR CUSTOMER TO MANUFACTURER LOWEST PRICE TIMELY DELIVERY</p>
          </div>
        );
      case 'services':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-in fade-in duration-300">
            <div className="w-24 h-24 mb-6 rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.4),_4px_4px_10px_rgba(0,0,0,0.15)] flex items-center justify-center">
              <Briefcase className="w-12 h-12 text-white drop-shadow-lg" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase text-center">Services</h1>
            <p className="text-gray-600 max-w-sm">FROM BIRTH TO DEATH, NAUKRI TO MARRIAGE, DIVORCE TO INVESTMENT ETC. GLOBAL LIFE AND MOBILITY OPERATING SYSTEM</p>
          </div>
        );
      case 'countries':
        return (
          <div className="h-full bg-[#f9fafb] animate-in fade-in duration-300">
            <CountriesExplorerUI />
          </div>
        );
      case 'menu':
        return (
          <div className="flex flex-col h-full bg-[#f9fafb]">
            {/* Global CSS for AI Gradient Animation */}
            <style>{`
              @keyframes ai-gradient-pan {
                0%, 100% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
              }
              .animate-ai-gradient {
                background-size: 200% 200%;
                animation: ai-gradient-pan 3s ease infinite;
              }
            `}</style>
            
            <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-3 ml-1">Menu Navigator</h2>
              
              {/* Creative AI Search Box with Audio */}
              <div className="relative p-[2px] rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-ai-gradient shadow-md">
                <div className="flex items-center bg-white rounded-xl overflow-hidden transition-all">
                  <div className="pl-3 pr-2 py-2.5 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-purple-600 animate-pulse drop-shadow-sm" />
                  </div>
                  <input 
                    type="text" 
                    placeholder={placeholderText} 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none py-3 outline-none text-sm font-medium text-gray-700 placeholder:text-gray-400" 
                  />
                  <button 
                    onClick={handleVoiceSearch}
                    title="Search by Voice"
                    className={`p-3 border-l border-gray-100 transition-colors ${
                      isListening 
                        ? 'text-red-500 bg-red-50 animate-pulse' 
                        : 'text-gray-400 hover:text-purple-600 hover:bg-purple-50'
                    }`}
                  >
                    <Mic className={`w-5 h-5 ${isListening ? 'animate-bounce' : ''}`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 pb-28 space-y-3">
              {menuItems.filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase())).map((item) => (
                <div key={item.id} className="flex flex-col bg-white rounded-2xl border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.03)] overflow-hidden transition-all duration-300">
                  
                  <div 
                    onClick={() => handleMenuToggle(item.id)}
                    onMouseEnter={() => {
                      if(window.innerWidth > 768 && item.hasMegaMenu) handleMenuToggle(item.id);
                    }}
                    className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors select-none group"
                  >
                    <div className="flex items-center gap-4">
                      {/* 3D Icon Rendering */}
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} shadow-[inset_1px_1px_3px_rgba(255,255,255,0.4),_2px_4px_8px_rgba(0,0,0,0.15)] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-0.5`}>
                        {item.icon}
                      </div>
                      <span className="font-bold text-gray-800 text-lg tracking-tight group-hover:text-blue-600 transition-colors">{item.label}</span>
                    </div>
                    {item.hasMegaMenu && (
                      <div className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center transition-transform duration-300 ${openMenu === item.id ? 'rotate-180 bg-blue-50' : ''}`}>
                        <ChevronDown className={`w-5 h-5 ${openMenu === item.id ? 'text-blue-600' : 'text-gray-400'}`} />
                      </div>
                    )}
                  </div>

                  {item.hasMegaMenu && openMenu === item.id && (
                    <div className="bg-gray-50/50 p-3 pt-0 animate-in slide-in-from-top-2 duration-200 ease-out border-t border-gray-100">
                      
                      {/* Special Action Buttons per Mega Menu */}
                      {item.id === 'manpower_career' && (
                        <div className="flex flex-wrap gap-2 mb-3 mt-3">
                          <button className="flex-1 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-blue-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <Search className="w-3.5 h-3.5" /> Find a Job
                          </button>
                          <button className="flex-1 bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-indigo-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <Users className="w-3.5 h-3.5" /> Hire Manpower
                          </button>
                          <button className="flex-1 bg-gradient-to-r from-emerald-50 to-emerald-100 text-emerald-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-emerald-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <GraduationCap className="w-3.5 h-3.5" /> Study Abroad
                          </button>
                        </div>
                      )}

                      {item.id === 'goods' && (
                        <div className="flex flex-wrap gap-2 mb-3 mt-3">
                          <button className="flex-1 bg-gradient-to-r from-orange-50 to-orange-100 text-orange-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-orange-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <Store className="w-3.5 h-3.5" /> Shop Now
                          </button>
                          <button className="flex-1 bg-gradient-to-r from-rose-50 to-rose-100 text-rose-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-rose-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <Factory className="w-3.5 h-3.5" /> Become Supplier
                          </button>
                          <button className="flex-1 bg-gradient-to-r from-amber-50 to-amber-100 text-amber-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-amber-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <Package className="w-3.5 h-3.5" /> Request Quote
                          </button>
                        </div>
                      )}

                      {item.id === 'services' && (
                        <div className="flex flex-wrap gap-2 mb-3 mt-3">
                          <button className="flex-1 bg-gradient-to-r from-emerald-50 to-emerald-100 text-emerald-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-emerald-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <Search className="w-3.5 h-3.5" /> Find Services
                          </button>
                        </div>
                      )}

                      {/* Dynamic Submenu Rendering with Cards, Badges, and CTAs */}
                      <div className="mt-4">
                        {item.id === 'countries_explorer' ? (
                          // Render the Countries Explorer UI inline for the menu
                          <div className="h-[500px]">
                            <CountriesExplorerUI />
                          </div>
                        ) : (
                          (() => {
                            let subMenuData: { category: string; icon: JSX.Element; color: string; bulletColor: string; items: string[]; }[] = [];
                            if (item.id === 'manpower_career') subMenuData = manpowerSubMenu;
                            else if (item.id === 'goods') subMenuData = goodsSubMenu;
                            else if (item.id === 'services') subMenuData = servicesSubMenu;
                            else if (item.id === 'business') subMenuData = businessSubMenu;
                            else if (item.id === 'global') subMenuData = globalSubMenu;

                            return (
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 pb-2">
                                {subMenuData.map((sub, idx) => (
                                  <div key={idx} className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-2.5 sm:p-4 flex flex-col h-full hover:shadow-xl hover:border-gray-300 transition-all duration-300 group cursor-pointer relative overflow-hidden">
                                    {/* Background Icon Watermark */}
                                    <div className="absolute -right-4 -bottom-4 opacity-[0.03] text-6xl group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                                      {React.cloneElement(sub.icon, { className: 'w-16 h-16 sm:w-24 sm:h-24 text-gray-900' })}
                                    </div>

                                    {/* Card Header (Icon + Title) */}
                                    <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                                      <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br ${sub.color} shadow-[inset_1px_1px_3px_rgba(255,255,255,0.4),_2px_4px_8px_rgba(0,0,0,0.15)] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500`}>
                                        {React.cloneElement(sub.icon, { className: 'w-4 h-4 sm:w-6 h-6 text-white' })}
                                      </div>
                                      <h4 className="text-[11px] sm:text-sm font-black text-gray-900 leading-tight group-hover:text-blue-700 transition-colors line-clamp-2">{sub.category}</h4>
                                    </div>

                                    {/* Sub-items rendered as Clickable Tags/Badges */}
                                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-3 sm:mb-5 flex-1 content-start relative z-10">
                                      {sub.items.map((listItem, i) => (
                                        <span key={i} className="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md border border-gray-100 bg-gray-50/80 text-[9px] sm:text-[10px] font-semibold text-gray-600 hover:bg-white hover:shadow-sm hover:border-gray-200 hover:text-gray-900 transition-all cursor-pointer">
                                          <span className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-gradient-to-br ${sub.bulletColor} mr-1 sm:mr-1.5 shadow-sm`}></span>
                                          {listItem}
                                        </span>
                                      ))}
                                    </div>

                                    {/* Call to Action Button */}
                                    <button className="w-full py-1.5 sm:py-2.5 bg-gray-50 text-gray-700 rounded-lg text-[9px] sm:text-[11px] font-bold flex items-center justify-center gap-1 sm:gap-1.5 shadow-sm border border-gray-200 active:scale-95 relative z-10 cta-btn-hover mt-auto">
                                      Explore <span className="hidden sm:inline">{sub.category}</span> <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            );
                          })()
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#f9fafb] font-sans overflow-hidden">
      
      <div className="flex-1 overflow-hidden relative">
        {renderContent()}
      </div>

      {/* Rectangular Fixed Footer Navigator - 6 Items */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <nav className="flex justify-between items-center px-1 pb-[env(safe-area-inset-bottom,0.5rem)] pt-1">
          
          <button onClick={() => setActiveTab('home')} className="flex flex-col items-center justify-center flex-1 p-1 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'home' ? 'bg-blue-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Home className={`w-5 h-5 sm:w-6 sm:h-6 ${activeTab === 'home' ? 'text-blue-600 fill-blue-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[9px] sm:text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-500'}`}>Home</span>
          </button>

          <button onClick={() => setActiveTab('manpower')} className="flex flex-col items-center justify-center flex-1 p-1 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'manpower' ? 'bg-indigo-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Users className={`w-5 h-5 sm:w-6 sm:h-6 ${activeTab === 'manpower' ? 'text-indigo-600 fill-indigo-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[9px] sm:text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'manpower' ? 'text-indigo-600' : 'text-gray-500'}`}>Manpower</span>
          </button>

          <button onClick={() => setActiveTab('goods')} className="flex flex-col items-center justify-center flex-1 p-1 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'goods' ? 'bg-orange-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Package className={`w-5 h-5 sm:w-6 sm:h-6 ${activeTab === 'goods' ? 'text-orange-600 fill-orange-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[9px] sm:text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'goods' ? 'text-orange-600' : 'text-gray-500'}`}>Goods</span>
          </button>

          <button onClick={() => setActiveTab('services')} className="flex flex-col items-center justify-center flex-1 p-1 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'services' ? 'bg-emerald-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Briefcase className={`w-5 h-5 sm:w-6 sm:h-6 ${activeTab === 'services' ? 'text-emerald-600 fill-emerald-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[9px] sm:text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'services' ? 'text-emerald-600' : 'text-gray-500'}`}>Services</span>
          </button>

          <button onClick={() => setActiveTab('countries')} className="flex flex-col items-center justify-center flex-1 p-1 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'countries' ? 'bg-teal-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Earth className={`w-5 h-5 sm:w-6 sm:h-6 ${activeTab === 'countries' ? 'text-teal-600 fill-teal-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[9px] sm:text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'countries' ? 'text-teal-600' : 'text-gray-500'}`}>Countries</span>
          </button>

          <button onClick={() => setActiveTab('menu')} className="flex flex-col items-center justify-center flex-1 p-1 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'menu' ? 'bg-gray-100 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Menu className={`w-5 h-5 sm:w-6 sm:h-6 ${activeTab === 'menu' ? 'text-gray-900' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[9px] sm:text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'menu' ? 'text-gray-900' : 'text-gray-500'}`}>Menu</span>
          </button>

        </nav>
      </div>
    </div>
  );
}