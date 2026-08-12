"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Home, Users, Package, Briefcase, Menu, Search, 
  ChevronRight, ChevronDown, ChevronLeft, GraduationCap, PlaneTakeoff, 
  Globe2, Building2, Store, Handshake, Info, MoreHorizontal,
  Ship, UserPlus, Factory, BriefcaseBusiness, MapPin,
  Globe, Earth, Mic, Sparkles, Filter, ShieldCheck, Zap
} from 'lucide-react';


// --- DATA STRUCTURES ---

const menuItems = [
  { id: 'countries_explorer', label: 'Countries', icon: <Earth />, color: 'from-emerald-400 to-teal-600' },
  { id: 'manpower_career', label: 'Manpower', icon: <Users />, color: 'from-blue-500 to-indigo-600' },
  { id: 'goods', label: 'Goods', icon: <Package />, color: 'from-orange-400 to-red-500' },
  { id: 'services', label: 'Services', icon: <Briefcase />, color: 'from-purple-500 to-pink-600' },
  { id: 'business', label: 'Business', icon: <Building2 />, color: 'from-gray-700 to-gray-900' },
  { id: 'partners', label: 'Partners', icon: <Handshake />, color: 'from-cyan-500 to-blue-500' },
];

const manpowerSubMenu = [
  { category: 'Jobs', icon: <BriefcaseBusiness />, color: 'from-blue-400 to-blue-600', bulletColor: 'from-blue-300 to-blue-500', items: ['Find Jobs', 'Latest Jobs', 'International', 'Domestic', 'Remote', 'Contract', 'Featured'] },
  { category: 'Placement & Recruitment', icon: <UserPlus />, color: 'from-indigo-400 to-indigo-600', bulletColor: 'from-indigo-300 to-indigo-500', items: ['Job Placement', 'Overseas Placement', 'Recruitment', 'Staffing', 'Manpower Supply', 'Outsourcing'] },
  { category: 'Manpower', icon: <Users />, color: 'from-cyan-400 to-cyan-600', bulletColor: 'from-cyan-300 to-cyan-500', items: ['Skilled', 'Semi-Skilled', 'Unskilled', 'Professional', 'Temporary', 'Contract'] },
  { category: 'Education', icon: <GraduationCap />, color: 'from-emerald-400 to-emerald-600', bulletColor: 'from-emerald-300 to-emerald-500', items: ['Study Abroad', 'Admissions', 'Universities', 'Colleges', 'Courses', 'Language Training'] },
  { category: 'Training & Skills', icon: <Zap />, color: 'from-yellow-400 to-orange-500', bulletColor: 'from-yellow-300 to-orange-400', items: ['Skill Development', 'Vocational', 'Job-Oriented', 'Certifications', 'Apprenticeships'] },
  { category: 'Global Mobility', icon: <Globe2 />, color: 'from-purple-400 to-purple-600', bulletColor: 'from-purple-300 to-purple-500', items: ['Work Abroad', 'Work Permit', 'Visa Assistance', 'Immigration', 'Relocation', 'Documentation'] }
];

const goodsSubMenu = [
  { category: 'Shop', icon: <Store />, color: 'from-orange-400 to-red-500', bulletColor: 'from-orange-300 to-red-400', items: ['All Products', 'New Arrivals', 'Best Sellers', 'Deals'] },
  { category: 'Categories', icon: <Search />, color: 'from-pink-400 to-rose-500', bulletColor: 'from-pink-300 to-rose-400', items: ['Electronics', 'Fashion', 'Home & Kitchen', 'Grocery', 'Personal Care', 'Lifestyle'] },
  { category: 'Business & Industrial', icon: <Factory />, color: 'from-slate-500 to-gray-700', bulletColor: 'from-slate-400 to-gray-500', items: ['Office Supplies', 'IT Equipment', 'Machinery', 'Tools', 'Electrical', 'Safety & PPE'] },
  { category: 'B2B Trade', icon: <Handshake />, color: 'from-blue-500 to-cyan-600', bulletColor: 'from-blue-400 to-cyan-500', items: ['Wholesale', 'Bulk Orders', 'RFQ', 'Suppliers', 'Manufacturers'] },
  { category: 'Import & Export', icon: <Ship />, color: 'from-teal-400 to-emerald-600', bulletColor: 'from-teal-300 to-emerald-500', items: ['Import', 'Export', 'Global Suppliers', 'Global Buyers'] },
  { category: 'Sell on MGS', icon: <Briefcase />, color: 'from-violet-500 to-purple-700', bulletColor: 'from-violet-400 to-purple-500', items: ['Become a Seller', 'Supplier Reg.', 'Manufacturer Reg.', 'Seller Dashboard'] }
];

const servicesSubMenu = [
  { category: 'Find Services', icon: <Search />, color: 'from-purple-500 to-fuchsia-600', bulletColor: 'from-purple-400 to-fuchsia-500', items: ['All Services', 'Popular', 'Nearby', 'Featured Providers'] },
  { category: 'Professional', icon: <BriefcaseBusiness />, color: 'from-blue-500 to-indigo-600', bulletColor: 'from-blue-400 to-indigo-500', items: ['Legal', 'Accounting', 'Consulting', 'HR', 'IT', 'Marketing', 'Design'] },
  { category: 'Business Services', icon: <Building2 />, color: 'from-slate-600 to-gray-800', bulletColor: 'from-slate-500 to-gray-600', items: ['Company Reg.', 'Business Setup', 'Payroll', 'HR Outsourcing', 'BPO'] },
  { category: 'Global Services', icon: <Globe />, color: 'from-cyan-500 to-blue-600', bulletColor: 'from-cyan-400 to-blue-500', items: ['Visa Services', 'Immigration', 'Travel', 'Relocation', 'Documentation'] },
  { category: 'Local Services', icon: <MapPin />, color: 'from-emerald-500 to-teal-600', bulletColor: 'from-emerald-400 to-teal-500', items: ['Home Services', 'Repair', 'Electrical', 'Plumbing', 'Cleaning', 'Maintenance'] },
  { category: 'Offer Services', icon: <ShieldCheck />, color: 'from-orange-500 to-red-600', bulletColor: 'from-orange-400 to-red-500', items: ['Become a Provider', 'Provider Reg.', 'Provider Dashboard'] }
];

const businessSubMenu = [
  { category: 'For Employers', icon: <Users />, color: 'from-blue-600 to-indigo-700', bulletColor: 'from-blue-400 to-indigo-500', items: ['Hire Manpower', 'Post a Job', 'Find Candidates', 'Recruitment Solutions', 'Dashboard'] },
  { category: 'For Suppliers', icon: <Package />, color: 'from-orange-500 to-red-600', bulletColor: 'from-orange-400 to-red-500', items: ['Sell Products', 'Find Buyers', 'Receive RFQs', 'Supplier Dashboard'] },
  { category: 'For Providers', icon: <Briefcase />, color: 'from-purple-500 to-pink-600', bulletColor: 'from-purple-400 to-pink-500', items: ['List Services', 'Find Customers', 'Provider Dashboard'] },
  { category: 'For Recruiters', icon: <UserPlus />, color: 'from-emerald-500 to-teal-600', bulletColor: 'from-emerald-400 to-teal-500', items: ['Registration', 'Candidate Sourcing', 'Job Requirements', 'Dashboard'] },
  { category: 'B2B Marketplace', icon: <Handshake />, color: 'from-slate-600 to-gray-800', bulletColor: 'from-slate-500 to-gray-600', items: ['Buy', 'Sell', 'RFQ', 'Procurement', 'Directory'] }
];

const countryData = [
  { region: 'Asia', countries: [
    { name: 'India', flag: '🇮🇳', jobs: 24500, employers: 1200, courses: 450, services: 890 },
    { name: 'UAE', flag: '🇦🇪', jobs: 18200, employers: 950, courses: 120, services: 650 },
    { name: 'Saudi Arabia', flag: '🇸🇦', jobs: 15400, employers: 820, courses: 90, services: 540 },
    { name: 'Singapore', flag: '🇸🇬', jobs: 8900, employers: 600, courses: 300, services: 420 },
    { name: 'Qatar', flag: '🇶🇦', jobs: 6500, employers: 310, courses: 45, services: 210 },
  ]},
  { region: 'Europe', countries: [
    { name: 'Germany', flag: '🇩🇪', jobs: 12450, employers: 840, courses: 560, services: 430 },
    { name: 'United Kingdom', flag: '🇬🇧', jobs: 14200, employers: 920, courses: 890, services: 750 },
    { name: 'France', flag: '🇫🇷', jobs: 9800, employers: 650, courses: 420, services: 380 },
    { name: 'Poland', flag: '🇵🇱', jobs: 7600, employers: 410, courses: 150, services: 220 },
  ]},
  { region: 'North America', countries: [
    { name: 'USA', flag: '🇺🇸', jobs: 45000, employers: 3200, courses: 1500, services: 2100 },
    { name: 'Canada', flag: '🇨🇦', jobs: 18500, employers: 1100, courses: 680, services: 890 },
  ]},
  { region: 'Oceania', countries: [
    { name: 'Australia', flag: '🇦🇺', jobs: 11200, employers: 780, courses: 450, services: 560 },
    { name: 'New Zealand', flag: '🇳🇿', jobs: 4500, employers: 290, courses: 180, services: 210 },
  ]}
];

const gccCountries = ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman', 'Bahrain'];


export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeMenuTab, setActiveMenuTab] = useState('countries_explorer');
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  
  const menuTabsRef = useRef<HTMLDivElement>(null);

  // Global Keyframes for Animated CTAs & Gradients
  const globalStyles = `
    @keyframes cta-gradient-pan {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    .cta-btn-hover {
      background-size: 200% 200%;
      background-image: linear-gradient(45deg, #2563eb, #8b5cf6, #ec4899, #2563eb);
      transition: all 0.3s ease;
    }
    .cta-btn-hover:hover, .cta-btn-hover:active {
      animation: cta-gradient-pan 2s ease infinite;
      box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
      transform: translateY(-1px) scale(0.98);
    }
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
    .scrollbar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    @keyframes ai-pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.7; transform: scale(1.1); }
    }
  `;

  // AI Typing Effect for Search
  const placeholders = ["Ask AI to find jobs...", "Search countries...", "Find best suppliers...", "Explore services..."];
  const [placeholderText, setPlaceholderText] = useState(placeholders[0]);
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % placeholders.length;
      setPlaceholderText(placeholders[i]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice search is not supported in this browser.");
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const formatNumber = (num: number) => {
    return num > 999 ? (num/1000).toFixed(1) + 'k' : num;
  };

  const CountriesExplorerUI = () => {
    const [selectedRegion, setSelectedRegion] = useState('All');
    const regions = ['All', 'Asia', 'Europe', 'Americas', 'Africa', 'Oceania', 'Middle East'];

    let allCountries = countryData.flatMap(r => r.countries);
    
    let filteredCountries = allCountries;
    if (selectedRegion !== 'All') {
      if (selectedRegion === 'Middle East') {
        filteredCountries = allCountries.filter(c => gccCountries.includes(c.name));
      } else if (selectedRegion === 'Americas') {
        filteredCountries = countryData.filter(r => r.region === 'North America' || r.region === 'South America').flatMap(r => r.countries);
      } else {
        filteredCountries = countryData.find(r => r.region === selectedRegion)?.countries || [];
      }
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      if (query === 'gulf' || query === 'middle east' || query === 'gcc') {
        filteredCountries = allCountries.filter(c => gccCountries.includes(c.name));
      } else {
        filteredCountries = allCountries.filter(c => c.name.toLowerCase().includes(query));
      }
    }

    return (
      <div className="flex flex-col h-full bg-[#f9fafb]">
        
        {/* Global Action Banner inside Countries */}
        <div className="px-4 py-3 bg-white border-b border-gray-100 flex overflow-x-auto scrollbar-hide snap-x gap-3">
            <button className="snap-start flex-none cta-btn-hover text-white text-xs font-bold py-2 px-4 rounded-xl shadow-sm flex items-center gap-1.5">
              <Globe2 className="w-4 h-4" /> Global Mobility
            </button>
            <button className="snap-start flex-none cta-btn-hover text-white text-xs font-bold py-2 px-4 rounded-xl shadow-sm flex items-center gap-1.5">
              <PlaneTakeoff className="w-4 h-4" /> Work Abroad
            </button>
            <button className="snap-start flex-none cta-btn-hover text-white text-xs font-bold py-2 px-4 rounded-xl shadow-sm flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" /> Study Abroad
            </button>
        </div>

        {/* Region Tabs */}
        <div className="px-4 py-4 flex overflow-x-auto scrollbar-hide gap-2">
          {regions.map(region => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedRegion === region 
                  ? 'bg-gray-900 text-white shadow-md scale-105' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Country Cards Grid */}
        <div className="flex-1 overflow-y-auto px-4 pb-32 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 content-start">
          {filteredCountries.length > 0 ? (
            filteredCountries.map((c, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-3 flex flex-col h-full hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-gray-300 transition-all duration-300 group">
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.7),_2px_4px_8px_rgba(0,0,0,0.1)] flex items-center justify-center text-2xl overflow-hidden group-hover:rotate-6 transition-transform">
                     {c.flag}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm truncate flex-1">{c.name}</h4>
                </div>

                <div className="bg-gray-50 rounded-xl border border-gray-100 p-2 mb-3 flex flex-col gap-1.5">
                  <div className="flex justify-between items-center min-w-0">
                    <span className="text-[10px] text-gray-500 font-medium">Jobs</span>
                    <span className="text-xs font-bold text-blue-600 truncate">{formatNumber(c.jobs)}</span>
                  </div>
                  <div className="h-px bg-gray-200/60 w-full"></div>
                  <div className="flex justify-between items-center min-w-0">
                    <span className="text-[10px] text-gray-500 font-medium">Courses</span>
                    <span className="text-xs font-bold text-emerald-600 truncate">{formatNumber(c.courses)}</span>
                  </div>
                  <div className="h-px bg-gray-200/60 w-full"></div>
                  <div className="flex justify-between items-center min-w-0">
                    <span className="text-[10px] text-gray-500 font-medium">Services</span>
                    <span className="text-xs font-bold text-purple-600 truncate">{formatNumber(c.services)}</span>
                  </div>
                </div>

                <button className="w-full mt-auto py-2 cta-btn-hover bg-gray-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-sm">
                  Explore <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full py-10 text-center text-gray-500 text-sm">
              No countries found. Try adjusting your search.
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-300">
            <div className="text-5xl text-blue-600 mb-4 animate-bounce"><Home /></div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">HOME</h1>
            <p className="text-gray-600 max-w-sm">Overview of your daily metrics and quick actions. Welcome to the landing page.</p>
          </div>
        );
      case 'manpower':
        return (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-300">
            <div className="text-5xl text-indigo-600 mb-4"><Users /></div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">MANPOWER</h1>
            <p className="text-gray-600 max-w-sm">WORKFORCE GLOBAL MOBILITY PLATFORM</p>
          </div>
        );
      case 'goods':
        return (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-300">
            <div className="text-5xl text-orange-600 mb-4"><Package /></div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">GOODS</h1>
            <p className="text-gray-600 max-w-sm text-sm uppercase font-semibold">Global marketplace for customer to manufacturer lowest price timely delivery</p>
          </div>
        );
      case 'services':
        return (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-300">
            <div className="text-5xl text-purple-600 mb-4"><Briefcase /></div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">SERVICES</h1>
            <p className="text-gray-600 max-w-sm text-sm font-medium">FROM BIRTH TO DEATH, NAUKRI TO MARRIAGE, DIVORCE TO INVESTMENT ETC. GLOBAL LIFE AND MOBILITY OPERATING SYSTEM</p>
          </div>
        );
      case 'menu':
        const activeItemData = menuItems.find(i => i.id === activeMenuTab) || menuItems[0];

        return (
          <div className="flex flex-col h-full bg-[#f9fafb]">
            {/* AI Search Box */}
            <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 py-3 shadow-sm">
              <div className="relative p-[2px] rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-md" style={{ backgroundSize: '200% 200%', animation: 'cta-gradient-pan 3s ease infinite' }}>
                <div className="flex items-center bg-white rounded-xl overflow-hidden transition-all">
                  <div className="pl-3 pr-2 py-2.5 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-purple-600" style={{ animation: 'ai-pulse 2s infinite' }} />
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
                    className={`p-3 border-l border-gray-100 transition-colors ${
                      isListening ? 'text-red-500 bg-red-50 animate-pulse' : 'text-gray-400 hover:text-purple-600'
                    }`}
                  >
                    <Mic className={`w-5 h-5 ${isListening ? 'animate-bounce' : ''}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Horizontal Filter Tabs (3 per row) */}
            <div className="bg-white border-b border-gray-200 relative shadow-sm z-20 flex items-center">
              <button 
                onClick={() => menuTabsRef.current?.scrollBy({ left: -window.innerWidth * 0.8, behavior: 'smooth' })} 
                className="absolute left-0 z-20 h-full px-1.5 bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-blue-600 border-r border-gray-100"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div ref={menuTabsRef} className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory w-full py-2 px-6">
                {menuItems.map(item => (
                  <div key={item.id} className="flex-none w-1/3 snap-start px-1">
                    <button 
                      onClick={() => setActiveMenuTab(item.id)}
                      className={`w-full flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-300 relative overflow-hidden group ${
                        activeMenuTab === item.id 
                          ? 'bg-blue-50 border border-blue-200 shadow-sm scale-105' 
                          : 'bg-gray-50 border border-gray-100 hover:bg-gray-100'
                      }`}
                    >
                      {activeMenuTab === item.id && (
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500" />
                      )}
                      <div className={`w-8 h-8 mb-1 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shadow-sm`}>
                        {React.cloneElement(item.icon as React.ReactElement, { className: 'w-4 h-4 text-white' })}
                      </div>
                      <span className={`text-[10px] font-bold text-center truncate w-full ${activeMenuTab === item.id ? 'text-blue-700' : 'text-gray-600'}`}>
                        {item.label}
                      </span>
                    </button>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => menuTabsRef.current?.scrollBy({ left: window.innerWidth * 0.8, behavior: 'smooth' })} 
                className="absolute right-0 z-20 h-full px-1.5 bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-blue-600 border-l border-gray-100"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Render Tab Content Below */}
            {activeItemData.id === 'countries_explorer' ? (
              <CountriesExplorerUI />
            ) : (
              <div className="flex-1 overflow-y-auto p-4 bg-[#f9fafb] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 content-start">
                
                {/* Dynamic Data Selection */}
                {(() => {
                  let subMenuData: any[] = [];
                  if (activeItemData.id === 'manpower_career') subMenuData = manpowerSubMenu;
                  else if (activeItemData.id === 'goods') subMenuData = goodsSubMenu;
                  else if (activeItemData.id === 'services') subMenuData = servicesSubMenu;
                  else if (activeItemData.id === 'business') subMenuData = businessSubMenu;

                  if (subMenuData.length === 0) {
                      return (
                        <div className="col-span-full py-20 text-center text-gray-500 flex flex-col items-center">
                           <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${activeItemData.color} flex items-center justify-center mb-4 opacity-50`}>
                             {React.cloneElement(activeItemData.icon as React.ReactElement, { className: 'w-8 h-8 text-white' })}
                           </div>
                           <p>Features coming soon to {activeItemData.label}</p>
                        </div>
                      )
                  }

                  return subMenuData.map((sub, idx) => (
                    <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-3 flex flex-col h-full hover:shadow-lg transition-all group">
                      
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br ${sub.color} shadow-inner flex items-center justify-center group-hover:scale-110 transition-transform`}>
                          {React.cloneElement(sub.icon, { className: 'w-4 h-4 text-white' })}
                        </div>
                        <h4 className="text-xs font-black text-gray-900 leading-tight line-clamp-2">{sub.category}</h4>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4 flex-1 content-start">
                        {sub.items.map((listItem: string, i: number) => (
                          <span key={i} className="inline-flex items-center px-1.5 py-0.5 rounded border border-gray-100 bg-gray-50 text-[9px] font-semibold text-gray-600">
                            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${sub.bulletColor} mr-1 shadow-sm`}></span>
                            {listItem}
                          </span>
                        ))}
                      </div>

                      <button className="w-full mt-auto py-2 cta-btn-hover bg-gray-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-sm">
                        Explore
                      </button>
                    </div>
                  ));
                })()}
              </div>
            )}
          </div>
        );
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-white relative overflow-hidden font-sans">
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col pb-[70px]">
        {renderContent()}
      </div>

      {/* Solid Rectangular Clean Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] z-50">
        <nav className="flex justify-around items-center px-2 py-2 pb-safe">
          
          <button onClick={() => setActiveTab('home')} className="flex flex-col items-center p-2 flex-1">
            <Home className={`w-6 h-6 mb-1 ${activeTab === 'home' ? 'text-blue-600 scale-110' : 'text-gray-400'} transition-all`} />
            <span className={`text-[10px] ${activeTab === 'home' ? 'text-blue-600 font-bold' : 'text-gray-500 font-medium'}`}>Home</span>
          </button>

          <button onClick={() => setActiveTab('manpower')} className="flex flex-col items-center p-2 flex-1">
            <Users className={`w-6 h-6 mb-1 ${activeTab === 'manpower' ? 'text-blue-600 scale-110' : 'text-gray-400'} transition-all`} />
            <span className={`text-[10px] ${activeTab === 'manpower' ? 'text-blue-600 font-bold' : 'text-gray-500 font-medium'}`}>Manpower</span>
          </button>

          <button onClick={() => setActiveTab('goods')} className="flex flex-col items-center p-2 flex-1">
            <Package className={`w-6 h-6 mb-1 ${activeTab === 'goods' ? 'text-blue-600 scale-110' : 'text-gray-400'} transition-all`} />
            <span className={`text-[10px] ${activeTab === 'goods' ? 'text-blue-600 font-bold' : 'text-gray-500 font-medium'}`}>Goods</span>
          </button>

          <button onClick={() => setActiveTab('services')} className="flex flex-col items-center p-2 flex-1">
            <Briefcase className={`w-6 h-6 mb-1 ${activeTab === 'services' ? 'text-blue-600 scale-110' : 'text-gray-400'} transition-all`} />
            <span className={`text-[10px] ${activeTab === 'services' ? 'text-blue-600 font-bold' : 'text-gray-500 font-medium'}`}>Services</span>
          </button>

          <button 
            onClick={() => {
              setActiveTab('menu');
              setActiveMenuTab('manpower_career'); // Reset to default submenu view to guarantee it works intuitively
            }} 
            className="flex flex-col items-center p-2 flex-1"
          >
            <Menu className={`w-6 h-6 mb-1 ${activeTab === 'menu' ? 'text-blue-600 scale-110' : 'text-gray-400'} transition-all`} />
            <span className={`text-[10px] ${activeTab === 'menu' ? 'text-blue-600 font-bold' : 'text-gray-500 font-medium'}`}>Menu</span>
          </button>

        </nav>
      </div>
    </div>
  );
}