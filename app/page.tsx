"use client";
import React, { useState, useEffect } from 'react';
import { 
  Home, Menu, UserPlus, Search, ChevronRight, ChevronLeft, 
  Users, Briefcase, Package, MapPin, Globe, Building2, 
  GraduationCap, Plane, FileText, ArrowRight, TrendingUp,
  Landmark, ShoppingCart, Star, CheckCircle, Lock, Mail, 
  CreditCard, LogOut, Heart, ShieldCheck, Share2
} from 'lucide-react';


const homeHeroBanners = [
  { badge: "GLOBAL HUB", title: "Global Marketplace", desc: "Connect with manpower, goods, and services across 195+ countries.", bg: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800", cta: "Explore Now" },
  { badge: "HIRING NOW", title: "Skilled Manpower", desc: "Hire top talent globally with streamlined visa and relocation assistance.", bg: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800", cta: "Find Talent" },
  { badge: "B2B TRADE", title: "Wholesale Goods", desc: "Source premium products directly from certified global manufacturers.", bg: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=800", cta: "Shop Goods" },
  { badge: "EXPERT HELP", title: "Professional Services", desc: "Legal, IT, financial, and mobility experts at your fingertips.", bg: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=800", cta: "View Services" }
];

const manpowerBanners = [
  { tag: "URGENT HIRING", title: "Walk-in Interviews", subtitle: "Dubai & Qatar - Construction & MEP", cta: "Apply Now", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800", icon: "🏢" },
  { tag: "FACE TO FACE", title: "Client Interviews", subtitle: "Saudi Arabia (KSA) - Hospitality", cta: "Book Slot", img: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=800", icon: "🤝" },
  { tag: "EUROPE JOBS", title: "Jobs in Europe", subtitle: "Poland, Romania, Malta", cta: "View Jobs", img: "https://images.unsplash.com/photo-1513622470522-26c311a8c682?auto=format&fit=crop&q=80&w=800", icon: "🌍" },
  { tag: "MIGRATION", title: "PR in Canada", subtitle: "Skilled Worker Express Entry", cta: "Check Eligibility", img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=800", icon: "🍁" },
  { tag: "GULF JOBS", title: "Direct Selection", subtitle: "Oman & Bahrain - Immediate Departure", cta: "Submit CV", img: "https://images.unsplash.com/photo-1582672060624-c13f9f4a9b40?auto=format&fit=crop&q=80&w=800", icon: "✈️" },
  { tag: "VIRTUAL HIRING", title: "Zoom Interviews", subtitle: "Kuwait & UAE - Medical Staff", cta: "Register Now", img: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=800", icon: "💻" },
  { tag: "OVERSEAS", title: "Jobs in Russia", subtitle: "Heavy Drivers & Operators", cta: "Explore", img: "https://images.unsplash.com/photo-1547448415-e9f5b28e570d?auto=format&fit=crop&q=80&w=800", icon: "🇷🇺" },
  { tag: "HOT JOBS", title: "Jobs in Turkey", subtitle: "Textile & Manufacturing", cta: "View Details", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=800", icon: "🇹🇷" },
  { tag: "HOSPITALITY", title: "Jobs in Maldives", subtitle: "Resorts & Restaurants", cta: "Apply Now", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800", icon: "🏖️" },
  { tag: "ASIA PACIFIC", title: "Jobs in Malaysia", subtitle: "IT & Engineering", cta: "View Opportunities", img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=800", icon: "🇲🇾" }
];

const mockProducts = [
  { id: 1, name: "Premium Work Boots", price: "$120", rating: 4.8, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400", desc: "High-grade safety boots for industrial sites." },
  { id: 2, name: "Construction Hard Hat", price: "$45", rating: 4.5, img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=400", desc: "Certified safety helmet with adjustable fit." },
  { id: 3, name: "Industrial Gloves Box", price: "$25", rating: 4.9, img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400", desc: "Box of 100 heavy-duty protective gloves." },
  { id: 4, name: "High-Vis Safety Vest", price: "$15", rating: 4.7, img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", desc: "Reflective safety vest for night operations." }
];

const countryMarketplaceServices = [
  {
    title: "WORK & MANPOWER",
    icon: <Briefcase className="w-5 h-5" />,
    items: ["Jobs", "Employers", "Manpower", "Recruitment", "Placement", "Staffing"]
  },
  {
    title: "EDUCATION",
    icon: <GraduationCap className="w-5 h-5" />,
    items: ["Universities", "Colleges", "Courses", "Vocational Training", "Language Training", "Scholarships"]
  },
  {
    title: "VISA & MOBILITY",
    icon: <Plane className="w-5 h-5" />,
    items: ["Visit / Tourist", "Business", "Student / Study", "Work", "Skilled Worker", "Family / Dependent", "Transit", "Residence", "Long-Term Residence", "Other Immigration Routes"]
  },
  {
    title: "RESIDENCY",
    icon: <Landmark className="w-5 h-5" />,
    items: ["Temporary Residence", "Long-Term Residence", "Permanent Residence"]
  },
  {
    title: "CITIZENSHIP",
    icon: <ShieldCheck className="w-5 h-5" />,
    items: ["Citizenship Information", "Naturalization", "Family-Based Routes", "Other Legal Routes"]
  },
  {
    title: "RELOCATION",
    icon: <MapPin className="w-5 h-5" />,
    items: ["Accommodation", "Transportation", "Local Services", "Settlement Services"]
  },
  {
    title: "BUSINESS",
    icon: <Building2 className="w-5 h-5" />,
    items: ["Business Setup", "Companies", "Suppliers", "Trade", "B2B"]
  }
];

const countryData = [
  // ASIA
  { name: "India", code: "in", region: "South Asia", continent: "Asia" },
  { name: "Pakistan", code: "pk", region: "South Asia", continent: "Asia" },
  { name: "Bangladesh", code: "bd", region: "South Asia", continent: "Asia" },
  { name: "Nepal", code: "np", region: "South Asia", continent: "Asia" },
  { name: "Sri Lanka", code: "lk", region: "South Asia", continent: "Asia" },
  { name: "Bhutan", code: "bt", region: "South Asia", continent: "Asia" },
  { name: "Maldives", code: "mv", region: "South Asia", continent: "Asia" },
  { name: "Afghanistan", code: "af", region: "South Asia", continent: "Asia" },
  { name: "Malaysia", code: "my", region: "Southeast Asia", continent: "Asia" },
  { name: "Singapore", code: "sg", region: "Southeast Asia", continent: "Asia" },
  { name: "Indonesia", code: "id", region: "Southeast Asia", continent: "Asia" },
  { name: "Thailand", code: "th", region: "Southeast Asia", continent: "Asia" },
  { name: "Vietnam", code: "vn", region: "Southeast Asia", continent: "Asia" },
  { name: "Philippines", code: "ph", region: "Southeast Asia", continent: "Asia" },
  { name: "Myanmar", code: "mm", region: "Southeast Asia", continent: "Asia" },
  { name: "Cambodia", code: "kh", region: "Southeast Asia", continent: "Asia" },
  { name: "Laos", code: "la", region: "Southeast Asia", continent: "Asia" },
  { name: "Brunei", code: "bn", region: "Southeast Asia", continent: "Asia" },
  { name: "Timor-Leste", code: "tl", region: "Southeast Asia", continent: "Asia" },
  { name: "China", code: "cn", region: "East Asia", continent: "Asia" },
  { name: "Japan", code: "jp", region: "East Asia", continent: "Asia" },
  { name: "South Korea", code: "kr", region: "East Asia", continent: "Asia" },
  { name: "North Korea", code: "kp", region: "East Asia", continent: "Asia" },
  { name: "Mongolia", code: "mn", region: "East Asia", continent: "Asia" },
  { name: "Taiwan", code: "tw", region: "East Asia", continent: "Asia" },
  { name: "Kazakhstan", code: "kz", region: "Central Asia", continent: "Asia" },
  { name: "Uzbekistan", code: "uz", region: "Central Asia", continent: "Asia" },
  { name: "Turkmenistan", code: "tm", region: "Central Asia", continent: "Asia" },
  { name: "Kyrgyzstan", code: "kg", region: "Central Asia", continent: "Asia" },
  { name: "Tajikistan", code: "tj", region: "Central Asia", continent: "Asia" },
  { name: "UAE", code: "ae", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Saudi Arabia", code: "sa", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Qatar", code: "qa", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Kuwait", code: "kw", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Oman", code: "om", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Bahrain", code: "bh", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Yemen", code: "ye", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Iraq", code: "iq", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Iran", code: "ir", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Jordan", code: "jo", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Lebanon", code: "lb", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Israel", code: "il", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Palestine", code: "ps", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Syria", code: "sy", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Türkiye", code: "tr", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Armenia", code: "am", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Azerbaijan", code: "az", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Georgia", code: "ge", region: "West Asia / Middle East", continent: "Asia" },
  { name: "Cyprus", code: "cy", region: "West Asia / Middle East", continent: "Asia" },

  // EUROPE
  { name: "United Kingdom", code: "gb", region: "Western Europe", continent: "Europe" },
  { name: "Ireland", code: "ie", region: "Western Europe", continent: "Europe" },
  { name: "France", code: "fr", region: "Western Europe", continent: "Europe" },
  { name: "Germany", code: "de", region: "Western Europe", continent: "Europe" },
  { name: "Belgium", code: "be", region: "Western Europe", continent: "Europe" },
  { name: "Netherlands", code: "nl", region: "Western Europe", continent: "Europe" },
  { name: "Luxembourg", code: "lu", region: "Western Europe", continent: "Europe" },
  { name: "Switzerland", code: "ch", region: "Western Europe", continent: "Europe" },
  { name: "Austria", code: "at", region: "Western Europe", continent: "Europe" },
  { name: "Monaco", code: "mc", region: "Western Europe", continent: "Europe" },
  { name: "Liechtenstein", code: "li", region: "Western Europe", continent: "Europe" },
  { name: "Denmark", code: "dk", region: "Northern Europe", continent: "Europe" },
  { name: "Sweden", code: "se", region: "Northern Europe", continent: "Europe" },
  { name: "Norway", code: "no", region: "Northern Europe", continent: "Europe" },
  { name: "Finland", code: "fi", region: "Northern Europe", continent: "Europe" },
  { name: "Iceland", code: "is", region: "Northern Europe", continent: "Europe" },
  { name: "Estonia", code: "ee", region: "Northern Europe", continent: "Europe" },
  { name: "Latvia", code: "lv", region: "Northern Europe", continent: "Europe" },
  { name: "Lithuania", code: "lt", region: "Northern Europe", continent: "Europe" },
  { name: "Italy", code: "it", region: "Southern Europe", continent: "Europe" },
  { name: "Spain", code: "es", region: "Southern Europe", continent: "Europe" },
  { name: "Portugal", code: "pt", region: "Southern Europe", continent: "Europe" },
  { name: "Greece", code: "gr", region: "Southern Europe", continent: "Europe" },
  { name: "Malta", code: "mt", region: "Southern Europe", continent: "Europe" },
  { name: "Croatia", code: "hr", region: "Southern Europe", continent: "Europe" },
  { name: "Slovenia", code: "si", region: "Southern Europe", continent: "Europe" },
  { name: "Andorra", code: "ad", region: "Southern Europe", continent: "Europe" },
  { name: "San Marino", code: "sm", region: "Southern Europe", continent: "Europe" },
  { name: "Vatican City", code: "va", region: "Southern Europe", continent: "Europe" },
  { name: "Montenegro", code: "me", region: "Southern Europe", continent: "Europe" },
  { name: "Albania", code: "al", region: "Southern Europe", continent: "Europe" },
  { name: "North Macedonia", code: "mk", region: "Southern Europe", continent: "Europe" },
  { name: "Bosnia & Herzegovina", code: "ba", region: "Southern Europe", continent: "Europe" },
  { name: "Serbia", code: "rs", region: "Southern Europe", continent: "Europe" },
  { name: "Kosovo", code: "xk", region: "Southern Europe", continent: "Europe" },
  { name: "Poland", code: "pl", region: "Eastern Europe", continent: "Europe" },
  { name: "Romania", code: "ro", region: "Eastern Europe", continent: "Europe" },
  { name: "Bulgaria", code: "bg", region: "Eastern Europe", continent: "Europe" },
  { name: "Hungary", code: "hu", region: "Eastern Europe", continent: "Europe" },
  { name: "Czechia", code: "cz", region: "Eastern Europe", continent: "Europe" },
  { name: "Slovakia", code: "sk", region: "Eastern Europe", continent: "Europe" },
  { name: "Ukraine", code: "ua", region: "Eastern Europe", continent: "Europe" },
  { name: "Moldova", code: "md", region: "Eastern Europe", continent: "Europe" },
  { name: "Belarus", code: "by", region: "Eastern Europe", continent: "Europe" },
  { name: "Russia", code: "ru", region: "Eastern Europe", continent: "Europe" },

  // AFRICA
  { name: "Egypt", code: "eg", region: "North Africa", continent: "Africa" },
  { name: "Morocco", code: "ma", region: "North Africa", continent: "Africa" },
  { name: "Algeria", code: "dz", region: "North Africa", continent: "Africa" },
  { name: "Tunisia", code: "tn", region: "North Africa", continent: "Africa" },
  { name: "Libya", code: "ly", region: "North Africa", continent: "Africa" },
  { name: "Sudan", code: "sd", region: "North Africa", continent: "Africa" },
  { name: "Nigeria", code: "ng", region: "West Africa", continent: "Africa" },
  { name: "Ghana", code: "gh", region: "West Africa", continent: "Africa" },
  { name: "Senegal", code: "sn", region: "West Africa", continent: "Africa" },
  { name: "Côte d'Ivoire", code: "ci", region: "West Africa", continent: "Africa" },
  { name: "Gambia", code: "gm", region: "West Africa", continent: "Africa" },
  { name: "Guinea", code: "gn", region: "West Africa", continent: "Africa" },
  { name: "Guinea-Bissau", code: "gw", region: "West Africa", continent: "Africa" },
  { name: "Sierra Leone", code: "sl", region: "West Africa", continent: "Africa" },
  { name: "Liberia", code: "lr", region: "West Africa", continent: "Africa" },
  { name: "Mali", code: "ml", region: "West Africa", continent: "Africa" },
  { name: "Burkina Faso", code: "bf", region: "West Africa", continent: "Africa" },
  { name: "Niger", code: "ne", region: "West Africa", continent: "Africa" },
  { name: "Benin", code: "bj", region: "West Africa", continent: "Africa" },
  { name: "Togo", code: "tg", region: "West Africa", continent: "Africa" },
  { name: "Cabo Verde", code: "cv", region: "West Africa", continent: "Africa" },
  { name: "Mauritania", code: "mr", region: "West Africa", continent: "Africa" },
  { name: "Kenya", code: "ke", region: "East Africa", continent: "Africa" },
  { name: "Uganda", code: "ug", region: "East Africa", continent: "Africa" },
  { name: "Tanzania", code: "tz", region: "East Africa", continent: "Africa" },
  { name: "Rwanda", code: "rw", region: "East Africa", continent: "Africa" },
  { name: "Burundi", code: "bi", region: "East Africa", continent: "Africa" },
  { name: "Ethiopia", code: "et", region: "East Africa", continent: "Africa" },
  { name: "Eritrea", code: "er", region: "East Africa", continent: "Africa" },
  { name: "Djibouti", code: "dj", region: "East Africa", continent: "Africa" },
  { name: "Somalia", code: "so", region: "East Africa", continent: "Africa" },
  { name: "South Sudan", code: "ss", region: "East Africa", continent: "Africa" },
  { name: "Seychelles", code: "sc", region: "East Africa", continent: "Africa" },
  { name: "Mauritius", code: "mu", region: "East Africa", continent: "Africa" },
  { name: "Madagascar", code: "mg", region: "East Africa", continent: "Africa" },
  { name: "Comoros", code: "km", region: "East Africa", continent: "Africa" },
  { name: "DR Congo", code: "cd", region: "Central Africa", continent: "Africa" },
  { name: "Republic of the Congo", code: "cg", region: "Central Africa", continent: "Africa" },
  { name: "Cameroon", code: "cm", region: "Central Africa", continent: "Africa" },
  { name: "Central African Republic", code: "cf", region: "Central Africa", continent: "Africa" },
  { name: "Chad", code: "td", region: "Central Africa", continent: "Africa" },
  { name: "Gabon", code: "ga", region: "Central Africa", continent: "Africa" },
  { name: "Equatorial Guinea", code: "gq", region: "Central Africa", continent: "Africa" },
  { name: "São Tomé & Príncipe", code: "st", region: "Central Africa", continent: "Africa" },
  { name: "Angola", code: "ao", region: "Central Africa", continent: "Africa" },
  { name: "South Africa", code: "za", region: "Southern Africa", continent: "Africa" },
  { name: "Namibia", code: "na", region: "Southern Africa", continent: "Africa" },
  { name: "Botswana", code: "bw", region: "Southern Africa", continent: "Africa" },
  { name: "Zambia", code: "zm", region: "Southern Africa", continent: "Africa" },
  { name: "Zimbabwe", code: "zw", region: "Southern Africa", continent: "Africa" },
  { name: "Mozambique", code: "mz", region: "Southern Africa", continent: "Africa" },
  { name: "Malawi", code: "mw", region: "Southern Africa", continent: "Africa" },
  { name: "Lesotho", code: "ls", region: "Southern Africa", continent: "Africa" },
  { name: "Eswatini", code: "sz", region: "Southern Africa", continent: "Africa" },

  // NORTH AMERICA
  { name: "USA", code: "us", region: "Northern America", continent: "Americas" },
  { name: "Canada", code: "ca", region: "Northern America", continent: "Americas" },
  { name: "Mexico", code: "mx", region: "Central America", continent: "Americas" },
  { name: "Guatemala", code: "gt", region: "Central America", continent: "Americas" },
  { name: "Belize", code: "bz", region: "Central America", continent: "Americas" },
  { name: "Honduras", code: "hn", region: "Central America", continent: "Americas" },
  { name: "El Salvador", code: "sv", region: "Central America", continent: "Americas" },
  { name: "Nicaragua", code: "ni", region: "Central America", continent: "Americas" },
  { name: "Costa Rica", code: "cr", region: "Central America", continent: "Americas" },
  { name: "Panama", code: "pa", region: "Central America", continent: "Americas" },
  { name: "Cuba", code: "cu", region: "Caribbean", continent: "Americas" },
  { name: "Jamaica", code: "jm", region: "Caribbean", continent: "Americas" },
  { name: "Haiti", code: "ht", region: "Caribbean", continent: "Americas" },
  { name: "Dominican Republic", code: "do", region: "Caribbean", continent: "Americas" },
  { name: "Bahamas", code: "bs", region: "Caribbean", continent: "Americas" },
  { name: "Barbados", code: "bb", region: "Caribbean", continent: "Americas" },
  { name: "Trinidad & Tobago", code: "tt", region: "Caribbean", continent: "Americas" },
  { name: "Antigua & Barbuda", code: "ag", region: "Caribbean", continent: "Americas" },
  { name: "Dominica", code: "dm", region: "Caribbean", continent: "Americas" },
  { name: "Grenada", code: "gd", region: "Caribbean", continent: "Americas" },
  { name: "Saint Kitts & Nevis", code: "kn", region: "Caribbean", continent: "Americas" },
  { name: "Saint Lucia", code: "lc", region: "Caribbean", continent: "Americas" },
  { name: "Saint Vincent & the Grenadines", code: "vc", region: "Caribbean", continent: "Americas" },

  // SOUTH AMERICA
  { name: "Brazil", code: "br", region: "South America", continent: "Americas" },
  { name: "Argentina", code: "ar", region: "South America", continent: "Americas" },
  { name: "Chile", code: "cl", region: "South America", continent: "Americas" },
  { name: "Colombia", code: "co", region: "South America", continent: "Americas" },
  { name: "Peru", code: "pe", region: "South America", continent: "Americas" },
  { name: "Ecuador", code: "ec", region: "South America", continent: "Americas" },
  { name: "Bolivia", code: "bo", region: "South America", continent: "Americas" },
  { name: "Paraguay", code: "py", region: "South America", continent: "Americas" },
  { name: "Uruguay", code: "uy", region: "South America", continent: "Americas" },
  { name: "Venezuela", code: "ve", region: "South America", continent: "Americas" },
  { name: "Guyana", code: "gy", region: "South America", continent: "Americas" },
  { name: "Suriname", code: "sr", region: "South America", continent: "Americas" },

  // OCEANIA
  { name: "Australia", code: "au", region: "Australia & New Zealand", continent: "Oceania" },
  { name: "New Zealand", code: "nz", region: "Australia & New Zealand", continent: "Oceania" },
  { name: "Fiji", code: "fj", region: "Pacific Islands", continent: "Oceania" },
  { name: "Papua New Guinea", code: "pg", region: "Pacific Islands", continent: "Oceania" },
  { name: "Samoa", code: "ws", region: "Pacific Islands", continent: "Oceania" },
  { name: "Tonga", code: "to", region: "Pacific Islands", continent: "Oceania" },
  { name: "Vanuatu", code: "vu", region: "Pacific Islands", continent: "Oceania" },
  { name: "Solomon Islands", code: "sb", region: "Pacific Islands", continent: "Oceania" },
  { name: "Kiribati", code: "ki", region: "Pacific Islands", continent: "Oceania" },
  { name: "Micronesia", code: "fm", region: "Pacific Islands", continent: "Oceania" },
  { name: "Marshall Islands", code: "mh", region: "Pacific Islands", continent: "Oceania" },
  { name: "Palau", code: "pw", region: "Pacific Islands", continent: "Oceania" },
  { name: "Nauru", code: "nr", region: "Pacific Islands", continent: "Oceania" },
  { name: "Tuvalu", code: "tv", region: "Pacific Islands", continent: "Oceania" }
];

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [activeCountryFilter, setActiveCountryFilter] = useState('All');
  
  // UI State
  const [tabStartIndex, setTabStartIndex] = useState(0);
  const visibleTabsCount = 3;
  const [currentBanner, setCurrentBanner] = useState(0);
  const [currentHomeBanner, setCurrentHomeBanner] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  // Auth & Product State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % manpowerBanners.length);
    }, 4000);
    
    const homeTimer = setInterval(() => {
      setCurrentHomeBanner((prev) => (prev + 1) % homeHeroBanners.length);
    }, 5000);
    
    return () => {
      clearInterval(timer);
      clearInterval(homeTimer);
    };
  }, []);

  useEffect(() => {
    // 1. Dynamic Web App Manifest Injection
    const manifest = {
      name: "MGS Bazaar",
      short_name: "MGS",
      description: "Global Marketplace for Manpower, Goods, and Services.",
      start_url: "/",
      display: "standalone",
      background_color: "#f9fafb",
      theme_color: "#2563eb",
      icons: [
        {
          src: "https://cdn-icons-png.flaticon.com/512/1182/1182902.png",
          sizes: "512x512",
          type: "image/png"
        }
      ]
    };
    
    const manifestBlob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
    const manifestUrl = URL.createObjectURL(manifestBlob);
    
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = manifestUrl;
    document.head.appendChild(link);

    // 2. iOS/Android Meta Tags
    const themeMeta = document.createElement('meta');
    themeMeta.name = 'theme-color';
    themeMeta.content = '#2563eb';
    document.head.appendChild(themeMeta);

    // 3. Service Worker placeholder (Cannot register via data: URI for security reasons in this preview environment)
    if ('serviceWorker' in navigator) {
      console.log('Service Worker registration skipped in this preview. In production, serve a real sw.js file.');
    }

    // 4. Install Prompt Interceptor
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      // In a real app, you would save 'e' to trigger it later.
      setShowInstallPrompt(true);
    });

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(themeMeta);
      URL.revokeObjectURL(manifestUrl);
    };
  }, []);

  const handleCheckout = () => {
    setActiveTab('checkout_success');
    setTimeout(() => {
      setActiveTab('home');
    }, 3000);
  };

  const getFilteredCountries = () => {
    if (activeCountryFilter === 'All') return countryData;
    if (activeCountryFilter === 'Middle East') {
      return countryData.filter(c => c.region === 'West Asia / Middle East');
    }
    return countryData.filter(c => c.continent === activeCountryFilter);
  };

  const tabs = [
    { id: 'countries', label: 'Countries', icon: Globe },
    { id: 'manpower', label: 'Manpower', icon: Users },
    { id: 'goods', label: 'Goods', icon: Package },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'business', label: 'Business', icon: Building2 },
  ];

  return (
    <div className="flex flex-col h-[100dvh] bg-gray-50 overflow-hidden font-sans relative">
      
      {/* GLOBAL CSS FOR HOVER ANIMATIONS */}
      <div dangerouslySetInnerHTML={{ __html: `
        <style>
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          .cta-btn-hover {
            background-size: 200% auto;
            transition: all 0.3s ease;
          }
          
          .cta-btn-hover:hover, .cta-btn-hover:active {
            animation: gradientShift 2s ease infinite;
            transform: scale(1.02);
            box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.5);
          }

          .hide-scroll::-webkit-scrollbar {
            display: none;
          }
          .hide-scroll {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        </style>
      `}} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* ======================================= */}
        {/* 1. LANDING PAGE (HOME)                  */}
        {/* ======================================= */}
        {activeTab === 'home' && (
          <div className="flex-1 overflow-y-auto hide-scroll pb-24 relative bg-gray-50">
            
            {/* Top Header (Logo + Icons + Search) Overlapping Hero */}
            <div className="absolute top-0 left-0 right-0 z-50 flex flex-col p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
              <div className="flex justify-between items-center mb-4">
                {/* Brand Logo */}
                <div className="bg-white/95 px-2 py-1.5 rounded-xl shadow-sm backdrop-blur-sm flex items-center">
                  <img src="mgs-logo.png" alt="MGS Bazaar" className="h-7 object-contain" />
                </div>
                {/* Right Action Icons */}
                <div className="flex items-center gap-3.5">
                  <button className="text-white hover:text-red-400 transition-colors drop-shadow-md">
                    <Heart className="w-6 h-6" />
                  </button>
                  <button className="text-white hover:text-blue-400 transition-colors drop-shadow-md">
                    <Share2 className="w-6 h-6" />
                  </button>
                  <button className="text-white hover:text-emerald-400 transition-colors drop-shadow-md relative">
                    <ShoppingCart className="w-6 h-6" />
                    <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">3</span>
                  </button>
                </div>
              </div>
              
              {/* Search Bar inside Hero Overlay */}
              <div className="relative z-10 flex items-center bg-white/20 backdrop-blur-md rounded-2xl p-1 shadow-inner border border-white/30">
                <Search className="w-5 h-5 ml-3 text-white/90" />
                <input type="text" placeholder="Search the globe..." className="bg-transparent border-none outline-none text-white placeholder-white/80 text-sm w-full p-3" />
              </div>
            </div>

            {/* Full Screen Auto Change Hero Banners */}
            <div className="relative w-full h-[65vh] bg-gray-900 overflow-hidden rounded-b-[40px] shadow-xl shrink-0">
              {homeHeroBanners.map((banner, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentHomeBanner ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                  <img src={banner.bg} alt={banner.title} className="w-full h-full object-cover opacity-80 mix-blend-overlay" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                  <div className="absolute bottom-10 left-0 p-6 w-full">
                    <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-md mb-3 inline-block shadow-sm border border-white/30 tracking-widest">
                      {banner.badge}
                    </span>
                    <h1 className="text-3xl font-extrabold text-white leading-tight mb-2 shadow-black drop-shadow-2xl">{banner.title}</h1>
                    <p className="text-gray-200 text-sm font-medium mb-6 max-w-[280px] drop-shadow-md">{banner.desc}</p>
                    <button className="cta-btn-hover bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-none text-sm font-bold py-3.5 px-6 rounded-xl shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)] flex items-center gap-2 w-max transition-all">
                      {banner.cta} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              
              {/* Banner Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                {homeHeroBanners.map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentHomeBanner ? 'w-6 bg-white' : 'w-1.5 bg-white/40'}`}></div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-3 px-4 -mt-6 relative z-20 mb-8">
              {[
                { icon: Globe, label: "Countries", color: "bg-blue-500", tab: 'countries' },
                { icon: Users, label: "Manpower", color: "bg-indigo-500", tab: 'manpower' },
                { icon: Package, label: "Goods", color: "bg-orange-500", tab: 'goods' },
                { icon: Briefcase, label: "Services", color: "bg-emerald-500", tab: 'services' }
              ].map((item, i) => (
                <button key={i} onClick={() => setActiveTab(item.tab)} className="flex flex-col items-center bg-white rounded-2xl p-3 shadow-lg shadow-gray-200/50 border border-gray-100 hover:scale-105 transition-transform">
                  <div className={`${item.color} w-10 h-10 rounded-full flex items-center justify-center text-white mb-2 shadow-sm`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-700">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Trending Section */}
            <div className="px-4 mb-6">
              <div className="flex justify-between items-end mb-4">
                <h2 className="text-lg font-extrabold text-gray-900">Trending Global</h2>
                <span className="text-xs font-bold text-blue-600">View All</span>
              </div>
              <div className="flex gap-4 overflow-x-auto hide-scroll pb-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="min-w-[240px] bg-white rounded-2xl p-4 shadow-sm border border-gray-100 shrink-0">
                    <div className="flex justify-between items-start mb-3">
                      <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-1 rounded">HOT JOBS</span>
                      <span className="text-xs text-gray-400">Dubai, UAE</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">Senior Civil Engineer</h3>
                    <p className="text-xs text-gray-500 mb-3">Construction & Infrastructure</p>
                    <button className="w-full py-2 bg-gray-50 text-blue-600 text-xs font-bold rounded-xl border border-gray-100">Apply Now</button>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        )}

        {/* ======================================= */}
        {/* 2. MENU LAYOUT (SLIDABLE TABS)          */}
        {/* ======================================= */}
        {(activeTab === 'countries' || activeTab === 'manpower' || activeTab === 'goods' || activeTab === 'services' || activeTab === 'business') && (
          <div className="flex-1 flex flex-col relative z-20">
            {/* Top Search & Filter Bar */}
            <div className="bg-white px-4 pt-4 pb-2 shrink-0 border-b border-gray-100 z-30">
              <div className="flex items-center bg-gray-50 rounded-2xl p-1 mb-4 border border-gray-200 focus-within:border-blue-400 focus-within:ring-2 ring-blue-100 transition-all">
                <Search className="w-5 h-5 ml-3 text-gray-400" />
                <input type="text" placeholder="Search marketplace..." className="bg-transparent border-none outline-none text-gray-700 text-sm w-full p-3" />
              </div>

              {/* Slidable Horizontal Tabs */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setTabStartIndex(Math.max(0, tabStartIndex - 1))}
                  className="w-8 h-10 flex items-center justify-center bg-gray-50 rounded-xl text-gray-500 disabled:opacity-30 shrink-0"
                  disabled={tabStartIndex === 0}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                <div className="flex-1 flex gap-2 overflow-hidden">
                  {tabs.slice(tabStartIndex, tabStartIndex + visibleTabsCount).map((tab) => {
                    const isActive = activeTab === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button 
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-1/3 flex flex-col items-center justify-center py-2.5 rounded-xl transition-all ${
                          isActive 
                            ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-500 shadow-sm' 
                            : 'bg-white border border-gray-200 text-gray-500'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-bold ${isActive ? 'text-blue-700' : 'text-gray-500'}`}>
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button 
                  onClick={() => setTabStartIndex(Math.min(tabs.length - visibleTabsCount, tabStartIndex + 1))}
                  className="w-8 h-10 flex items-center justify-center bg-gray-50 rounded-xl text-gray-500 disabled:opacity-30 shrink-0"
                  disabled={tabStartIndex >= tabs.length - visibleTabsCount}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Sub-content Area with proper scrolling */}
            <div className="flex-1 overflow-y-auto hide-scroll bg-gray-50 relative pb-24">
              
              {/* --- TAB: MANPOWER (With Hero Banners) --- */}
              {activeTab === 'manpower' && (
                <div className="flex flex-col h-full">
                  {/* Auto Sliding Hero Banners for Manpower */}
                  <div className="relative w-full h-[32vh] bg-gray-900 overflow-hidden shrink-0">
                    {manpowerBanners.map((banner, index) => (
                      <div 
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentBanner ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                      >
                        <img src={banner.img} alt={banner.title} className="w-full h-full object-cover opacity-60 mix-blend-overlay" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
                        <div className="absolute bottom-6 left-0 p-5 w-full flex justify-between items-end">
                          <div>
                            <span className="bg-red-500 text-white text-[9px] font-black px-2 py-1 rounded flex items-center gap-1 w-max mb-2 shadow-sm">
                              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span> {banner.tag}
                            </span>
                            <h2 className="text-2xl font-black text-white leading-tight mb-1 flex items-center gap-2">
                              {banner.title} <span className="text-xl drop-shadow-md">{banner.icon}</span>
                            </h2>
                            <p className="text-gray-300 text-xs font-semibold">{banner.subtitle}</p>
                          </div>
                          <button className="cta-btn-hover bg-white/20 backdrop-blur-md text-white border border-white/40 text-xs font-bold py-2.5 px-4 rounded-xl shadow-sm shrink-0">
                            {banner.cta}
                          </button>
                        </div>
                      </div>
                    ))}
                    {/* Banner Dots */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-1">
                      {manpowerBanners.map((_, i) => (
                        <div key={i} className={`h-1 rounded-full transition-all ${i === currentBanner ? 'w-4 bg-white' : 'w-1 bg-white/30'}`}></div>
                      ))}
                    </div>
                  </div>

                  {/* Standard Grid below hero */}
                  <div className="p-4 grid grid-cols-2 gap-3 content-start">
                    {[
                      { icon: <Briefcase className="text-indigo-600 w-6 h-6" />, title: "Find Jobs", desc: "1M+ Global Openings", color: "bg-indigo-50" },
                      { icon: <Users className="text-blue-600 w-6 h-6" />, title: "Hire Staff", desc: "Verified Candidates", color: "bg-blue-50" },
                      { icon: <CheckCircle className="text-emerald-600 w-6 h-6" />, title: "Interviews", desc: "Walk-ins & Online", color: "bg-emerald-50" },
                      { icon: <Globe className="text-orange-600 w-6 h-6" />, title: "Immigration", desc: "Visa & PR Help", color: "bg-orange-50" },
                    ].map((item, idx) => (
                      <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-start hover:border-indigo-200 transition-colors">
                        <div className={`p-2 rounded-xl ${item.color} mb-3`}>{item.icon}</div>
                        <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                        <p className="text-[10px] text-gray-500 font-medium">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* --- TAB: GOODS (Products Mock Data) --- */}
              {activeTab === 'goods' && (
                <div className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="font-extrabold text-gray-900">Featured Products</h2>
                    <span className="text-xs font-bold text-blue-600">Filters</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {mockProducts.map((product) => (
                      <div key={product.id} onClick={() => { setSelectedProduct(product); setActiveTab('product_detail'); }} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative cursor-pointer">
                        <img src={product.img} alt={product.name} className="w-full h-32 object-cover" />
                        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 shadow-sm text-yellow-600">
                          <Star className="w-3 h-3 fill-current" /> {product.rating}
                        </div>
                        <div className="p-3">
                          <h3 className="font-bold text-gray-900 text-xs mb-1 truncate">{product.name}</h3>
                          <p className="text-[10px] text-gray-500 mb-2 truncate">{product.desc}</p>
                          <div className="flex justify-between items-center">
                            <span className="font-black text-gray-900">{product.price}</span>
                            <button className="bg-orange-50 text-orange-600 p-1.5 rounded-lg border border-orange-100">
                              <ShoppingCart className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* --- TAB: COUNTRIES (The Core Hub) --- */}
              {activeTab === 'countries' && !selectedCountry && (
                <div className="flex flex-col h-full relative">
                  
                  {/* Sticky Glassmorphism Continent Filters */}
                  <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100/50 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] px-4 py-3 shrink-0">
                    <div className="flex gap-2 overflow-x-auto hide-scroll items-center">
                      {['All', 'Asia', 'Middle East', 'Europe', 'Americas', 'Africa', 'Oceania'].map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setActiveCountryFilter(filter)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                            activeCountryFilter === filter 
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md' 
                              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Countries Grid (3 Columns) */}
                  <div className="p-4 grid grid-cols-3 gap-3 content-start">
                    {getFilteredCountries().map((country, idx) => (
                      <div 
                        key={idx} 
                        className="bg-white rounded-2xl flex flex-col items-center justify-between p-3 shadow-sm border border-gray-100 border-b-[4px] border-b-gray-200"
                      >
                        {/* 3D Static Light Flag Icon */}
                        <div className="w-14 h-14 rounded-full overflow-hidden shadow-[inset_0_-4px_6px_rgba(0,0,0,0.2),_0_4px_10px_rgba(0,0,0,0.1)] mb-2 shrink-0 bg-gray-100 flex items-center justify-center">
                          <img 
                            src={`https://flagcdn.com/w160/${country.code}.png`}
                            alt={country.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="text-center w-full">
                          <h3 className="font-extrabold text-gray-900 text-xs mb-0.5 truncate w-full px-1">{country.name}</h3>
                          <p className="text-[9px] text-gray-500 font-medium truncate w-full mb-2">{country.region}</p>
                        </div>
                        
                        {/* Dynamic Popular Category Tag */}
                        <span className="bg-blue-50 text-blue-600 text-[8px] font-bold px-2 py-1 rounded-md w-full text-center border border-blue-100 truncate">
                          {country.code === 'ae' || country.code === 'sa' ? 'TRADE & JOBS' : 
                           country.code === 'ca' || country.code === 'au' ? 'PR & STUDY' : 
                           'OPPORTUNITIES'}
                        </span>

                        <button 
                          onClick={() => setSelectedCountry(country)}
                          className="mt-3 w-full bg-transparent border border-gray-200 text-indigo-600 text-[10px] font-bold py-1.5 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition-colors"
                        >
                          Explore
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Other Placeholders */}
              {(activeTab === 'services' || activeTab === 'business') && (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-400">
                  <Package className="w-12 h-12 mb-3 text-gray-300" />
                  <p>Content for {activeTab} coming soon.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* 3. PRODUCT DETAILS PAGE                 */}
        {/* ======================================= */}
        {activeTab === 'product_detail' && selectedProduct && (
          <div className="flex-1 flex flex-col bg-white overflow-hidden z-50">
            <div className="relative h-72 shrink-0">
              <button onClick={() => setActiveTab('goods')} className="absolute top-4 left-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 shadow-md">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <img src={selectedProduct.img} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1 overflow-y-auto hide-scroll p-5 pb-24">
              <div className="flex justify-between items-start mb-2">
                <h1 className="text-2xl font-black text-gray-900">{selectedProduct.name}</h1>
                <span className="text-2xl font-black text-blue-600">{selectedProduct.price}</span>
              </div>
              
              <div className="flex items-center gap-2 mb-6 text-sm">
                <div className="flex text-yellow-500"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                <span className="font-bold text-gray-700">{selectedProduct.rating} Rating</span>
              </div>

              <h3 className="font-bold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {selectedProduct.desc} This is a premium quality product sourced directly from certified global manufacturers. It ensures maximum durability, safety, and comfort for long-term use in demanding environments.
              </p>
            </div>

            {/* Sticky Buy Button */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
              <button onClick={() => setActiveTab('checkout')} className="cta-btn-hover w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-4 rounded-2xl shadow-lg flex justify-center items-center gap-2">
                Buy Now <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* 4. CHECKOUT PAGE                        */}
        {/* ======================================= */}
        {activeTab === 'checkout' && (
          <div className="flex-1 flex flex-col bg-gray-50 overflow-hidden z-50">
            <div className="bg-white p-4 flex items-center gap-3 border-b border-gray-100 shrink-0">
              <button onClick={() => setActiveTab('product_detail')} className="p-2"><ChevronLeft className="w-6 h-6" /></button>
              <h1 className="text-lg font-bold text-gray-900">Checkout</h1>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
              
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 text-sm">Order Summary</h3>
                <div className="flex gap-3">
                  <img src={selectedProduct?.img} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{selectedProduct?.name}</p>
                    <p className="text-gray-500 text-xs">Qty: 1</p>
                    <p className="font-black text-blue-600 text-sm">{selectedProduct?.price}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 text-sm">Shipping Details</h3>
                <input type="text" placeholder="Full Name" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 mb-3 text-sm outline-none focus:border-blue-500" />
                <textarea placeholder="Delivery Address" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-blue-500" rows={3}></textarea>
              </div>

              <button onClick={handleCheckout} className="cta-btn-hover w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-4 rounded-2xl shadow-lg mt-6">
                Confirm & Pay
              </button>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* 5. CHECKOUT SUCCESS                     */}
        {/* ======================================= */}
        {activeTab === 'checkout_success' && (
          <div className="flex-1 flex flex-col items-center justify-center bg-emerald-50 z-50">
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white mb-6 shadow-xl shadow-emerald-200">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h1 className="text-2xl font-black text-emerald-900 mb-2">Order Confirmed!</h1>
            <p className="text-emerald-700 text-sm">Redirecting to home...</p>
          </div>
        )}

        {/* ======================================= */}
        {/* 6. ACCOUNT / LOGIN / DASHBOARD          */}
        {/* ======================================= */}
        {activeTab === 'account' && (
          <div className="flex-1 flex flex-col bg-gray-50 overflow-hidden z-50">
            {!isLoggedIn ? (
              // LOGIN STATE
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                  <Lock className="w-8 h-8 text-blue-600" />
                </div>
                <h1 className="text-2xl font-black text-gray-900 mb-2">Welcome Back</h1>
                <p className="text-gray-500 text-sm mb-8">Sign in to access your global dashboard, saved jobs, and track orders.</p>
                
                <div className="w-full space-y-3 mb-6">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="email" placeholder="Email Address" className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:border-blue-500 shadow-sm" />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="password" placeholder="Password" className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:border-blue-500 shadow-sm" />
                  </div>
                </div>

                <button onClick={() => setIsLoggedIn(true)} className="cta-btn-hover w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg mb-4">
                  Sign In
                </button>
                <p className="text-sm font-bold text-gray-500">Don't have an account? <span className="text-blue-600">Sign Up</span></p>
              </div>
            ) : (
              // LOGGED IN DASHBOARD
              <div className="flex-1 overflow-y-auto hide-scroll pb-24">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 pt-12 pb-8 rounded-b-[40px] text-white shadow-lg">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30 text-2xl">
                      JD
                    </div>
                    <div>
                      <h1 className="text-xl font-black">John Doe</h1>
                      <p className="text-white/80 text-sm flex items-center gap-1"><MapPin className="w-3 h-3" /> Dubai, UAE</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20">
                    <div className="text-center"><p className="text-2xl font-black">12</p><p className="text-[10px] text-white/80 uppercase tracking-wide font-bold">Applications</p></div>
                    <div className="text-center border-x border-white/20"><p className="text-2xl font-black">3</p><p className="text-[10px] text-white/80 uppercase tracking-wide font-bold">Orders</p></div>
                    <div className="text-center"><p className="text-2xl font-black">5</p><p className="text-[10px] text-white/80 uppercase tracking-wide font-bold">Saved</p></div>
                  </div>
                </div>

                <div className="p-4 space-y-3 mt-4">
                  <button className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between text-gray-700 font-bold">
                    <div className="flex items-center gap-3"><FileText className="w-5 h-5 text-indigo-500" /> My Applications</div>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </button>
                  <button className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between text-gray-700 font-bold">
                    <div className="flex items-center gap-3"><Package className="w-5 h-5 text-orange-500" /> My Orders</div>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </button>
                  <button className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between text-gray-700 font-bold">
                    <div className="flex items-center gap-3"><CreditCard className="w-5 h-5 text-emerald-500" /> Payment Methods</div>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </button>
                  
                  {/* PWA Install Button inside Account settings */}
                  {showInstallPrompt && (
                    <button className="w-full bg-blue-50 border border-blue-200 p-4 rounded-2xl flex items-center justify-between text-blue-700 font-bold mt-4">
                      <div className="flex items-center gap-3"><MonitorSmartphone className="w-5 h-5" /> Install App on Device</div>
                    </button>
                  )}

                  <button onClick={() => setIsLoggedIn(false)} className="w-full bg-red-50 p-4 rounded-2xl border border-red-100 flex items-center gap-3 text-red-600 font-bold mt-6">
                    <LogOut className="w-5 h-5" /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================================= */}
        {/* 7. COUNTRY DETAIL PAGE (Opportunity Hub)*/}
        {/* ======================================= */}
        {selectedCountry && activeTab === 'countries' && (
          <div className="absolute inset-0 bg-gray-50 z-50 flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="bg-white px-4 pt-6 pb-4 border-b border-gray-200 flex items-center gap-4 shrink-0 shadow-sm relative z-10">
              <button 
                onClick={() => setSelectedCountry(null)}
                className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-full text-gray-600 hover:bg-gray-100"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <div className="flex items-center gap-3 flex-1">
                <div className="w-12 h-12 rounded-full overflow-hidden shadow-inner bg-gray-100 shrink-0">
                  <img src={`https://flagcdn.com/w160/${selectedCountry.code}.png`} alt={selectedCountry.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-gray-900 leading-tight uppercase">{selectedCountry.name}</h2>
                  <p className="text-xs font-bold text-gray-500">{selectedCountry.region}</p>
                </div>
              </div>
            </div>

            {/* Deep Marketplace Categories */}
            <div className="flex-1 overflow-y-auto hide-scroll p-4 pb-24 space-y-4 relative">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 rounded-2xl text-white shadow-lg relative overflow-hidden mb-6">
                <div className="relative z-10">
                  <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded-md mb-2 inline-block">MGS BAZAAR</span>
                  <h3 className="text-xl font-black mb-1">Explore Opportunities</h3>
                  <p className="text-sm text-blue-100">Direct connections to employers, institutions, and markets in {selectedCountry.name}.</p>
                </div>
              </div>

              {countryMarketplaceServices.map((category, idx) => (
                <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4">
                  <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex items-center gap-3">
                    <div className="p-2 bg-white rounded-xl shadow-sm text-blue-600">
                      {category.icon}
                    </div>
                    <h3 className="font-extrabold text-gray-900 text-sm tracking-wide">{category.title}</h3>
                  </div>
                  <div className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {category.items.map((item, itemIdx) => (
                        <span key={itemIdx} className="bg-gray-50 border border-gray-100 text-gray-600 text-xs font-medium px-3 py-1.5 rounded-lg">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* 8. MAIN MEGA MENU EXPLORER              */}
        {/* ======================================= */}
        {activeTab === 'menu' && (
          <div className="flex-1 flex flex-col bg-gray-50 overflow-hidden z-50">
            <div className="bg-white px-5 py-6 border-b border-gray-100 shrink-0 shadow-sm flex items-center justify-between">
              <h1 className="text-2xl font-black text-gray-900">Menu</h1>
              <div className="bg-gray-100 p-2 rounded-full cursor-pointer hover:bg-gray-200 transition">
                <Search className="w-5 h-5 text-gray-600" />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-24 hide-scroll">
              
              {}
              <div 
                onClick={() => setActiveTab('account')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-5 text-white shadow-[0_10px_25px_-5px_rgba(79,70,229,0.4)] flex items-center gap-4 cursor-pointer hover:scale-[1.02] transition-transform border border-blue-500/30 relative overflow-hidden"
              >
                {/* Background Glow */}
                <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/30 text-xl shadow-inner z-10 shrink-0">
                  {isLoggedIn ? <span className="font-black">JD</span> : <UserPlus className="w-6 h-6" />}
                </div>
                
                <div className="flex-1 z-10">
                  <span className="bg-blue-800/60 text-blue-100 text-[9px] font-black px-2 py-1 rounded-md mb-1.5 inline-block border border-blue-400/30 uppercase tracking-widest">
                    {isLoggedIn ? 'LOGGED IN' : 'GUEST USER'}
                  </span>
                  <h2 className="text-lg font-black leading-tight">{isLoggedIn ? 'John Doe' : 'Login / Register'}</h2>
                  <p className="text-blue-100 text-[10px] font-medium mt-0.5">{isLoggedIn ? 'View Dashboard & Orders' : 'Access your global dashboard'}</p>
                </div>
                
                <ChevronRight className="w-5 h-5 text-white/60 z-10" />
              </div>

              {}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                {[
                  { icon: Home, label: "Home", tab: 'home', color: "text-blue-600", bg: "bg-blue-50" },
                  { icon: Globe, label: "Countries Explorer", tab: 'countries', color: "text-indigo-600", bg: "bg-indigo-50" },
                  { icon: Users, label: "Manpower & Career", tab: 'manpower', color: "text-blue-500", bg: "bg-blue-50" },
                  { icon: Package, label: "Goods Marketplace", tab: 'goods', color: "text-orange-500", bg: "bg-orange-50" },
                  { icon: Briefcase, label: "Global Services", tab: 'services', color: "text-emerald-500", bg: "bg-emerald-50" },
                  { icon: Building2, label: "Business Hub", tab: 'business', color: "text-gray-600", bg: "bg-gray-50" },
                ].map((item, i) => (
                  <button 
                    key={i} 
                    onClick={() => { setActiveTab(item.tab); setSelectedCountry(null); }}
                    className="w-full flex items-center gap-4 p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <span className="font-extrabold text-gray-700 flex-1 text-left text-sm">{item.label}</span>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </button>
                ))}
              </div>

              {}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                {[
                  { icon: Share2, label: "Invite Friends", color: "text-purple-500", bg: "bg-purple-50" },
                  { icon: ShieldCheck, label: "Privacy & Legal", color: "text-teal-500", bg: "bg-teal-50" },
                  { icon: Mail, label: "Support & Contact", color: "text-rose-500", bg: "bg-rose-50" },
                ].map((item, i) => (
                  <button key={i} className="w-full flex items-center gap-4 p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <span className="font-bold text-gray-700 flex-1 text-left text-sm">{item.label}</span>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </button>
                ))}
              </div>

            </div>
          </div>
        )}

      </div>

      {/* ======================================= */}
      {/* GLOBAL FOOTER NAVIGATION                */}
      {/* ======================================= */}
      <div className="bg-white border-t border-gray-200 shrink-0 pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-4px_10px_rgba(0,0,0,0.03)] z-[100] relative">
        <div className="flex justify-around items-center px-2 py-2">
          
          <button onClick={() => { setActiveTab('home'); setSelectedCountry(null); }} className={`flex flex-col items-center p-2 min-w-0 flex-1 ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Home className={`w-5 h-5 mb-1 ${activeTab === 'home' ? 'stroke-[2.5px] scale-110' : ''} transition-all`} />
            <span className="text-[9px] font-bold truncate w-full text-center">Home</span>
          </button>
          
          <button onClick={() => { setActiveTab('countries'); setSelectedCountry(null); }} className={`flex flex-col items-center p-2 min-w-0 flex-1 ${activeTab === 'countries' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Globe className={`w-5 h-5 mb-1 ${activeTab === 'countries' ? 'stroke-[2.5px] scale-110' : ''} transition-all`} />
            <span className="text-[9px] font-bold truncate w-full text-center">Countries</span>
          </button>
          
          <button onClick={() => { setActiveTab('manpower'); setSelectedCountry(null); }} className={`flex flex-col items-center p-2 min-w-0 flex-1 ${activeTab === 'manpower' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Users className={`w-5 h-5 mb-1 ${activeTab === 'manpower' ? 'stroke-[2.5px] scale-110' : ''} transition-all`} />
            <span className="text-[9px] font-bold truncate w-full text-center">Manpower</span>
          </button>
          
          <button onClick={() => { setActiveTab('goods'); setSelectedCountry(null); }} className={`flex flex-col items-center p-2 min-w-0 flex-1 ${activeTab === 'goods' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Package className={`w-5 h-5 mb-1 ${activeTab === 'goods' ? 'stroke-[2.5px] scale-110' : ''} transition-all`} />
            <span className="text-[9px] font-bold truncate w-full text-center">Goods</span>
          </button>
          
          <button onClick={() => { setActiveTab('services'); setSelectedCountry(null); }} className={`flex flex-col items-center p-2 min-w-0 flex-1 ${activeTab === 'services' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Briefcase className={`w-5 h-5 mb-1 ${activeTab === 'services' ? 'stroke-[2.5px] scale-110' : ''} transition-all`} />
            <span className="text-[9px] font-bold truncate w-full text-center">Services</span>
          </button>

          <button onClick={() => { setActiveTab('menu'); setSelectedCountry(null); }} className={`flex flex-col items-center p-2 min-w-0 flex-1 ${activeTab === 'menu' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Menu className={`w-5 h-5 mb-1 ${activeTab === 'menu' ? 'stroke-[2.5px] scale-110' : ''} transition-all`} />
            <span className="text-[9px] font-bold truncate w-full text-center">Menu</span>
          </button>

        </div>
      </div>

    </div>
  );
}