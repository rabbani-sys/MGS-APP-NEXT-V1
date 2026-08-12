import React, { useState, useEffect } from 'react';
import { 
  Home, Users, Package, Briefcase, Menu, Search, 
  ChevronRight, ChevronDown, GraduationCap, PlaneTakeoff, 
  Globe2, Building2, Store, Handshake, Info, MoreHorizontal,
  Ship, UserPlus, Factory, BriefcaseBusiness, MapPin
} from 'lucide-react';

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

const menuItems = [
  { id: 'home', label: 'Home', icon: <Home className="w-6 h-6 text-white drop-shadow-md" />, color: "from-blue-400 to-blue-600" },
  { id: 'manpower_career', label: 'MANPOWER & CAREER', icon: <Users className="w-6 h-6 text-white drop-shadow-md" />, color: "from-indigo-400 to-indigo-600", hasMegaMenu: true },
  { id: 'goods', label: 'GOODS', icon: <Package className="w-6 h-6 text-white drop-shadow-md" />, color: "from-orange-400 to-orange-600", hasMegaMenu: true },
  { id: 'services', label: 'SERVICES', icon: <Briefcase className="w-6 h-6 text-white drop-shadow-md" />, color: "from-emerald-400 to-emerald-600", hasMegaMenu: true },
  { id: 'business', label: 'BUSINESS', icon: <BriefcaseBusiness className="w-6 h-6 text-white drop-shadow-md" />, color: "from-gray-500 to-gray-700", hasMegaMenu: true },
  { id: 'global', label: 'GLOBAL', icon: <Globe2 className="w-6 h-6 text-white drop-shadow-md" />, color: "from-cyan-500 to-cyan-700", hasMegaMenu: true },
  { id: 'partners', label: 'PARTNERS', icon: <Handshake className="w-6 h-6 text-white drop-shadow-md" />, color: "from-amber-500 to-amber-700" },
  { id: 'about', label: 'ABOUT', icon: <Info className="w-6 h-6 text-white drop-shadow-md" />, color: "from-teal-500 to-teal-700" },
  { id: 'more', label: '☰ More', icon: <MoreHorizontal className="w-6 h-6 text-white drop-shadow-md" />, color: "from-slate-500 to-slate-700" },
];

const Bullet3D = ({ colorClass }: { colorClass: string }) => (
  <div className={`w-2.5 h-2.5 mt-1 rounded-full bg-gradient-to-br ${colorClass} shadow-[inset_-1px_-1px_2px_rgba(0,0,0,0.3),_1px_1px_2px_rgba(0,0,0,0.2)] shrink-0`} />
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubCategory, setOpenSubCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Auto-close subcategory when changing main menu
  useEffect(() => {
    setOpenSubCategory(null);
  }, [openMenu]);

  const handleMenuToggle = (id: string) => {
    if (id === 'home') {
      setActiveTab('home');
    } else {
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
      case 'menu':
        return (
          <div className="flex flex-col h-full bg-[#f9fafb]">
            <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-3 ml-1">Menu Navigator</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Search menus..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-100/80 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm font-medium" 
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 pb-28 space-y-3">
              {menuItems.filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase())).map((item) => (
                <div key={item.id} className="flex flex-col bg-white rounded-2xl border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.03)] overflow-hidden transition-all duration-300">
                  
                  <div 
                    onClick={() => handleMenuToggle(item.id)}
                    className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors select-none group"
                  >
                    <div className="flex items-center gap-4">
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
                          <button className="flex-1 bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-teal-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <UserPlus className="w-3.5 h-3.5" /> Offer Services
                          </button>
                        </div>
                      )}

                      {item.id === 'business' && (
                        <div className="flex flex-wrap gap-2 mb-3 mt-3">
                          <button className="flex-1 bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-gray-300 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <Building2 className="w-3.5 h-3.5" /> Post a Job
                          </button>
                          <button className="flex-1 bg-gradient-to-r from-slate-50 to-slate-100 text-slate-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-slate-300 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <Factory className="w-3.5 h-3.5" /> Sell B2B
                          </button>
                        </div>
                      )}

                      {item.id === 'global' && (
                        <div className="flex flex-wrap gap-2 mb-3 mt-3">
                          <button className="flex-1 bg-gradient-to-r from-cyan-50 to-cyan-100 text-cyan-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-cyan-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <MapPin className="w-3.5 h-3.5" /> Explore Regions
                          </button>
                          <button className="flex-1 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 font-semibold text-xs py-2.5 px-3 rounded-lg border border-blue-200 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform hover:shadow-md">
                            <PlaneTakeoff className="w-3.5 h-3.5" /> Work Abroad
                          </button>
                        </div>
                      )}

                      <div className="space-y-2 mt-2">
                        {(() => {
                          let subMenuData: { category: string; icon: JSX.Element; color: string; bulletColor: string; items: string[]; }[] = [];
                          if (item.id === 'manpower_career') subMenuData = manpowerSubMenu;
                          else if (item.id === 'goods') subMenuData = goodsSubMenu;
                          else if (item.id === 'services') subMenuData = servicesSubMenu;
                          else if (item.id === 'business') subMenuData = businessSubMenu;
                          else if (item.id === 'global') subMenuData = globalSubMenu;

                          return subMenuData.map((sub, idx) => (
                            <div key={idx} className="flex flex-col bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                              <div 
                                onMouseEnter={() => handleSubCategoryEnter(sub.category)}
                                onClick={() => setOpenSubCategory(openSubCategory === sub.category ? null : sub.category)}
                                className="flex items-center justify-between p-3 cursor-pointer hover:bg-blue-50/50 transition-colors group"
                              >
                                <div className="flex items-center gap-3">
                                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${sub.color} shadow-[inset_1px_1px_2px_rgba(255,255,255,0.4),_1px_2px_4px_rgba(0,0,0,0.1)] flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    {React.cloneElement(sub.icon, { className: 'w-4 h-4 text-white' })}
                                  </div>
                                  <span className="font-semibold text-gray-700 text-sm group-hover:text-blue-700 transition-colors">{sub.category}</span>
                                </div>
                                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${openSubCategory === sub.category ? 'rotate-90 text-blue-500' : ''}`} />
                              </div>
                              
                              {openSubCategory === sub.category && (
                                <div className="p-2 bg-gray-50/50 border-t border-gray-100 flex flex-col gap-1 animate-in slide-in-from-top-2 duration-200">
                                  {sub.items.map((listItem, i) => (
                                    <div key={i} className="flex items-start gap-3 px-3 py-2 hover:bg-white rounded-lg cursor-pointer transition-all hover:shadow-sm border border-transparent hover:border-gray-100 group">
                                      <Bullet3D colorClass={sub.bulletColor} />
                                      <span className="text-gray-600 text-sm font-medium group-hover:text-gray-900 group-hover:translate-x-1 transition-all">{listItem}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ));
                        })()}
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

      {/* Rectangular Fixed Footer Navigator */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <nav className="flex justify-around items-center px-2 pb-[env(safe-area-inset-bottom,0.5rem)] pt-1">
          
          <button onClick={() => setActiveTab('home')} className="flex flex-col items-center justify-center flex-1 p-2 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'home' ? 'bg-blue-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Home className={`w-6 h-6 ${activeTab === 'home' ? 'text-blue-600 fill-blue-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-500'}`}>Home</span>
          </button>

          <button onClick={() => setActiveTab('manpower')} className="flex flex-col items-center justify-center flex-1 p-2 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'manpower' ? 'bg-indigo-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Users className={`w-6 h-6 ${activeTab === 'manpower' ? 'text-indigo-600 fill-indigo-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'manpower' ? 'text-indigo-600' : 'text-gray-500'}`}>Manpower</span>
          </button>

          <button onClick={() => setActiveTab('goods')} className="flex flex-col items-center justify-center flex-1 p-2 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'goods' ? 'bg-orange-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Package className={`w-6 h-6 ${activeTab === 'goods' ? 'text-orange-600 fill-orange-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'goods' ? 'text-orange-600' : 'text-gray-500'}`}>Goods</span>
          </button>

          <button onClick={() => setActiveTab('services')} className="flex flex-col items-center justify-center flex-1 p-2 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'services' ? 'bg-emerald-50 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Briefcase className={`w-6 h-6 ${activeTab === 'services' ? 'text-emerald-600 fill-emerald-100' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'services' ? 'text-emerald-600' : 'text-gray-500'}`}>Services</span>
          </button>

          <button onClick={() => setActiveTab('menu')} className="flex flex-col items-center justify-center flex-1 p-2 outline-none group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${activeTab === 'menu' ? 'bg-gray-100 scale-110' : 'group-hover:bg-gray-50 group-hover:scale-105'}`}>
              <Menu className={`w-6 h-6 ${activeTab === 'menu' ? 'text-gray-900' : 'text-gray-500'}`} />
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-colors ${activeTab === 'menu' ? 'text-gray-900' : 'text-gray-500'}`}>Menu</span>
          </button>

        </nav>
      </div>
    </div>
  );
}