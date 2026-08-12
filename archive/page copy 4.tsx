"use client";
import React, { useState, useEffect } from 'react';
import { Home, Users, Package, Briefcase, Menu, Search, BriefcaseBusiness, Globe, Handshake, ChevronRight, GraduationCap, PlaneTakeoff, Globe2, Building2, Earth, Sparkles, UserPlus, MapPin, ChevronLeft } from 'lucide-react';

const GlobalStyles = () => (
  <style>{`
    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    
    .cta-btn-hover {
      background-size: 200% 200%;
      transition: all 0.3s ease;
    }
    
    .cta-btn-hover:active,
    @media (hover: hover) and (pointer: fine) {
      .cta-btn-hover:hover {
        background-image: linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6);
        animation: gradientShift 3s ease infinite;
        color: white;
        transform: scale(0.98);
        border-color: transparent;
      }
    }
    
    .scrollbar-hide::-webkit-scrollbar {
        display: none;
    }
    .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }

    @keyframes ai-pulse {
      0% { border-color: #3b82f6; box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
      50% { border-color: #ec4899; box-shadow: 0 0 0 4px rgba(236, 72, 153, 0.1); }
      100% { border-color: #3b82f6; box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
    }
    .ai-search-border {
       animation: ai-pulse 3s infinite;
    }
  `}</style>
);

const countryData = [
  { continent: 'Asia', countries: [
    { name: 'India', flag: '🇮🇳', region: 'South Asia', tags: ['Jobs', 'Manpower', 'Education', 'Business', 'Services', 'Trade'], hashtags: '#TechJobs #Manpower #IT', popular: true },
    { name: 'UAE', flag: '🇦🇪', region: 'Middle East', tags: ['Jobs', 'Manpower', 'Visa', 'Relocation', 'Business', 'Trade', 'Services'], hashtags: '#GulfJobs #BusinessSetup', popular: true },
    { name: 'Saudi Arabia', flag: '🇸🇦', region: 'Middle East', tags: ['Jobs', 'Manpower', 'Visa', 'Business', 'Trade'], hashtags: '#Vision2030 #Jobs', popular: true },
    { name: 'Singapore', flag: '🇸🇬', region: 'Southeast Asia', tags: ['Jobs', 'Education', 'Business', 'Visa', 'Services'], hashtags: '#Finance #Tech', popular: false },
    { name: 'Qatar', flag: '🇶🇦', region: 'Middle East', tags: ['Jobs', 'Manpower', 'Relocation', 'Business', 'Services'], hashtags: '#GulfJobs #Construction', popular: false },
    { name: 'Japan', flag: '🇯🇵', region: 'East Asia', tags: ['Jobs', 'Education', 'Business', 'Trade'], hashtags: '#Tech #StudyInJapan', popular: true },
    { name: 'Malaysia', flag: '🇲🇾', region: 'Southeast Asia', tags: ['Jobs', 'Education', 'Visa', 'Business'], hashtags: '#StudyAbroad #Asia', popular: false },
  ]},
  { continent: 'Europe', countries: [
    { name: 'Germany', flag: '🇩🇪', region: 'Western Europe', tags: ['Jobs', 'Manpower', 'Education', 'Visa', 'Relocation', 'Business', 'Services'], hashtags: '#Jobs #StudyAbroad #WorkAbroad', popular: true },
    { name: 'United Kingdom', flag: '🇬🇧', region: 'Western Europe', tags: ['Jobs', 'Education', 'Visa', 'Business', 'Services'], hashtags: '#StudyInUK #Healthcare', popular: true },
    { name: 'France', flag: '🇫🇷', region: 'Western Europe', tags: ['Jobs', 'Education', 'Business', 'Trade'], hashtags: '#Study #Business', popular: false },
    { name: 'Poland', flag: '🇵🇱', region: 'Eastern Europe', tags: ['Jobs', 'Manpower', 'Visa', 'Business'], hashtags: '#WorkInEurope #IT', popular: true },
    { name: 'Italy', flag: '🇮🇹', region: 'Southern Europe', tags: ['Jobs', 'Education', 'Trade', 'Services'], hashtags: '#Design #Tourism', popular: false },
  ]},
  { continent: 'North America', countries: [
    { name: 'USA', flag: '🇺🇸', region: 'Northern America', tags: ['Jobs', 'Education', 'Visa', 'Business', 'Relocation', 'Services'], hashtags: '#AmericanDream #TechJobs', popular: true },
    { name: 'Canada', flag: '🇨🇦', region: 'Northern America', tags: ['Jobs', 'Education', 'Visa', 'Immigration', 'Relocation', 'Business', 'Services'], hashtags: '#PR #StudyInCanada', popular: true },
    { name: 'Mexico', flag: '🇲🇽', region: 'Central America', tags: ['Jobs', 'Trade', 'Business', 'Manpower'], hashtags: '#Trade #Manufacturing', popular: false },
  ]},
  { continent: 'South America', countries: [
    { name: 'Brazil', flag: '🇧🇷', region: 'South America', tags: ['Jobs', 'Business', 'Trade', 'Services'], hashtags: '#LatAm #AgriTrade', popular: true },
    { name: 'Argentina', flag: '🇦🇷', region: 'South America', tags: ['Jobs', 'Education', 'Services'], hashtags: '#Tech #Study', popular: false },
  ]},
  { continent: 'Africa', countries: [
    { name: 'South Africa', flag: '🇿🇦', region: 'Southern Africa', tags: ['Jobs', 'Business', 'Trade', 'Services'], hashtags: '#Mining #Business', popular: true },
    { name: 'Nigeria', flag: '🇳🇬', region: 'West Africa', tags: ['Jobs', 'Business', 'Trade', 'Education'], hashtags: '#Tech #Trade', popular: false },
    { name: 'Egypt', flag: '🇪🇬', region: 'North Africa', tags: ['Jobs', 'Manpower', 'Business', 'Trade'], hashtags: '#Construction #Trade', popular: true },
  ]},
  { continent: 'Oceania', countries: [
    { name: 'Australia', flag: '🇦🇺', region: 'Australia & NZ', tags: ['Jobs', 'Education', 'Visa', 'Immigration', 'Relocation', 'Business'], hashtags: '#WorkInOz #StudyAbroad', popular: true },
    { name: 'New Zealand', flag: '🇳🇿', region: 'Australia & NZ', tags: ['Jobs', 'Education', 'Visa', 'Relocation', 'Services'], hashtags: '#NZJobs #Study', popular: false },
  ]}
];

const gccCountries = ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman', 'Bahrain'];

const manpowerSubMenu = [
  { category: 'Jobs', icon: <BriefcaseBusiness />, color: 'from-blue-600 to-indigo-700', bulletColor: 'from-blue-400 to-indigo-500', items: ['Find Jobs', 'Latest Jobs', 'International Jobs', 'Domestic Jobs', 'Remote Jobs', 'Contract Jobs', 'Featured Jobs'] },
  { category: 'Placement & Recruitment', icon: <Users />, color: 'from-indigo-600 to-purple-700', bulletColor: 'from-indigo-400 to-purple-500', items: ['Job Placement', 'Overseas Placement', 'Recruitment', 'Staffing', 'Manpower Supply', 'Outsourcing', 'Recruitment Partners'] },
  { category: 'Manpower', icon: <Building2 />, color: 'from-sky-500 to-blue-600', bulletColor: 'from-sky-400 to-blue-500', items: ['Skilled Workforce', 'Semi-Skilled Workforce', 'Unskilled Workforce', 'Professional Workforce', 'Temporary Workforce', 'Contract Workforce'] },
  { category: 'Education', icon: <GraduationCap />, color: 'from-emerald-500 to-teal-600', bulletColor: 'from-emerald-400 to-teal-500', items: ['Study Abroad', 'Admissions', 'Universities', 'Colleges', 'Courses', 'Language Training', 'Education Consultancy'] },
  { category: 'Training & Skills', icon: <Briefcase />, color: 'from-amber-500 to-orange-600', bulletColor: 'from-amber-400 to-orange-500', items: ['Skill Development', 'Vocational Training', 'Job-Oriented Courses', 'Certifications', 'Apprenticeships', 'Internships'] },
  { category: 'Global Mobility', icon: <Globe />, color: 'from-cyan-500 to-blue-600', bulletColor: 'from-cyan-400 to-blue-500', items: ['Work Abroad', 'Work Permit', 'Visa Assistance', 'Immigration', 'Relocation', 'Documentation', 'Attestation', 'Travel Assistance'] }
];

const goodsSubMenu = [
  { category: 'Shop', icon: <Package />, color: 'from-orange-500 to-red-600', bulletColor: 'from-orange-400 to-red-500', items: ['All Products', 'New Arrivals', 'Best Sellers', 'Deals'] },
  { category: 'Categories', icon: <Briefcase />, color: 'from-pink-500 to-rose-600', bulletColor: 'from-pink-400 to-rose-500', items: ['Electronics', 'Fashion', 'Home & Kitchen', 'Grocery', 'Personal Care', 'Lifestyle'] },
  { category: 'Business & Industrial', icon: <Building2 />, color: 'from-slate-600 to-gray-800', bulletColor: 'from-slate-500 to-gray-600', items: ['Office Supplies', 'IT Equipment', 'Machinery', 'Tools', 'Electrical', 'Construction', 'Safety & PPE'] },
  { category: 'B2B Trade', icon: <Handshake />, color: 'from-blue-600 to-indigo-700', bulletColor: 'from-blue-400 to-indigo-500', items: ['Wholesale', 'Bulk Orders', 'RFQ', 'Suppliers', 'Manufacturers', 'Distributors'] },
  { category: 'Import & Export', icon: <PlaneTakeoff />, color: 'from-cyan-500 to-blue-600', bulletColor: 'from-cyan-400 to-blue-500', items: ['Import', 'Export', 'Global Suppliers', 'Global Buyers'] },
  { category: 'Sell on MGS', icon: <Users />, color: 'from-emerald-500 to-teal-600', bulletColor: 'from-emerald-400 to-teal-500', items: ['Become a Seller', 'Supplier Registration', 'Manufacturer Registration', 'Seller Dashboard'] }
];

const servicesSubMenu = [
  { category: 'Find Services', icon: <Search />, color: 'from-purple-600 to-fuchsia-700', bulletColor: 'from-purple-400 to-fuchsia-500', items: ['All Services', 'Popular Services', 'Nearby Services', 'Featured Providers'] },
  { category: 'Professional Services', icon: <BriefcaseBusiness />, color: 'from-blue-600 to-indigo-700', bulletColor: 'from-blue-400 to-indigo-500', items: ['Legal', 'Accounting', 'Consulting', 'HR', 'IT', 'Marketing', 'Design'] },
  { category: 'Business Services', icon: <Building2 />, color: 'from-slate-600 to-gray-800', bulletColor: 'from-slate-500 to-gray-600', items: ['Company Registration', 'Business Setup', 'Accounting', 'Payroll', 'HR Outsourcing', 'BPO', 'Digital Services'] },
  { category: 'Global Services', icon: <Globe />, color: 'from-cyan-500 to-blue-600', bulletColor: 'from-cyan-400 to-blue-500', items: ['Visa Services', 'Immigration', 'Travel', 'Relocation', 'Documentation', 'Translation', 'Attestation'] },
  { category: 'Local Services', icon: <MapPin />, color: 'from-emerald-500 to-teal-600', bulletColor: 'from-emerald-400 to-teal-500', items: ['Home Services', 'Repair', 'Electrical', 'Plumbing', 'Cleaning', 'Maintenance', 'Transportation'] },
  { category: 'Offer Your Services', icon: <Handshake />, color: 'from-orange-500 to-red-600', bulletColor: 'from-orange-400 to-red-500', items: ['Become a Provider', 'Provider Registration', 'Provider Dashboard'] }
];

const businessSubMenu = [
  { category: 'For Employers', icon: <Users />, color: 'from-blue-600 to-indigo-700', bulletColor: 'from-blue-400 to-indigo-500', items: ['Hire Manpower', 'Post a Job', 'Find Candidates', 'Recruitment Solutions', 'Dashboard'] },
  { category: 'For Suppliers', icon: <Package />, color: 'from-orange-500 to-red-600', bulletColor: 'from-orange-400 to-red-500', items: ['Sell Products', 'Find Buyers', 'Receive RFQs', 'Supplier Dashboard'] },
  { category: 'For Providers', icon: <Briefcase />, color: 'from-purple-500 to-pink-600', bulletColor: 'from-purple-400 to-pink-500', items: ['List Services', 'Find Customers', 'Provider Dashboard'] },
  { category: 'For Recruiters', icon: <UserPlus />, color: 'from-emerald-500 to-teal-600', bulletColor: 'from-emerald-400 to-teal-500', items: ['Registration', 'Candidate Sourcing', 'Job Requirements', 'Dashboard'] },
  { category: 'B2B Marketplace', icon: <Handshake />, color: 'from-slate-600 to-gray-800', bulletColor: 'from-slate-500 to-gray-600', items: ['Buy', 'Sell', 'RFQ', 'Procurement', 'Directory'] }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeMenuTab, setActiveMenuTab] = useState('manpower_career');
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [aiPlaceholder, setAiPlaceholder] = useState('');

  // AI Typing effect for search placeholder
  useEffect(() => {
    const texts = ["Search manpower...", "Ask AI to find services...", "Explore global trade...", "Find jobs in Germany..."];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: any;

    const type = () => {
      const currentText = texts[textIndex];
      
      if (isDeleting) {
        setAiPlaceholder(currentText.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setAiPlaceholder(currentText.substring(0, charIndex + 1));
        charIndex++;
      }

      let typingSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentText.length) {
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500;
      }

      timeoutId = setTimeout(type, typingSpeed);
    };

    timeoutId = setTimeout(type, 1000);
    return () => clearTimeout(timeoutId);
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

  const CountriesExplorerUI = () => {
    const [selectedContinent, setSelectedContinent] = useState('All');
    const [activeCountryDetail, setActiveCountryDetail] = useState<any>(null);
    const continents = ['All', 'Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania', 'Middle East'];

    const getTagIcon = (tag: string) => {
      switch(tag) {
        case 'Jobs': return <BriefcaseBusiness className="w-3 h-3 text-blue-600" />;
        case 'Manpower': return <Users className="w-3 h-3 text-indigo-600" />;
        case 'Education': return <GraduationCap className="w-3 h-3 text-emerald-600" />;
        case 'Visa': case 'Immigration': return <PlaneTakeoff className="w-3 h-3 text-cyan-600" />;
        case 'Relocation': return <MapPin className="w-3 h-3 text-purple-600" />;
        case 'Business': return <Building2 className="w-3 h-3 text-slate-700" />;
        case 'Trade': return <Package className="w-3 h-3 text-orange-600" />;
        case 'Services': return <Handshake className="w-3 h-3 text-pink-600" />;
        default: return <Sparkles className="w-3 h-3 text-gray-600" />;
      }
    };

    const getCountryHubModules = (countryName: string) => [
      { title: '💼 WORK & MANPOWER', color: 'bg-blue-50 border-blue-200 text-blue-900', items: ['Jobs', 'Employers', 'Manpower', 'Recruitment', 'Placement', 'Staffing', 'Workforce Outsourcing'] },
      { title: '🎓 EDUCATION', color: 'bg-emerald-50 border-emerald-200 text-emerald-900', items: ['Study Abroad', 'Universities', 'Colleges', 'Admissions', 'Courses', 'Vocational Training', 'Scholarships'] },
      { title: '🛂 IMMIGRATION & MOBILITY', color: 'bg-cyan-50 border-cyan-200 text-cyan-900', items: ['Visa Information', 'Work Permit', 'Residence', 'Relocation', 'Documentation', 'Translation', 'Attestation'] },
      { title: '🏡 RELOCATION', color: 'bg-purple-50 border-purple-200 text-purple-900', items: ['Accommodation', 'Transportation', 'Local Orientation', 'Settlement', 'Moving Services'] },
      { title: '🏢 BUSINESS', color: 'bg-slate-50 border-slate-300 text-slate-900', items: ['Business Setup', 'Companies', 'Suppliers', 'Procurement', 'B2B Marketplace'] },
      { title: '📦 GOODS & TRADE', color: 'bg-orange-50 border-orange-200 text-orange-900', items: ['Consumer Products', 'Industrial Products', 'Machinery', 'PPE', 'Wholesale', 'Import/Export'] },
      { title: '🛠 SERVICES', color: 'bg-pink-50 border-pink-200 text-pink-900', items: ['Professional Services', 'Legal', 'Accounting', 'HR', 'IT', 'Marketing', 'Local Services'] },
    ];

    if (activeCountryDetail) {
      const hubModules = getCountryHubModules(activeCountryDetail.name);
      return (
        <div className="flex flex-col h-full bg-[#f9fafb] animate-in slide-in-from-right-4 duration-300">
          <div className="bg-white border-b border-gray-200 px-4 py-4 shadow-sm sticky top-0 z-10 flex flex-col gap-3">
            <button 
              onClick={() => setActiveCountryDetail(null)}
              className="flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors w-fit"
            >
              <ChevronLeft className="w-5 h-5" /> Back to Explorer
            </button>
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.8),_2px_4px_10px_rgba(0,0,0,0.15)] flex items-center justify-center text-4xl overflow-hidden relative border border-white/50">
                   <span className="absolute inset-0 flex items-center justify-center drop-shadow-md">{activeCountryDetail.flag}</span>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight leading-none uppercase">{activeCountryDetail.name}</h2>
                  <p className="text-sm font-medium text-gray-500 mt-1">{activeCountryDetail.region} • {activeCountryDetail.continent}</p>
                </div>
              </div>
            </div>
            
            <div className="flex overflow-x-auto scrollbar-hide gap-2 mt-2 pb-1">
              {activeCountryDetail.tags.map((tag: string, i: number) => (
                <span key={i} className="whitespace-nowrap px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 flex items-center gap-1.5">
                  {getTagIcon(tag)} {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 pb-32">
            <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">Opportunity Hub</h3>
            <div className="flex flex-col gap-3">
              {hubModules.map((mod, idx) => (
                <div key={idx} className={`rounded-2xl border ${mod.color} p-4 shadow-sm`}>
                  <h4 className="font-black text-sm mb-3 tracking-tight">{mod.title}</h4>
                  <div className="flex flex-wrap gap-1.5">
                     {mod.items.map((item, itemIdx) => (
                       <button key={itemIdx} className="bg-white/70 hover:bg-white border border-white/50 rounded-md px-2.5 py-1 text-[10px] font-bold text-gray-700 shadow-sm transition-all hover:scale-105 active:scale-95">
                         {item}
                       </button>
                     ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    let allCountries = countryData.flatMap(c => c.countries);
    let filteredData = countryData;

    if (selectedContinent !== 'All') {
       if (selectedContinent === 'Middle East') {
          filteredData = [{ continent: 'Middle East', countries: allCountries.filter(c => gccCountries.includes(c.name)) }];
       } else {
          filteredData = countryData.filter(r => r.continent === selectedContinent);
       }
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      if (query === 'gulf' || query === 'middle east' || query === 'gcc') {
         filteredData = [{ continent: 'Middle East (Business Region)', countries: allCountries.filter(c => gccCountries.includes(c.name)) }];
      } else {
         filteredData = countryData.map(group => ({
            ...group,
            countries: group.countries.filter(c => c.name.toLowerCase().includes(query) || c.region.toLowerCase().includes(query))
         })).filter(group => group.countries.length > 0);
      }
    }

    return (
      <div className="flex flex-col h-full bg-[#f9fafb]">
        
        <div className="px-4 py-3 bg-white border-b border-gray-100 flex overflow-x-auto scrollbar-hide snap-x gap-3 relative z-10 shadow-sm">
            <button className="snap-start flex-none cta-btn-hover text-white bg-gray-900 text-[11px] font-bold py-2.5 px-4 rounded-xl shadow-md flex items-center gap-1.5 border border-white/20">
              <Globe2 className="w-4 h-4" /> Global Mobility
            </button>
            <button className="snap-start flex-none cta-btn-hover text-white bg-gray-900 text-[11px] font-bold py-2.5 px-4 rounded-xl shadow-md flex items-center gap-1.5 border border-white/20">
              <PlaneTakeoff className="w-4 h-4" /> Work Abroad
            </button>
            <button className="snap-start flex-none cta-btn-hover text-white bg-gray-900 text-[11px] font-bold py-2.5 px-4 rounded-xl shadow-md flex items-center gap-1.5 border border-white/20">
              <GraduationCap className="w-4 h-4" /> Study Abroad
            </button>
             <button className="snap-start flex-none cta-btn-hover text-white bg-gray-900 text-[11px] font-bold py-2.5 px-4 rounded-xl shadow-md flex items-center gap-1.5 border border-white/20">
              <Package className="w-4 h-4" /> Global Trade
            </button>
        </div>

        <div className="px-4 py-4 flex overflow-x-auto scrollbar-hide gap-2 bg-[#f9fafb]">
          {continents.map(continent => (
            <button
              key={continent}
              onClick={() => setSelectedContinent(continent)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                selectedContinent === continent 
                  ? 'bg-gray-900 text-white scale-105' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {continent}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-32 content-start">
          {filteredData.length > 0 ? (
            filteredData.map((group, groupIdx) => (
              <div key={groupIdx} className="mb-6">
                 {(selectedContinent === 'All' || searchQuery.trim() !== '') && (
                   <div className="flex items-center gap-2 mb-3">
                     <div className="h-px bg-gray-300 flex-1"></div>
                     <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{group.continent}</span>
                     <div className="h-px bg-gray-300 flex-1"></div>
                   </div>
                 )}

                 <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {group.countries.map((c, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-200 p-3 sm:p-4 flex flex-col h-full shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
                      
                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.7),_2px_4px_8px_rgba(0,0,0,0.1)] flex items-center justify-center text-2xl sm:text-3xl overflow-hidden group-hover:rotate-6 group-hover:scale-110 transition-transform relative border border-white/60">
                             <span className="absolute inset-0 flex items-center justify-center drop-shadow-sm">{c.flag}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="font-black text-gray-900 text-[13px] sm:text-lg leading-tight uppercase tracking-tight truncate">{c.name}</h4>
                            <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-wider truncate block">{c.region}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-1.5 sm:gap-2 mb-3 sm:mb-4 mt-auto">
                         {c.tags.slice(0,4).map((tag: string, tagIdx: number) => (
                            <div key={tagIdx} className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-gray-600 bg-gray-50 border border-gray-100 rounded-md px-2 py-1 sm:py-1.5 truncate">
                               {getTagIcon(tag)} <span className="truncate">{tag}</span>
                            </div>
                         ))}
                         {c.tags.length > 4 && (
                           <div className="text-[9px] sm:text-[10px] font-bold text-gray-400 px-1">
                             +{c.tags.length - 4} more
                           </div>
                         )}
                      </div>

                      <button 
                        onClick={() => setActiveCountryDetail(c)}
                        className="w-full mt-auto py-2 sm:py-3 cta-btn-hover bg-gray-900 text-white rounded-xl text-[10px] sm:text-xs font-black flex items-center justify-center gap-1 shadow-md border border-gray-800"
                      >
                        EXPLORE NOW <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  ))}
                 </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center flex flex-col items-center">
              <Globe2 className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500 text-sm font-medium">No countries match your search criteria.</p>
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
          <div className="p-8 flex flex-col items-center justify-center text-center h-full animate-in fade-in duration-300">
            <div className="text-5xl text-blue-600 mb-4 drop-shadow-md">
               <Home className="w-16 h-16" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">HOME</h1>
            <p className="text-gray-600 font-medium max-w-sm">Overview of your daily metrics and quick actions. Welcome to the landing page.</p>
          </div>
        );
      case 'manpower':
        return (
          <div className="p-8 flex flex-col items-center justify-center text-center h-full animate-in fade-in duration-300">
             <div className="text-5xl text-indigo-600 mb-4 drop-shadow-md">
               <Users className="w-16 h-16" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2 uppercase">Manpower</h1>
            <p className="text-gray-600 font-medium max-w-sm">WORKFORCE GLOBAL MOBILITY PLATFORM</p>
          </div>
        );
      case 'goods':
        return (
          <div className="p-8 flex flex-col items-center justify-center text-center h-full animate-in fade-in duration-300">
             <div className="text-5xl text-orange-600 mb-4 drop-shadow-md">
               <Package className="w-16 h-16" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2 uppercase">Goods</h1>
            <p className="text-gray-600 font-medium max-w-sm">GLOBAL MARKETPLACE FOR CUSTOMER TO MANUFACTURER LOWEST PRICE TIMELY DELIVERY</p>
          </div>
        );
      case 'services':
        return (
          <div className="p-8 flex flex-col items-center justify-center text-center h-full animate-in fade-in duration-300">
            <div className="text-5xl text-emerald-600 mb-4 drop-shadow-md">
               <Briefcase className="w-16 h-16" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2 uppercase">Services</h1>
            <p className="text-gray-600 font-medium max-w-sm text-sm">FROM BIRTH TO DEATH, NAUKRI TO MARRIAGE, DIVORCE TO INVESTMENT ETC. GLOBAL LIFE AND MOBILITY OPERATING SYSTEM</p>
          </div>
        );
      case 'menu':
        const renderSubMenuGrid = (data: any[], topButtons: {label: string, icon: any}[]) => (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 content-start">
             <div className="flex gap-2 overflow-x-auto scrollbar-hide py-2 px-1 mb-4 snap-x">
               {topButtons.map((btn, i) => (
                 <button key={i} className="snap-start flex-none cta-btn-hover bg-gray-900 text-white border border-gray-800 text-[11px] font-bold py-2.5 px-4 rounded-xl shadow-md flex items-center gap-1.5">
                   {btn.icon} {btn.label}
                 </button>
               ))}
             </div>
             
             <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {data.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-3 sm:p-4 flex flex-col h-full shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-xl transition-all duration-300 group">
                    <div className="flex items-center gap-2 sm:gap-3 mb-3">
                       <div className={`w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-inner group-hover:scale-110 transition-transform`}>
                          {React.cloneElement(item.icon, { className: "w-4 h-4 sm:w-5 sm:h-5" })}
                       </div>
                       <h4 className="font-black text-gray-900 text-[11px] sm:text-xs leading-tight uppercase tracking-tight">{item.category}</h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 mt-auto">
                       {item.items.map((subItem: string, sIdx: number) => (
                         <div key={sIdx} className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-gray-600 bg-gray-50 border border-gray-100 rounded-md px-2 py-1">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${item.bulletColor} shadow-sm`}></div>
                            {subItem}
                         </div>
                       ))}
                    </div>
                    <button className="w-full mt-auto py-2 sm:py-2.5 bg-gray-50 text-gray-700 hover:text-white cta-btn-hover rounded-xl text-[10px] sm:text-xs font-black flex items-center justify-center gap-1 shadow-sm border border-gray-200">
                      Explore <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                ))}
             </div>
          </div>
        );

        if (activeMenuTab === 'countries_explorer') {
          return <CountriesExplorerUI />;
        }

        return (
          <div className="flex flex-col h-full bg-[#f9fafb]">
            <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 py-3 z-10 shadow-sm flex flex-col gap-3">
               
               <div className="relative">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Sparkles className="w-4 h-4 text-pink-500 animate-pulse" />
                 </div>
                 <input
                   type="text"
                   className="block w-full pl-10 pr-10 py-2.5 sm:py-3 border-2 bg-gray-50 ai-search-border rounded-xl text-[13px] sm:text-sm font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-0 transition-all"
                   placeholder={aiPlaceholder}
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
                 <button 
                   onClick={handleVoiceSearch}
                   className={`absolute inset-y-0 right-1 px-2 flex items-center transition-all ${isListening ? 'text-red-500 scale-110' : 'text-gray-400 hover:text-blue-600'}`}
                 >
                   <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                 </button>
               </div>

               <div className="relative flex items-center">
                 <button className="absolute left-0 z-10 bg-gradient-to-r from-white via-white to-transparent pr-4 py-2 text-gray-400 hover:text-gray-900">
                   <ChevronLeft className="w-4 h-4" />
                 </button>
                 <div className="flex overflow-x-auto scrollbar-hide gap-2 w-full px-6">
                    {[
                      { id: 'countries_explorer', label: '🌍 Countries', w: 'w-1/3' },
                      { id: 'manpower_career', label: '🧑‍💼 Manpower', w: 'w-1/3' },
                      { id: 'goods_market', label: '📦 Goods', w: 'w-1/3' },
                      { id: 'services_hub', label: '🛠 Services', w: 'w-1/3' },
                      { id: 'business_b2b', label: '💼 Business', w: 'w-1/3' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveMenuTab(tab.id)}
                        className={`${tab.w} flex-shrink-0 whitespace-nowrap px-2 py-2 rounded-xl text-[10px] sm:text-xs font-bold transition-all shadow-sm flex items-center justify-center ${
                          activeMenuTab === tab.id 
                            ? 'bg-gray-900 text-white scale-105' 
                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <span className="truncate">{tab.label}</span>
                      </button>
                    ))}
                 </div>
                 <button className="absolute right-0 z-10 bg-gradient-to-l from-white via-white to-transparent pl-4 py-2 text-gray-400 hover:text-gray-900">
                   <ChevronRight className="w-4 h-4" />
                 </button>
               </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pt-4 pb-32 content-start">
              {activeMenuTab === 'manpower_career' && renderSubMenuGrid(manpowerSubMenu, [
                { label: 'Find a Job', icon: <BriefcaseBusiness className="w-3 h-3" /> },
                { label: 'Hire Manpower', icon: <Users className="w-3 h-3" /> },
                { label: 'Study Abroad', icon: <GraduationCap className="w-3 h-3" /> }
              ])}
              
              {activeMenuTab === 'goods_market' && renderSubMenuGrid(goodsSubMenu, [
                { label: 'Shop Now', icon: <Package className="w-3 h-3" /> },
                { label: 'Become a Supplier', icon: <Building2 className="w-3 h-3" /> },
                { label: 'Request a Quote', icon: <Handshake className="w-3 h-3" /> }
              ])}

              {activeMenuTab === 'services_hub' && renderSubMenuGrid(servicesSubMenu, [
                 { label: 'Find Services', icon: <Search className="w-3 h-3" /> },
                 { label: 'Offer Services', icon: <Handshake className="w-3 h-3" /> }
              ])}

              {activeMenuTab === 'business_b2b' && renderSubMenuGrid(businessSubMenu, [
                 { label: 'Post a Job', icon: <BriefcaseBusiness className="w-3 h-3" /> },
                 { label: 'B2B Directory', icon: <Building2 className="w-3 h-3" /> }
              ])}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-[#f9fafb] relative font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <GlobalStyles />
      <div className="flex-1 overflow-hidden flex flex-col pb-[70px]">
        {renderContent()}
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] z-50">
        <nav className="flex justify-between items-center px-1 sm:px-2 py-1.5 sm:py-2 pb-safe max-w-lg mx-auto">
          
          <button onClick={() => setActiveTab('home')} className="flex flex-col items-center p-1.5 flex-1 transition-all active:scale-95">
            <Home className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 sm:mb-1 ${activeTab === 'home' ? 'text-blue-600 scale-110 drop-shadow-sm' : 'text-gray-400'} transition-all`} />
            <span className={`text-[9px] sm:text-[10px] ${activeTab === 'home' ? 'text-blue-600 font-extrabold' : 'text-gray-500 font-semibold'}`}>Home</span>
          </button>

          <button onClick={() => setActiveTab('manpower')} className="flex flex-col items-center p-1.5 flex-1 transition-all active:scale-95">
            <Users className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 sm:mb-1 ${activeTab === 'manpower' ? 'text-blue-600 scale-110 drop-shadow-sm' : 'text-gray-400'} transition-all`} />
            <span className={`text-[9px] sm:text-[10px] ${activeTab === 'manpower' ? 'text-blue-600 font-extrabold' : 'text-gray-500 font-semibold'}`}>Manpower</span>
          </button>

          <button onClick={() => setActiveTab('goods')} className="flex flex-col items-center p-1.5 flex-1 transition-all active:scale-95">
            <Package className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 sm:mb-1 ${activeTab === 'goods' ? 'text-blue-600 scale-110 drop-shadow-sm' : 'text-gray-400'} transition-all`} />
            <span className={`text-[9px] sm:text-[10px] ${activeTab === 'goods' ? 'text-blue-600 font-extrabold' : 'text-gray-500 font-semibold'}`}>Goods</span>
          </button>

          <button onClick={() => setActiveTab('services')} className="flex flex-col items-center p-1.5 flex-1 transition-all active:scale-95">
            <Briefcase className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 sm:mb-1 ${activeTab === 'services' ? 'text-blue-600 scale-110 drop-shadow-sm' : 'text-gray-400'} transition-all`} />
            <span className={`text-[9px] sm:text-[10px] ${activeTab === 'services' ? 'text-blue-600 font-extrabold' : 'text-gray-500 font-semibold'}`}>Services</span>
          </button>

          <button onClick={() => { setActiveTab('menu'); setActiveMenuTab('countries_explorer'); }} className="flex flex-col items-center p-1.5 flex-1 transition-all active:scale-95">
            <Earth className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 sm:mb-1 ${activeTab === 'menu' && activeMenuTab === 'countries_explorer' ? 'text-blue-600 scale-110 drop-shadow-sm' : 'text-gray-400'} transition-all`} />
            <span className={`text-[9px] sm:text-[10px] ${activeTab === 'menu' && activeMenuTab === 'countries_explorer' ? 'text-blue-600 font-extrabold' : 'text-gray-500 font-semibold'}`}>Countries</span>
          </button>

          <button 
            onClick={() => {
              setActiveTab('menu');
              if (activeMenuTab === 'countries_explorer') {
                 setActiveMenuTab('manpower_career');
              }
            }} 
            className="flex flex-col items-center p-1.5 flex-1 transition-all active:scale-95"
          >
            <Menu className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 sm:mb-1 ${activeTab === 'menu' && activeMenuTab !== 'countries_explorer' ? 'text-blue-600 scale-110 drop-shadow-sm' : 'text-gray-400'} transition-all`} />
            <span className={`text-[9px] sm:text-[10px] ${activeTab === 'menu' && activeMenuTab !== 'countries_explorer' ? 'text-blue-600 font-extrabold' : 'text-gray-500 font-semibold'}`}>Menu</span>
          </button>

        </nav>
      </div>
    </div>
  );
}