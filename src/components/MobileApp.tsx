"use client";
import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  Package, 
  Briefcase, 
  Menu as MenuIcon, 
  ChevronDown, 
  ChevronRight, 
  Search, 
  GraduationCap, 
  Globe2, 
  BriefcaseBusiness, 
  MapPin, 
  Handshake, 
  Info, 
  MoreHorizontal,
  Briefcase as JobIcon,
  BookOpen,
  PlaneTakeoff,
  Award
} from 'lucide-react';

const manpowerSubMenu = [
  {
    category: "Jobs",
    icon: <JobIcon className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-blue-400 to-blue-600",
    bulletColor: "from-blue-300 to-blue-600",
    items: ["Find Jobs", "Latest Jobs", "International Jobs", "Domestic Jobs", "Remote Jobs", "Contract Jobs", "Featured Jobs"]
  },
  {
    category: "Placement & Recruitment",
    icon: <Users className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-indigo-400 to-indigo-600",
    bulletColor: "from-indigo-300 to-indigo-600",
    items: ["Job Placement", "Overseas Placement", "Recruitment", "Staffing", "Manpower Supply", "Outsourcing", "Recruitment Partners"]
  },
  {
    category: "Manpower",
    icon: <BriefcaseBusiness className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-orange-400 to-orange-600",
    bulletColor: "from-orange-300 to-orange-600",
    items: ["Skilled Workforce", "Semi-Skilled Workforce", "Unskilled Workforce", "Professional Workforce", "Temporary Workforce", "Contract Workforce"]
  },
  {
    category: "Education",
    icon: <GraduationCap className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-emerald-400 to-emerald-600",
    bulletColor: "from-emerald-300 to-emerald-600",
    items: ["Study Abroad", "Admissions", "Universities", "Colleges", "Courses", "Language Training", "Education Consultancy"]
  },
  {
    category: "Training & Skills",
    icon: <Award className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-violet-400 to-violet-600",
    bulletColor: "from-violet-300 to-violet-600",
    items: ["Skill Development", "Vocational Training", "Job-Oriented Courses", "Certifications", "Apprenticeships", "Internships"]
  },
  {
    category: "Global Mobility",
    icon: <PlaneTakeoff className="w-5 h-5 text-white drop-shadow-md" />,
    color: "from-rose-400 to-rose-600",
    bulletColor: "from-rose-300 to-rose-600",
    items: ["Work Abroad", "Work Permit", "Visa Assistance", "Immigration", "Relocation", "Documentation", "Attestation", "Travel Assistance"]
  }
];

const menuItems = [
  { id: 'home', label: 'Home', icon: <Home className="w-6 h-6 text-white drop-shadow-md" />, color: "from-blue-400 to-blue-600" },
  { id: 'manpower_career', label: 'MANPOWER & CAREER', icon: <Users className="w-6 h-6 text-white drop-shadow-md" />, color: "from-indigo-400 to-indigo-600", hasMegaMenu: true },
  { id: 'goods', label: 'GOODS', icon: <Package className="w-6 h-6 text-white drop-shadow-md" />, color: "from-orange-400 to-orange-600" },
  { id: 'services', label: 'SERVICES', icon: <Briefcase className="w-6 h-6 text-white drop-shadow-md" />, color: "from-emerald-400 to-emerald-600" },
  { id: 'business', label: 'BUSINESS', icon: <BriefcaseBusiness className="w-6 h-6 text-white drop-shadow-md" />, color: "from-gray-500 to-gray-700" },
  { id: 'global', label: 'GLOBAL', icon: <Globe2 className="w-6 h-6 text-white drop-shadow-md" />, color: "from-cyan-500 to-cyan-700" },
  { id: 'partners', label: 'PARTNERS', icon: <Handshake className="w-6 h-6 text-white drop-shadow-md" />, color: "from-amber-500 to-amber-700" },
  { id: 'about', label: 'ABOUT', icon: <Info className="w-6 h-6 text-white drop-shadow-md" />, color: "from-teal-500 to-teal-700" },
  { id: 'more', label: '☰ More', icon: <MoreHorizontal className="w-6 h-6 text-white drop-shadow-md" />, color: "from-slate-500 to-slate-700" },
];

// 3D Rendered Icon Wrapper
const Icon3D = ({ children, colorClass }: { children: React.ReactNode, colorClass: string }) => (
  <div className={`relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${colorClass} shadow-[0_4px_10px_rgba(0,0,0,0.15),inset_0_2px_4px_rgba(255,255,255,0.4),inset_0_-2px_4px_rgba(0,0,0,0.2)] shrink-0`}>
    {children}
  </div>
);

// 3D Colored Bullet for submenus
const Bullet3D = ({ colorClass }: { colorClass: string }) => (
  <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${colorClass} shadow-[0_2px_4px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.8),inset_0_-1px_2px_rgba(0,0,0,0.3)] mt-1.5 shrink-0`} />
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [openMegaMenu, setOpenMegaMenu] = useState<string | null>(null);
  const [openSubCategory, setOpenSubCategory] = useState<string | null>(null);
  const [menuSearchQuery, setMenuSearchQuery] = useState('');

  // Auto-close handling on hover (for desktop/mouse users)
  const handleMenuEnter = (menuId: string) => {
    if (menuId !== openMegaMenu) setOpenMegaMenu(menuId);
  };
  
  const handleSubCategoryEnter = (category: string) => {
    if (category !== openSubCategory) setOpenSubCategory(category);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in zoom-in duration-300">
            <Icon3D colorClass="from-blue-400 to-blue-600">
              <Home className="w-16 h-16 text-white drop-shadow-lg p-2" />
            </Icon3D>
            <h1 className="text-3xl font-bold text-gray-900 mt-6 tracking-tight">HOME</h1>
            <p className="text-gray-600 mt-4 max-w-sm leading-relaxed">
              Overview of your daily metrics and quick actions. Welcome to the landing page.
            </p>
          </div>
        );
      case 'manpower':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in zoom-in duration-300">
            <Icon3D colorClass="from-indigo-400 to-indigo-600">
              <Users className="w-16 h-16 text-white drop-shadow-lg p-2" />
            </Icon3D>
            <h1 className="text-3xl font-bold text-gray-900 mt-6 tracking-tight">MANPOWER</h1>
            <p className="text-gray-600 mt-4 max-w-sm leading-relaxed font-medium uppercase">
              Workforce Global Mobility Platform
            </p>
          </div>
        );
      case 'goods':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in zoom-in duration-300">
            <Icon3D colorClass="from-orange-400 to-orange-600">
              <Package className="w-16 h-16 text-white drop-shadow-lg p-2" />
            </Icon3D>
            <h1 className="text-3xl font-bold text-gray-900 mt-6 tracking-tight">GOODS</h1>
            <p className="text-gray-600 mt-4 max-w-sm leading-relaxed font-medium uppercase">
              Global marketplace for customer to manufacturer lowest price timely delivery
            </p>
          </div>
        );
      case 'services':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in zoom-in duration-300">
            <Icon3D colorClass="from-emerald-400 to-emerald-600">
              <Briefcase className="w-16 h-16 text-white drop-shadow-lg p-2" />
            </Icon3D>
            <h1 className="text-3xl font-bold text-gray-900 mt-6 tracking-tight">SERVICES</h1>
            <p className="text-gray-600 mt-4 max-w-sm leading-relaxed font-medium uppercase">
              From birth to death, Naukri to marriage, divorce to investment etc. Global life and mobility operating system
            </p>
          </div>
        );
      case 'menu':
        const filteredMenu = menuItems.filter(item => 
          item.label.toLowerCase().includes(menuSearchQuery.toLowerCase())
        );

        return (
          <div className="w-full flex flex-col h-full animate-in fade-in duration-300 relative">
            
            {/* Sticky Search Box */}
            <div className="sticky top-0 z-20 bg-[#f9fafb] pb-4 pt-2 border-b border-gray-100 mb-4">
              <div className="relative max-w-md mx-auto w-full group shadow-sm rounded-2xl">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="Search menu..."
                  value={menuSearchQuery}
                  onChange={(e) => setMenuSearchQuery(e.target.value)}
                  className="block w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-2xl leading-5 bg-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-[16px]" // 16px prevents iOS auto-zoom
                />
              </div>
            </div>

            {/* Scrollable Menu Items Container */}
            <div className="flex-1 overflow-y-auto pb-10 max-w-md mx-auto w-full flex flex-col gap-4 px-1">
              {filteredMenu.length === 0 && (
                <div className="text-center text-gray-500 mt-10">No menu items found.</div>
              )}
              
              {filteredMenu.map((item) => (
                <div key={item.id} className="flex flex-col">
                  {/* Menu Card */}
                  <div 
                    onMouseEnter={() => handleMenuEnter(item.id)}
                    onClick={() => setOpenMegaMenu(openMegaMenu === item.id ? null : item.id)}
                    className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer hover:border-blue-100 transition-all active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-4">
                      <Icon3D colorClass={item.color}>{item.icon}</Icon3D>
                      <span className="font-bold text-gray-800 text-[15px]">{item.label}</span>
                    </div>
                    {item.hasMegaMenu && (
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openMegaMenu === item.id ? 'rotate-180' : ''}`} />
                    )}
                  </div>

                  {/* Mega Menu Dropdown */}
                  {item.hasMegaMenu && openMegaMenu === item.id && (
                    <div className="mt-2 ml-4 pl-4 border-l-2 border-gray-100 flex flex-col gap-3 animate-in slide-in-from-top-2 duration-200">
                      
                      {/* High Value Action Buttons */}
                      <div className="flex flex-wrap gap-2 mb-2">
                        <button className="flex-1 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 font-semibold text-xs py-2 px-3 rounded-lg border border-blue-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform">
                          <Search className="w-3 h-3" /> Find a Job
                        </button>
                        <button className="flex-1 bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-700 font-semibold text-xs py-2 px-3 rounded-lg border border-indigo-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform">
                          <Users className="w-3 h-3" /> Hire Manpower
                        </button>
                        <button className="flex-1 bg-gradient-to-r from-emerald-50 to-emerald-100 text-emerald-700 font-semibold text-xs py-2 px-3 rounded-lg border border-emerald-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform">
                          <GraduationCap className="w-3 h-3" /> Study Abroad
                        </button>
                      </div>

                      {/* Sub Categories Accordion */}
                      {manpowerSubMenu.map((sub, idx) => (
                        <div key={idx} className="flex flex-col bg-gray-50/50 rounded-xl border border-gray-100 overflow-hidden">
                          <div 
                            onMouseEnter={() => handleSubCategoryEnter(sub.category)}
                            onClick={() => setOpenSubCategory(openSubCategory === sub.category ? null : sub.category)}
                            className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                               <div className={`flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br ${sub.color} shadow-inner`}>
                                  {sub.icon}
                               </div>
                              <span className="font-semibold text-gray-700 text-sm">{sub.category}</span>
                            </div>
                            <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${openSubCategory === sub.category ? 'rotate-90' : ''}`} />
                          </div>
                          
                          {/* Sub Items List */}
                          {openSubCategory === sub.category && (
                            <div className="p-3 bg-white border-t border-gray-100 flex flex-col gap-2 animate-in slide-in-from-top-1 duration-200">
                              {sub.items.map((listItem, i) => (
                                <div key={i} className="flex items-start gap-3 p-1.5 hover:bg-gray-50 rounded-md cursor-pointer transition-colors">
                                  <Bullet3D colorClass={sub.bulletColor} />
                                  <span className="text-gray-600 text-sm font-medium">{listItem}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#f9fafb] text-gray-900 overflow-hidden font-sans relative">
      
      {/* Main Scrollable Content Area */}
      <main className="flex-1 w-full h-full overflow-y-auto px-4 pt-6 pb-[100px]">
        {renderContent()}
      </main>

      {/* Simple, Solid Rectangular Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <nav className="flex justify-between items-center w-full px-2 sm:px-6 pb-safe pt-2">
          
          {/* 1. Home */}
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Home className={`w-7 h-7 mb-1 transition-transform ${activeTab === 'home' ? 'scale-110 fill-blue-50 text-blue-600' : ''}`} />
            <span className={`text-[10px] font-semibold tracking-wide ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-500'}`}>Home</span>
          </button>

          {/* 2. Manpower */}
          <button 
            onClick={() => setActiveTab('manpower')}
            className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-colors ${activeTab === 'manpower' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Users className={`w-7 h-7 mb-1 transition-transform ${activeTab === 'manpower' ? 'scale-110 fill-blue-50 text-blue-600' : ''}`} />
            <span className={`text-[10px] font-semibold tracking-wide ${activeTab === 'manpower' ? 'text-blue-600' : 'text-gray-500'}`}>Manpower</span>
          </button>

          {/* 3. Goods */}
          <button 
            onClick={() => setActiveTab('goods')}
            className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-colors ${activeTab === 'goods' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Package className={`w-7 h-7 mb-1 transition-transform ${activeTab === 'goods' ? 'scale-110 fill-blue-50 text-blue-600' : ''}`} />
            <span className={`text-[10px] font-semibold tracking-wide ${activeTab === 'goods' ? 'text-blue-600' : 'text-gray-500'}`}>Goods</span>
          </button>

          {/* 4. Services */}
          <button 
            onClick={() => setActiveTab('services')}
            className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-colors ${activeTab === 'services' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Briefcase className={`w-7 h-7 mb-1 transition-transform ${activeTab === 'services' ? 'scale-110 fill-blue-50 text-blue-600' : ''}`} />
            <span className={`text-[10px] font-semibold tracking-wide ${activeTab === 'services' ? 'text-blue-600' : 'text-gray-500'}`}>Services</span>
          </button>

          {/* 5. Menu */}
          <button 
            onClick={() => setActiveTab('menu')}
            className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-colors ${activeTab === 'menu' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <MenuIcon className={`w-7 h-7 mb-1 transition-transform ${activeTab === 'menu' ? 'scale-110 text-blue-600' : ''}`} />
            <span className={`text-[10px] font-semibold tracking-wide ${activeTab === 'menu' ? 'text-blue-600' : 'text-gray-500'}`}>Menu</span>
          </button>

        </nav>
      </div>

      {/* Safe Area utility style for iOS bottom bar */}
      <style dangerouslySetInnerHTML={{__html: `
        .pb-safe { padding-bottom: env(safe-area-inset-bottom, 8px); }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}