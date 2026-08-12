"use client";
import React, { useState, useEffect } from 'react';
import { 
  Home, Users, Briefcase, Menu as MenuIcon, Search, ChevronRight, 
  MapPin, Settings, HelpCircle, User, MessageSquare, Map, Globe,
  Briefcase as BriefcaseIcon, ShoppingCart, ShoppingBag, Truck,
  Building, GraduationCap, Plane, FileText, Monitor, PenTool, SearchCode, DollarSign,
  PackageSearch, Headphones, LayoutDashboard, Compass, Users2, Sparkles, Mic
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('menu');
  const [activeMenuTab, setActiveMenuTab] = useState('countries');
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  // Auto-close accordions if switching main menu tabs
  useEffect(() => {
    setActiveAccordion(null);
    setSearchQuery('');
  }, [activeMenuTab]);

  const menuData = {
    manpower: [
      { id: 'jobs', title: 'Jobs', color: 'bg-blue-500', icon: BriefcaseIcon, tags: ['Find Jobs', 'Latest Jobs', 'International Jobs', 'Remote Jobs', 'Contract Jobs', 'Featured Jobs'] },
      { id: 'placement', title: 'Placement & Recruitment', color: 'bg-indigo-500', icon: Users2, tags: ['Job Placement', 'Overseas Placement', 'Recruitment', 'Staffing', 'Manpower Supply', 'Outsourcing'] },
      { id: 'manpower', title: 'Manpower', color: 'bg-orange-500', icon: Users, tags: ['Skilled', 'Semi-Skilled', 'Unskilled', 'Professional', 'Temporary', 'Contract'] },
      { id: 'education', title: 'Education', color: 'bg-emerald-500', icon: GraduationCap, tags: ['Study Abroad', 'Admissions', 'Universities', 'Colleges', 'Courses', 'Language Training'] },
      { id: 'training', title: 'Training & Skills', color: 'bg-teal-500', icon: PenTool, tags: ['Skill Development', 'Vocational', 'Job-Oriented', 'Certifications', 'Apprenticeships', 'Internships'] },
      { id: 'global_mobility', title: 'Global Mobility', color: 'bg-purple-500', icon: Plane, tags: ['Work Abroad', 'Work Permit', 'Visa Assistance', 'Immigration', 'Relocation', 'Documentation'] }
    ],
    goods: [
      { id: 'shop', title: 'Shop', color: 'bg-blue-500', icon: ShoppingBag, tags: ['All Products', 'New Arrivals', 'Best Sellers', 'Deals'] },
      { id: 'categories', title: 'Categories', color: 'bg-orange-500', icon: PackageSearch, tags: ['Electronics', 'Fashion', 'Home & Kitchen', 'Grocery', 'Personal Care', 'Lifestyle'] },
      { id: 'industrial', title: 'Business & Industrial', color: 'bg-gray-700', icon: Building, tags: ['Office Supplies', 'IT Equipment', 'Machinery', 'Tools', 'Electrical', 'Construction', 'Safety & PPE'] },
      { id: 'b2b', title: 'B2B Trade', color: 'bg-indigo-500', icon: Truck, tags: ['Wholesale', 'Bulk Orders', 'RFQ', 'Suppliers', 'Manufacturers', 'Distributors'] },
      { id: 'import_export', title: 'Import & Export', color: 'bg-teal-500', icon: Globe, tags: ['Import', 'Export', 'Global Suppliers', 'Global Buyers'] },
      { id: 'sell', title: 'Sell on MGS', color: 'bg-emerald-500', icon: DollarSign, tags: ['Become a Seller', 'Supplier Registration', 'Manufacturer Registration', 'Dashboard'] }
    ],
    services: [
      { id: 'find', title: 'Find Services', color: 'bg-blue-500', icon: SearchCode, tags: ['All Services', 'Popular', 'Nearby', 'Featured Providers'] },
      { id: 'professional', title: 'Professional Services', color: 'bg-indigo-500', icon: User, tags: ['Legal', 'Accounting', 'Consulting', 'HR', 'IT', 'Marketing', 'Design'] },
      { id: 'business', title: 'Business Services', color: 'bg-orange-500', icon: Building, tags: ['Registration', 'Setup', 'Accounting', 'Payroll', 'BPO', 'Digital'] },
      { id: 'global_serv', title: 'Global Services', color: 'bg-purple-500', icon: Plane, tags: ['Visa', 'Immigration', 'Travel', 'Relocation', 'Translation', 'Attestation'] },
      { id: 'local', title: 'Local Services', color: 'bg-emerald-500', icon: MapPin, tags: ['Home', 'Repair', 'Electrical', 'Plumbing', 'Cleaning', 'Transportation'] },
      { id: 'offer', title: 'Offer Your Services', color: 'bg-teal-500', icon: Settings, tags: ['Become a Provider', 'Registration', 'Dashboard'] }
    ],
    business: [
      { id: 'employers', title: 'For Employers', color: 'bg-blue-500', icon: Users, tags: ['Hire Manpower', 'Post a Job', 'Find Candidates', 'Recruitment Solutions', 'Dashboard'] },
      { id: 'suppliers', title: 'For Suppliers', color: 'bg-orange-500', icon: Truck, tags: ['Sell Products', 'Find Buyers', 'Receive RFQs', 'Dashboard'] },
      { id: 'providers', title: 'For Service Providers', color: 'bg-emerald-500', icon: BriefcaseIcon, tags: ['List Services', 'Find Customers', 'Dashboard'] },
      { id: 'recruiters', title: 'For Recruiters', color: 'bg-indigo-500', icon: User, tags: ['Registration', 'Candidate Sourcing', 'Job Requirements', 'Dashboard'] },
      { id: 'b2b_market', title: 'B2B Marketplace', color: 'bg-gray-700', icon: Building, tags: ['Buy', 'Sell', 'RFQ', 'Procurement', 'Business Directory'] }
    ],
    global: [
      { id: 'countries', title: 'Countries', color: 'bg-blue-500', icon: Globe, tags: ['India', 'Gulf', 'Europe', 'Asia', 'North America', 'Oceania'] },
      { id: 'work_abroad', title: 'Work Abroad', color: 'bg-indigo-500', icon: Plane, tags: ['Gulf Jobs', 'Europe Jobs', 'Asia Jobs', 'Other Countries'] },
      { id: 'study_abroad', title: 'Study Abroad', color: 'bg-emerald-500', icon: GraduationCap, tags: ['Universities', 'Admissions', 'Courses', 'Visas'] },
      { id: 'global_trade', title: 'Global Trade', color: 'bg-orange-500', icon: Truck, tags: ['Import', 'Export', 'Logistics', 'Suppliers'] },
      { id: 'global_services', title: 'Global Services', color: 'bg-teal-500', icon: Settings, tags: ['Consulting', 'Legal', 'Financial', 'IT'] },
      { id: 'mobility', title: 'Global Mobility', color: 'bg-purple-500', icon: Compass, tags: ['Relocation', 'Immigration', 'Travel', 'Settlement'] }
    ]
  };

  const countryDatabase = [
    { code: 'IN', name: 'India', region: 'Asia', subregion: 'South Asia' },
    { code: 'PK', name: 'Pakistan', region: 'Asia', subregion: 'South Asia' },
    { code: 'BD', name: 'Bangladesh', region: 'Asia', subregion: 'South Asia' },
    { code: 'NP', name: 'Nepal', region: 'Asia', subregion: 'South Asia' },
    { code: 'LK', name: 'Sri Lanka', region: 'Asia', subregion: 'South Asia' },
    
    { code: 'AE', name: 'UAE', region: 'Middle East', subregion: 'Gulf' },
    { code: 'SA', name: 'Saudi Arabia', region: 'Middle East', subregion: 'Gulf' },
    { code: 'QA', name: 'Qatar', region: 'Middle East', subregion: 'Gulf' },
    { code: 'KW', name: 'Kuwait', region: 'Middle East', subregion: 'Gulf' },
    { code: 'OM', name: 'Oman', region: 'Middle East', subregion: 'Gulf' },
    
    { code: 'GB', name: 'United Kingdom', region: 'Europe', subregion: 'Western Europe' },
    { code: 'DE', name: 'Germany', region: 'Europe', subregion: 'Western Europe' },
    { code: 'FR', name: 'France', region: 'Europe', subregion: 'Western Europe' },
    { code: 'PL', name: 'Poland', region: 'Europe', subregion: 'Eastern Europe' },
    
    { code: 'US', name: 'USA', region: 'Americas', subregion: 'North America' },
    { code: 'CA', name: 'Canada', region: 'Americas', subregion: 'North America' },
    
    { code: 'AU', name: 'Australia', region: 'Oceania', subregion: 'Australia & NZ' },
    
    { code: 'ZA', name: 'South Africa', region: 'Africa', subregion: 'Southern Africa' },
  ];

  const getFlagEmojiUrl = (countryCode: string) => {
    return `https://flagcdn.com/w160/${countryCode.toLowerCase()}.png`;
  };

  const handleMicClick = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Your browser doesn't support speech recognition.");
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsRecording(true);
    recognition.onend = () => setIsRecording(false);
    recognition.onerror = () => setIsRecording(false);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
    };

    recognition.start();
  };

  const CountriesExplorerUI = () => {
    const [activeRegion, setActiveRegion] = useState('All Countries');
    
    const regions = ['All Countries', 'Asia', 'Europe', 'Africa', 'Americas', 'Oceania', 'Middle East'];

    const filteredCountries = countryDatabase.filter(country => {
      const matchesSearch = country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            country.subregion.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRegion = activeRegion === 'All Countries' || country.region === activeRegion;
      
      return matchesSearch && matchesRegion;
    });

    return (
      <div className="flex flex-col w-full h-full pt-4">
        <div className="flex overflow-x-auto hide-scrollbar gap-2 px-4 mb-4 pb-2">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeRegion === region 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 px-4 pb-24 overflow-y-auto">
          {filteredCountries.map((country, index) => {
            const jobs = Math.floor(Math.random() * 15000) + 1000;
            const courses = Math.floor(Math.random() * 500) + 50;
            const services = Math.floor(Math.random() * 800) + 100;
            
            return (
              <div key={index} className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group overflow-hidden flex flex-col h-full relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-50"></div>
                
                <div className="p-3 sm:p-5 flex flex-col items-center text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mb-2 sm:mb-3 rounded-full overflow-hidden shadow-inner border-2 border-white relative group-hover:scale-105 transition-transform duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.1)]">
                    <img src={getFlagEmojiUrl(country.code)} alt={country.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 rounded-full shadow-[inset_0_-2px_6px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.7)] pointer-events-none"></div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg mb-1">{country.name}</h3>
                  
                  <div className="w-full grid grid-cols-3 gap-1 sm:gap-2 mt-2 sm:mt-3 mb-3 sm:mb-4">
                    <div className="flex flex-col"><span className="font-black text-gray-900 text-[10px] sm:text-[13px] truncate">{jobs.toLocaleString()}</span> <span className="text-[8px] sm:text-[10px] text-gray-500 uppercase font-semibold">Jobs</span></div>
                    <div className="flex flex-col border-x border-gray-100 px-1"><span className="font-black text-gray-900 text-[10px] sm:text-[13px] truncate">{courses.toLocaleString()}</span> <span className="text-[8px] sm:text-[10px] text-gray-500 uppercase font-semibold">Courses</span></div>
                    <div className="flex flex-col"><span className="font-black text-gray-900 text-[10px] sm:text-[13px] truncate">{services.toLocaleString()}</span> <span className="text-[8px] sm:text-[10px] text-gray-500 uppercase font-semibold">Services</span></div>
                  </div>
                  
                  <button className="w-full py-2 sm:py-3 bg-gray-50 text-blue-700 rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-2 transition-all shadow-sm border border-gray-200 active:scale-95 cta-btn-hover mt-auto">
                    Explore <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderCardsGrid = (dataArray: any[]) => {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 px-4 pb-24 overflow-y-auto w-full pt-4">
        {dataArray.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group overflow-hidden flex flex-col h-full relative">
              <div className={`absolute top-0 left-0 w-full h-1 opacity-70 ${item.color}`}></div>
              
              <div className="p-3 sm:p-4 flex flex-col items-center text-center flex-1">
                <div className={`w-10 h-10 sm:w-14 sm:h-14 mb-2 sm:mb-3 rounded-2xl flex items-center justify-center shadow-inner ${item.color} bg-opacity-10 relative group-hover:scale-105 transition-transform duration-300`}>
                   <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
                   <Icon className={`w-5 h-5 sm:w-7 sm:h-7 ${item.color.replace('bg-', 'text-')}`} />
                </div>
                
                <h3 className="font-bold text-gray-900 text-xs sm:text-base mb-2 sm:mb-3 line-clamp-1">{item.title}</h3>
                
                <div className="flex flex-wrap justify-center gap-1 sm:gap-1.5 mb-3 sm:mb-4">
                  {item.tags.slice(0, 4).map((tag: string, i: number) => (
                    <span key={i} className="text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 sm:py-1 bg-gray-50 border border-gray-100 rounded-md text-gray-600 flex items-center gap-1 font-medium hover:bg-gray-100 transition-colors cursor-pointer truncate max-w-[80px] sm:max-w-[100px]">
                      <span className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${item.color}`}></span>
                      {tag}
                    </span>
                  ))}
                  {item.tags.length > 4 && (
                    <span className="text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 sm:py-1 bg-gray-50 border border-gray-100 rounded-md text-gray-500 font-medium">+{item.tags.length - 4}</span>
                  )}
                </div>
                
                <button className="w-full mt-auto py-1.5 sm:py-2.5 bg-gray-50 text-gray-700 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-all shadow-sm border border-gray-200 active:scale-95 cta-btn-hover">
                  Explore <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white fade-in relative overflow-hidden">
             <div className="w-full h-full absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-50 via-white to-white opacity-50 z-0"></div>
             <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 mb-6 rounded-3xl bg-blue-100 flex items-center justify-center shadow-inner relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent rounded-3xl"></div>
                    <Home className="w-12 h-12 text-blue-600 drop-shadow-md" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">HOME</h1>
                <p className="text-gray-500 text-lg max-w-md">Overview of your daily metrics and quick actions. Welcome to the landing page.</p>
             </div>
          </div>
        );
      case 'manpower':
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white fade-in relative overflow-hidden">
             <div className="w-full h-full absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white opacity-50 z-0"></div>
             <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 mb-6 rounded-3xl bg-indigo-100 flex items-center justify-center shadow-inner relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent rounded-3xl"></div>
                    <Users className="w-12 h-12 text-indigo-600 drop-shadow-md" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">MANPOWER</h1>
                <p className="text-gray-500 text-lg max-w-md font-semibold text-indigo-900/80 uppercase tracking-widest text-sm">WORKFORCE GLOBAL MOBILITY PLATFORM</p>
             </div>
          </div>
        );
      case 'goods':
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white fade-in relative overflow-hidden">
             <div className="w-full h-full absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-50 via-white to-white opacity-50 z-0"></div>
             <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 mb-6 rounded-3xl bg-orange-100 flex items-center justify-center shadow-inner relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent rounded-3xl"></div>
                    <PackageSearch className="w-12 h-12 text-orange-600 drop-shadow-md" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">GOODS</h1>
                <p className="text-gray-500 text-lg max-w-md font-semibold text-orange-900/80 uppercase tracking-widest text-sm leading-relaxed">GLOBAL MARKETPLACE FOR CUSTOMER TO MANUFACTURER LOWEST PRICE TIMELY DELIVERY</p>
             </div>
          </div>
        );
      case 'services':
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white fade-in relative overflow-hidden">
             <div className="w-full h-full absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white opacity-50 z-0"></div>
             <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 mb-6 rounded-3xl bg-emerald-100 flex items-center justify-center shadow-inner relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent rounded-3xl"></div>
                    <BriefcaseIcon className="w-12 h-12 text-emerald-600 drop-shadow-md" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">SERVICES</h1>
                <p className="text-gray-500 text-lg max-w-md font-semibold text-emerald-900/80 uppercase tracking-widest text-sm leading-relaxed">FROM BIRTH TO DEATH, NAUKRI TO MARRIAGE, DIVORCE TO INVESTMENT ETC. GLOBAL LIFE AND MOBILITY OPERATING SYSTEM</p>
             </div>
          </div>
        );
      case 'menu':
        return (
          <div className="flex flex-col h-full bg-[#f9fafb]">
            <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-gray-200 px-4 pt-4 pb-3 shadow-sm">
              <h2 className="text-2xl font-black text-gray-900 mb-3 ml-1 tracking-tight">MGS Explorer</h2>
              
              {/* Top Horizontal Scroller */}
              <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-3 pb-1">
                 {[
                   { id: 'countries', label: '🌍 Countries' },
                   { id: 'manpower', label: '🧑‍💼 Manpower & Career' },
                   { id: 'goods', label: '📦 Goods' },
                   { id: 'services', label: '🛠 Services' },
                   { id: 'business', label: '💼 Business' },
                   { id: 'global', label: '🌍 Global' },
                 ].map((tab) => (
                   <button
                     key={tab.id}
                     onClick={() => setActiveMenuTab(tab.id)}
                     className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                       activeMenuTab === tab.id 
                         ? 'bg-gray-900 text-white shadow-md' 
                         : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                     }`}
                   >
                     {tab.label}
                   </button>
                 ))}
              </div>

              {/* AI Search Bar */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl blur opacity-30 group-hover:opacity-70 transition duration-1000 group-hover:duration-200 animate-ai-gradient"></div>
                <div className="relative flex items-center bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="pl-4 pr-2 py-3 flex items-center justify-center text-gray-400">
                    <Sparkles className="w-5 h-5 text-purple-500 animate-pulse" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Ask AI to search across MGS..." 
                    className="w-full bg-transparent border-none outline-none text-sm text-gray-800 placeholder-gray-400 py-3 placeholder:animate-pulse"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button onClick={handleMicClick} className="px-4 py-3 flex items-center justify-center text-gray-400 hover:text-blue-500 transition-colors">
                    <Mic className={`w-5 h-5 ${isRecording ? 'text-red-500 animate-pulse' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Dynamic Content Area based on Selected Top Menu Tab */}
            <div className="flex-1 overflow-hidden relative">
               {activeMenuTab === 'countries' && <CountriesExplorerUI />}
               {activeMenuTab === 'manpower' && renderCardsGrid(menuData.manpower)}
               {activeMenuTab === 'goods' && renderCardsGrid(menuData.goods)}
               {activeMenuTab === 'services' && renderCardsGrid(menuData.services)}
               {activeMenuTab === 'business' && renderCardsGrid(menuData.business)}
               {activeMenuTab === 'global' && renderCardsGrid(menuData.global)}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#f9fafb] font-sans overflow-hidden">
      
      {}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        /* Global AI Gradient for Search */
        @keyframes ai-gradient-pan {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-ai-gradient {
          background-size: 200% 200%;
          animation: ai-gradient-pan 3s ease infinite;
        }

        /* Global Auto-Color Dynamic CTA Animation */
        @keyframes dynamic-cta-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        /* Apply to Hover and Active states (Mobile Friendly) */
        .cta-btn-hover {
          transition: all 0.3s ease;
        }
        
        .cta-btn-hover:hover,
        .group:hover .cta-btn-hover {
          background: linear-gradient(45deg, #ff9a9e, #fecfef, #a1c4fd, #c2e9fb, #ff9a9e) !important;
          background-size: 300% 300% !important;
          animation: dynamic-cta-flow 3s ease infinite !important;
          color: #111827 !important;
          border-color: transparent !important;
          box-shadow: 0 4px 15px rgba(161, 196, 253, 0.5) !important;
          transform: translateY(-2px);
        }

        /* Strong active state so mobile users see the beautiful gradient instantly when tapping */
        .cta-btn-hover:active,
        .group:active .cta-btn-hover {
          background: linear-gradient(45deg, #ff9a9e, #fecfef, #a1c4fd, #c2e9fb, #ff9a9e) !important;
          background-size: 300% 300% !important;
          animation: dynamic-cta-flow 3s ease infinite !important;
          color: #111827 !important;
          border-color: transparent !important;
          transform: scale(0.95) translateY(0) !important;
        }
      `}</style>

      <div className="flex-1 overflow-hidden relative">
        {renderContent()}
      </div>

      {}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] pb-[env(safe-area-inset-bottom,0.5rem)]">
        <nav className="flex justify-around items-center pt-2">
          
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center flex-1 p-2 transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Home className={`w-6 h-6 mb-1 ${activeTab === 'home' ? 'fill-blue-100' : ''}`} />
            <span className={`text-[10px] font-medium ${activeTab === 'home' ? 'font-bold' : ''}`}>Home</span>
          </button>

          <button 
            onClick={() => setActiveTab('manpower')}
            className={`flex flex-col items-center justify-center flex-1 p-2 transition-colors ${activeTab === 'manpower' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Users className={`w-6 h-6 mb-1 ${activeTab === 'manpower' ? 'fill-indigo-100' : ''}`} />
            <span className={`text-[10px] font-medium ${activeTab === 'manpower' ? 'font-bold' : ''}`}>Manpower</span>
          </button>

          <button 
            onClick={() => setActiveTab('goods')}
            className={`flex flex-col items-center justify-center flex-1 p-2 transition-colors ${activeTab === 'goods' ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <PackageSearch className={`w-6 h-6 mb-1 ${activeTab === 'goods' ? 'fill-orange-100' : ''}`} />
            <span className={`text-[10px] font-medium ${activeTab === 'goods' ? 'font-bold' : ''}`}>Goods</span>
          </button>

          <button 
            onClick={() => setActiveTab('services')}
            className={`flex flex-col items-center justify-center flex-1 p-2 transition-colors ${activeTab === 'services' ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <BriefcaseIcon className={`w-6 h-6 mb-1 ${activeTab === 'services' ? 'fill-emerald-100' : ''}`} />
            <span className={`text-[10px] font-medium ${activeTab === 'services' ? 'font-bold' : ''}`}>Services</span>
          </button>

          <button 
            onClick={() => { setActiveTab('menu'); setActiveMenuTab('countries'); }}
            className={`flex flex-col items-center justify-center flex-1 p-2 transition-colors ${activeTab === 'menu' && activeMenuTab === 'countries' ? 'text-purple-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Globe className={`w-6 h-6 mb-1 ${activeTab === 'menu' && activeMenuTab === 'countries' ? 'fill-purple-100' : ''}`} />
            <span className={`text-[10px] font-medium ${activeTab === 'menu' && activeMenuTab === 'countries' ? 'font-bold' : ''}`}>Countries</span>
          </button>

          <button 
            onClick={() => setActiveTab('menu')}
            className={`flex flex-col items-center justify-center flex-1 p-2 transition-colors ${activeTab === 'menu' && activeMenuTab !== 'countries' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <MenuIcon className="w-6 h-6 mb-1" />
            <span className={`text-[10px] font-medium ${activeTab === 'menu' && activeMenuTab !== 'countries' ? 'font-bold' : ''}`}>Menu</span>
          </button>

        </nav>
      </div>
    </div>
  );
}