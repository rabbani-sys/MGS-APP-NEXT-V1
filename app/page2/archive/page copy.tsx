"use client";
import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
  Home, User, Globe, Radio, Briefcase, MapPin, 
  Calendar, Clock, Zap, Star, Video, ChevronRight, 
  Search, Bell, CheckCircle, Navigation, PlayCircle, Ticket,
  ShieldAlert, Lock, UserPlus, Building2, CheckSquare, Unlock
} from 'lucide-react';

// --- MOCK DATA FOR HIRING & EVENTS ---
const EXPERTS = [
  { id: 'e1', name: 'Sarah Jenkins', role: 'Senior React Architect', company: 'TechNova', rating: 4.9, distance: '2 mins away', rate: '$150/hr', status: 'Available Now', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
  { id: 'e2', name: 'David Chen', role: 'UX Director', company: 'CreativePulse', rating: 4.8, distance: '5 mins away', rate: '$120/hr', status: 'Available Now', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
  { id: 'e3', name: 'Aisha Patel', role: 'VP of Engineering', company: 'FinFlow', rating: 5.0, distance: '12 mins away', rate: '$200/hr', status: 'In Session', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200' },
];

const EVENTS = [
  { id: 'evt1', title: 'Global AI Summit 2026', type: 'Conference', date: 'Aug 15, 2026', time: '10:00 AM IST', venue: 'Virtual & BKC, Mumbai', price: 49.00, image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800', featured: true },
  { id: 'evt2', title: 'Design Hiring Drive', type: 'Recruitment', date: 'Aug 18, 2026', time: '02:00 PM IST', venue: 'WeWork Galaxy, Bangalore', price: 0.00, image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800' },
  { id: 'evt3', title: 'Fintech Startup Pitch', type: 'Live Pitch', date: 'Aug 20, 2026', time: '06:00 PM IST', venue: 'Live Stream', price: 15.00, image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=800' },
];

const LIVE_STREAMS = [
  { id: 'l1', title: 'Live System Design Interview Mock', host: 'TechNova Engineering', viewers: '12.4K', tags: ['Engineering', 'Mock Interview'], image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800' },
  { id: 'l2', title: 'Ask Me Anything: Product Management', host: 'Elena Rodriguez', viewers: '8.2K', tags: ['Product', 'AMA'], image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800' },
];

// --- APP CONTEXT ---
const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentView, setCurrentView] = useState('home'); // home, interview, live, country, account
  const [userRole, setUserRole] = useState('guest'); // guest, candidate, employer_pending, employer_approved
  const [location, setLocation] = useState('Kolkata, India');
  const [bookings, setBookings] = useState([]);
  
  const navigateTo = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bookEvent = (event) => {
    setBookings(prev => [...prev, { ...event, bookingId: `BKG-${Math.floor(Math.random()*10000)}`, bookingType: 'Event' }]);
    alert(`Successfully booked ticket for ${event.title}!`); // Replaced with toast in real app
  };

  const bookInterview = (expert) => {
    setBookings(prev => [...prev, { ...expert, bookingId: `INT-${Math.floor(Math.random()*10000)}`, bookingType: 'Interview', time: 'Now' }]);
    navigateTo('account');
  };

  return (
    <AppContext.Provider value={{ currentView, navigateTo, location, setLocation, bookings, bookEvent, bookInterview, userRole, setUserRole }}>
      {children}
    </AppContext.Provider>
  );
}
const useAppContext = () => useContext(AppContext);

// --- SHARED UI COMPONENTS (Keeping the glassmorphic theme) ---
const GlassCard = ({ children, className = '', onClick }) => (
  <div onClick={onClick} className={`bg-white/50 backdrop-blur-2xl border border-white/80 rounded-[2rem] shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] ${className}`}>
    {children}
  </div>
);

const NeonButton = ({ children, onClick, primary = false, className = '', icon: Icon, disabled = false }) => (
  <button onClick={onClick} disabled={disabled} className={`relative group overflow-hidden rounded-2xl px-6 py-3 font-bold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95
      ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      ${primary ? 'bg-rose-500 text-white shadow-[0_8px_25px_rgba(244,63,94,0.3)]' : 'bg-white/70 text-slate-700 border border-white shadow-sm'}
      ${className}
    `}>
    <span className="relative z-10 flex items-center gap-2">
      {children}
      {Icon && <Icon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
    </span>
  </button>
);

// --- VIEWS ---

const HomeView = () => {
  const { navigateTo, location, bookEvent } = useAppContext();
  const featuredEvent = EVENTS[0];

  return (
    <div className="animate-fade-in space-y-8">
      {/* Top Bar Area */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-xs font-bold text-rose-500 tracking-wider uppercase mb-1 flex items-center gap-1">
            <Navigation className="w-3 h-3" /> Current Location
          </p>
          <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            {location}
          </h1>
        </div>
        <div className="w-12 h-12 rounded-full bg-white/60 border border-white shadow-sm flex items-center justify-center relative cursor-pointer">
          <Bell className="w-5 h-5 text-slate-700" />
          <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
        </div>
      </div>

      {/* Rapido-style Instant Action */}
      <GlassCard className="p-6 overflow-hidden relative" onClick={() => navigateTo('interview')}>
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-rose-200 rounded-full mix-blend-multiply blur-2xl opacity-50" />
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-amber-200 rounded-full mix-blend-multiply blur-2xl opacity-50" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold mb-3">
              <Zap className="w-4 h-4 fill-current" /> High Demand
            </div>
            <h2 className="text-3xl font-black text-slate-800 mb-2 leading-tight">Need an Interviewer Now?</h2>
            <p className="text-slate-600 font-medium">Connect with top industry experts instantly for mock interviews or hiring screens.</p>
          </div>
          <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl shadow-slate-900/20 active:scale-95 transition-transform flex items-center justify-center gap-2 whitespace-nowrap">
            <Search className="w-5 h-5" /> Find Expert
          </button>
        </div>
      </GlassCard>

      {/* BookMyShow-style Event Banner */}
      <div>
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-extrabold text-slate-800">Featured Events</h3>
          <span className="text-sm font-bold text-rose-500 cursor-pointer">View All</span>
        </div>
        
        <GlassCard className="overflow-hidden p-2 group">
          <div className="relative h-48 sm:h-64 rounded-3xl overflow-hidden mb-4">
            <img src={featuredEvent.image} alt={featuredEvent.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div>
                <span className="px-2 py-1 bg-rose-500 text-white text-xs font-bold rounded mb-2 inline-block">PREMIERE</span>
                <h4 className="text-2xl font-black text-white">{featuredEvent.title}</h4>
                <p className="text-white/80 text-sm font-medium flex items-center gap-1 mt-1">
                  <Calendar className="w-4 h-4" /> {featuredEvent.date}
                </p>
              </div>
            </div>
          </div>
          <div className="p-2 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">Starting from</p>
              <p className="text-xl font-black text-slate-800">${featuredEvent.price.toFixed(2)}</p>
            </div>
            <NeonButton primary className="!py-2 !px-6" onClick={() => bookEvent(featuredEvent)}>Book Ticket</NeonButton>
          </div>
        </GlassCard>
      </div>

      {/* Live Hiring Streams */}
      <div>
        <h3 className="text-xl font-extrabold text-slate-800 mb-4 flex items-center gap-2">
          <Radio className="w-5 h-5 text-rose-500" /> Live Now
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x hide-scrollbar">
          {LIVE_STREAMS.map(stream => (
            <GlassCard key={stream.id} className="min-w-[280px] snap-center p-2 cursor-pointer" onClick={() => navigateTo('live')}>
              <div className="relative h-36 rounded-2xl overflow-hidden mb-3">
                <img src={stream.image} alt={stream.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 px-2 py-0.5 bg-red-500 text-white text-[10px] font-black rounded uppercase animate-pulse flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span> Live
                </div>
                <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-bold rounded-lg flex items-center gap-1">
                  <User className="w-3 h-3" /> {stream.viewers}
                </div>
              </div>
              <div className="px-2 pb-2">
                <h4 className="text-base font-bold text-slate-800 line-clamp-1 mb-1">{stream.title}</h4>
                <p className="text-sm text-slate-500">{stream.host}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};

const InterviewBookingView = () => {
  const { bookInterview } = useAppContext();
  const [searching, setSearching] = useState(true);

  useEffect(() => {
    // Simulate finding experts nearby (Rapido style)
    const timer = setTimeout(() => setSearching(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="animate-fade-in h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-slate-800">Instant Interview</h1>
        <p className="text-slate-500 font-medium mt-1">Book an expert for right now.</p>
      </div>

      {/* Radar Map Placeholder */}
      <div className="relative w-full h-64 bg-slate-200/50 rounded-[2.5rem] border-2 border-white mb-6 overflow-hidden flex flex-col items-center justify-center flex-shrink-0 shadow-inner">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         {searching ? (
           <>
            <div className="w-4 h-4 bg-rose-500 rounded-full z-10"></div>
            <div className="absolute w-20 h-20 border-4 border-rose-500/30 rounded-full animate-ping"></div>
            <div className="absolute w-40 h-40 border-4 border-rose-500/20 rounded-full animate-ping" style={{ animationDelay: '0.2s'}}></div>
            <div className="absolute w-60 h-60 border-4 border-rose-500/10 rounded-full animate-ping" style={{ animationDelay: '0.4s'}}></div>
            <p className="absolute bottom-6 text-sm font-bold text-slate-600 bg-white/80 px-4 py-2 rounded-full backdrop-blur">Finding experts near you...</p>
           </>
         ) : (
           <div className="flex items-center gap-2 text-emerald-600 font-bold bg-white/80 px-6 py-3 rounded-full backdrop-blur shadow-sm">
             <CheckCircle className="w-5 h-5" /> 3 Experts Available
           </div>
         )}
      </div>

      <div className="space-y-4 flex-grow pb-10">
        {!searching && EXPERTS.map((expert, idx) => (
          <GlassCard key={expert.id} className="p-4 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s`}}>
            <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
              <img src={expert.image} alt={expert.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">{expert.name}</h3>
              <p className="text-sm text-slate-500">{expert.role} • {expert.company}</p>
              <div className="flex items-center gap-3 mt-2 text-xs font-bold">
                <span className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2 py-0.5 rounded"><Star className="w-3 h-3 fill-current"/> {expert.rating}</span>
                <span className="text-slate-400">•</span>
                <span className="text-rose-500 bg-rose-50 px-2 py-0.5 rounded">{expert.distance}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <span className="font-black text-slate-800">{expert.rate}</span>
              <button onClick={() => bookInterview(expert)} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold active:scale-95 transition-transform">
                Book
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

const LiveEventsView = () => {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800 flex items-center gap-3">
           Live Feed <span className="flex h-3 w-3 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span></span>
        </h1>
        <p className="text-slate-500 font-medium mt-1">Join active hiring events globally.</p>
      </div>

      <div className="space-y-6">
        {LIVE_STREAMS.map(stream => (
          <GlassCard key={stream.id} className="p-2 relative group cursor-pointer overflow-hidden">
            <div className="relative aspect-video rounded-3xl overflow-hidden mb-3 bg-slate-900">
               <img src={stream.image} alt={stream.title} className="w-full h-full object-cover opacity-80" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform">
                   <PlayCircle className="w-8 h-8 text-white" />
                 </div>
               </div>
               <div className="absolute top-4 left-4 flex gap-2">
                 <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-lg uppercase flex items-center gap-1"><Radio className="w-3 h-3"/> Live</span>
                 <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-xs font-bold rounded-lg flex items-center gap-1"><User className="w-3 h-3"/> {stream.viewers}</span>
               </div>
            </div>
            <div className="px-3 pb-3">
              <h3 className="text-xl font-bold text-slate-800 mb-2">{stream.title}</h3>
              <p className="text-sm text-slate-500 font-medium mb-3">Hosted by {stream.host}</p>
              <div className="flex gap-2">
                {stream.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold border border-slate-200">#{tag}</span>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

const AccountView = () => {
  const { bookings, userRole, setUserRole } = useAppContext();
  const [activeTab, setActiveTab] = useState('candidate'); // 'candidate' or 'employer'

  const handleEmployerSubmit = (e) => {
    e.preventDefault();
    setUserRole('employer_pending');
  };

  return (
    <div className="animate-fade-in space-y-6 pb-12">
      {/* Role Toggle Switch */}
      <div className="flex bg-white/50 backdrop-blur-md p-1 rounded-2xl border border-white/60 shadow-sm mb-6">
        <button 
          onClick={() => setActiveTab('candidate')}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'candidate' ? 'bg-white text-rose-500 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Candidate / Guest
        </button>
        <button 
          onClick={() => setActiveTab('employer')}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'employer' ? 'bg-white text-rose-500 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Employer / Partner
        </button>
      </div>

      {activeTab === 'candidate' && (
        <div className="space-y-8 animate-fade-in-up">
          {/* Guest/Candidate Header */}
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-rose-400 to-amber-400 p-1 shadow-lg shadow-rose-200">
              <div className="w-full h-full rounded-full border-4 border-white bg-slate-100 overflow-hidden flex items-center justify-center">
                 <User className="w-10 h-10 text-slate-400" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-800">Guest User</h1>
              <div className="inline-flex mt-2 px-3 py-1 bg-slate-200 text-slate-600 text-xs font-bold rounded-full items-center gap-1">
                <UserPlus className="w-3 h-3" /> Unregistered Profile
              </div>
            </div>
          </div>

          {/* Profile Completion CTA for Guests */}
          {userRole === 'guest' && (
            <GlassCard className="p-5 border-l-4 border-l-amber-500 bg-amber-50/30">
              <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                <Unlock className="w-5 h-5 text-amber-500" /> Unlock Full Potential
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-4 font-medium">
                You are exploring as a guest. You can take interviews and track them, but creating a complete profile allows employers to find you directly!
              </p>
              <NeonButton primary className="!py-2 text-sm" onClick={() => setUserRole('candidate')}>
                Create Complete Profile Now
              </NeonButton>
            </GlassCard>
          )}

          {/* Tracked Dashboard (Works for guests too) */}
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 mb-4 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-rose-500" /> My Activity Dashboard
            </h2>
            {bookings.length === 0 ? (
              <GlassCard className="p-8 text-center border-dashed border-2">
                <Ticket className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-bold">No active interviews or events booked yet.</p>
              </GlassCard>
            ) : (
              <div className="space-y-4">
                {bookings.map((b, i) => (
                  <GlassCard key={i} className="p-5 flex flex-col sm:flex-row gap-4 justify-between border-l-4 border-l-rose-500">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{b.bookingType}</span>
                        <span className="text-xs font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded">ID: {b.bookingId}</span>
                      </div>
                      <h3 className="font-bold text-slate-800 text-lg">{b.title || b.name}</h3>
                      <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                        <Clock className="w-4 h-4"/> {b.date || 'Today'} • {b.time || b.rate}
                      </p>
                    </div>
                    <div className="flex items-center justify-start sm:justify-end">
                       <button className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm border border-slate-200">View Details</button>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'employer' && (
        <div className="animate-fade-in-up">
          {(userRole === 'guest' || userRole === 'candidate') && (
            <GlassCard className="p-6 md:p-8">
              <div className="text-center mb-8">
                <Building2 className="w-12 h-12 text-slate-800 mx-auto mb-4" />
                <h2 className="text-2xl font-black text-slate-800">Partner Registration</h2>
                <p className="text-sm text-slate-500 mt-2 font-medium">Employers, CRAs, Consultants, and Agents must create an account and be verified by our admin team before posting jobs or conducting interviews.</p>
              </div>

              <form onSubmit={handleEmployerSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Organization Type</label>
                  <select className="w-full p-4 rounded-xl bg-white/60 border border-slate-200 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-400">
                    <option>Direct Employer</option>
                    <option>CRA (Corporate Recruitment Agency)</option>
                    <option>Independent Consultant</option>
                    <option>Hiring Agent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Company / Agency Name</label>
                  <input type="text" required placeholder="e.g. TechNova Solutions" className="w-full p-4 rounded-xl bg-white/60 border border-slate-200 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-400" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Official Email</label>
                  <input type="email" required placeholder="name@company.com" className="w-full p-4 rounded-xl bg-white/60 border border-slate-200 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-400" />
                </div>
                <NeonButton primary className="w-full mt-4" type="submit">
                  Submit for Verification
                </NeonButton>
              </form>
            </GlassCard>
          )}

          {userRole === 'employer_pending' && (
            <GlassCard className="p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
              <Lock className="w-16 h-16 text-amber-500 mb-6 animate-pulse" />
              <h2 className="text-2xl font-black text-slate-800 mb-2">Verification Pending</h2>
              <p className="text-slate-600 font-medium max-w-md">
                Your partner account is currently under review by the MGS Admin Team. You will be notified via email once approved, granting you access to post jobs and schedule live interviews.
              </p>
              <button onClick={() => setUserRole('employer_approved')} className="mt-8 text-xs font-bold text-slate-400 underline decoration-slate-300 hover:text-slate-600">
                (Demo: Click to simulate Admin Approval)
              </button>
            </GlassCard>
          )}

          {userRole === 'employer_approved' && (
            <div className="space-y-6">
               <div className="flex justify-between items-end mb-6">
                 <div>
                   <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                     <ShieldAlert className="w-6 h-6 text-emerald-500" /> Verified Partner
                   </h2>
                   <p className="text-slate-500 font-medium text-sm">TechNova Solutions (Direct Employer)</p>
                 </div>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <GlassCard className="p-6 cursor-pointer hover:scale-[1.02] transition-transform flex flex-col items-center text-center justify-center gap-3">
                   <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-500"><Briefcase className="w-6 h-6"/></div>
                   <h3 className="font-bold text-slate-800">Post a New Job</h3>
                 </GlassCard>
                 <GlassCard className="p-6 cursor-pointer hover:scale-[1.02] transition-transform flex flex-col items-center text-center justify-center gap-3">
                   <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-500"><Video className="w-6 h-6"/></div>
                   <h3 className="font-bold text-slate-800">Host Live Interview</h3>
                 </GlassCard>
               </div>

               <GlassCard className="p-6 mt-4">
                 <h3 className="font-extrabold text-slate-800 mb-4">Active Postings</h3>
                 <div className="text-center py-6 text-slate-500 font-medium border-2 border-dashed border-slate-200 rounded-xl">
                   You have no active job postings or events yet.
                 </div>
               </GlassCard>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// --- MOBILE NATIVE-APP FOOTER NAVIGATION ---
const MobileBottomNav = () => {
  const { currentView, navigateTo } = useAppContext();
  
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'interview', icon: Briefcase, label: 'Interview' },
    { id: 'live', icon: Radio, label: 'Live' },
    { id: 'country', icon: Globe, label: 'Global' },
    { id: 'account', icon: User, label: 'Account' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 px-4 pb-6 pt-2 bg-white/70 backdrop-blur-2xl border-t border-white/80 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] md:hidden">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map(item => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          return (
            <button 
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className="flex flex-col items-center justify-center w-14 h-14 relative group"
            >
              {isActive && (
                <span className="absolute inset-0 bg-rose-100 rounded-2xl scale-110 -z-10 transition-transform"></span>
              )}
              <Icon className={`w-6 h-6 mb-1 transition-all duration-300 ${isActive ? 'text-rose-500 scale-110' : 'text-slate-400 group-hover:text-slate-600'}`} />
              <span className={`text-[10px] font-bold transition-colors ${isActive ? 'text-rose-600' : 'text-slate-400'}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

// --- DESKTOP FLOATING NAVIGATION ---
const DesktopNavbar = () => {
  const { currentView, navigateTo } = useAppContext();
  
  return (
    <nav className="hidden md:block fixed top-6 inset-x-auto w-full max-w-3xl left-1/2 -translate-x-1/2 z-50 animate-fade-in-down">
      <GlassCard className="px-6 py-3 flex items-center justify-between !rounded-[2rem] shadow-lg shadow-slate-200/50">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigateTo('home')}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-400 to-amber-400 flex items-center justify-center shadow-md">
            <Zap className="w-5 h-5 text-white fill-current" />
          </div>
          <span className="font-black text-slate-800 tracking-wider text-lg">MGS<span className="text-rose-500"> INSTA HIRING</span></span>
        </div>

        <div className="flex items-center gap-1 bg-white/50 rounded-full p-1 border border-slate-200 shadow-inner">
          {['home', 'interview', 'live', 'country'].map((view) => (
            <button 
              key={view} onClick={() => navigateTo(view)}
              className={`px-5 py-2 rounded-full text-sm font-bold capitalize transition-all ${currentView === view ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              {view}
            </button>
          ))}
        </div>

        <button onClick={() => navigateTo('account')} className="p-3 bg-slate-900 text-white rounded-full hover:scale-105 transition-transform shadow-md">
          <User className="w-5 h-5" />
        </button>
      </GlassCard>
    </nav>
  );
};

// --- MAIN APP COMPONENT ---
function AppContent() {
  const { currentView } = useAppContext();
  const [showSplash, setShowSplash] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Start fade out after 2.5 seconds
    const exitTimer = setTimeout(() => setIsExiting(true), 2500); 
    // Remove from DOM completely after the transition completes
    const removeTimer = setTimeout(() => setShowSplash(false), 3200); 
    return () => { clearTimeout(exitTimer); clearTimeout(removeTimer); };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans overflow-x-hidden relative">
      
      {}
      {showSplash && (
        <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-50/95 backdrop-blur-xl transition-opacity duration-700 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
           <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
              <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-rose-200/40 mix-blend-multiply blur-[120px] animate-blob" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-amber-100/40 mix-blend-multiply blur-[120px] animate-blob animation-delay-2000" />
           </div>
           
           <div className="relative z-10 flex flex-col items-center px-6 text-center animate-fade-in-up">
              <div 
                className="mb-8 w-80 h-80 md:w-96 md:h-96 relative flex items-center justify-center"
                style={{ perspective: '1000px' }}
              >
                 <img 
                   src="/splash/splash-logo.png" 
                   alt="MGS Insta Hiring" 
                   className="w-full h-full object-contain drop-shadow-2xl animate-spin-3d" 
                   style={{ transformStyle: 'preserve-3d' }}
                 />
              </div>
              
              <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight mb-4 drop-shadow-sm">
                MGS <span className="text-rose-500">INSTA HIRING</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 font-bold mb-8 max-w-sm drop-shadow-sm">
                Naukri nau minute me.
              </p>
              
              <div className="flex items-center gap-2 mt-4">
                 <span className="w-3 h-3 rounded-full bg-rose-500 animate-bounce"></span>
                 <span className="w-3 h-3 rounded-full bg-amber-500 animate-bounce" style={{animationDelay: '0.1s'}}></span>
                 <span className="w-3 h-3 rounded-full bg-fuchsia-500 animate-bounce" style={{animationDelay: '0.2s'}}></span>
              </div>
           </div>
        </div>
      )}

      {/* Animated Light Theme Background (Retained from previous) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-slate-50/50">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-rose-200/40 mix-blend-multiply blur-[120px] animate-blob" />
          <div className="absolute top-[40%] -right-[10%] w-[50%] h-[60%] rounded-full bg-amber-100/40 mix-blend-multiply blur-[120px] animate-blob animation-delay-2000" />
          <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-fuchsia-200/30 mix-blend-multiply blur-[120px] animate-blob animation-delay-4000" />
      </div>

      <DesktopNavbar />

      <main className="relative z-10 min-h-screen flex flex-col pt-6 px-4 md:pt-32 max-w-3xl mx-auto pb-32 md:pb-12">
        {currentView === 'home' && <HomeView />}
        {currentView === 'interview' && <InterviewBookingView />}
        {currentView === 'live' && <LiveEventsView />}
        {currentView === 'country' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in">
             <Globe className="w-20 h-20 text-rose-200 mb-6 animate-pulse" />
             <h2 className="text-3xl font-black text-slate-800 mb-2">Global Reach</h2>
             <p className="text-slate-500 max-w-sm">MGS Insta Hiring operates globally. We auto-detect your region to find the best local hiring events and experts.</p>
             <NeonButton primary className="mt-8">Change Region manually</NeonButton>
          </div>
        )}
        {currentView === 'account' && <AccountView />}
      </main>

      <MobileBottomNav />

      {/* Global Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes spin3d {
          0% { transform: rotateY(-15deg) rotateX(5deg) scale(0.95); }
          50% { transform: rotateY(15deg) rotateX(-5deg) scale(1.05); }
          100% { transform: rotateY(-15deg) rotateX(5deg) scale(0.95); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.4s ease-out forwards; opacity: 0; }
        .animate-fade-in-down { animation: fadeInDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
        .animate-blob { animation: blob 12s infinite; }
        .animate-spin-3d { animation: spin3d 6s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        
        /* Hide scrollbar for horizontal scrolling elements */
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        /* iOS Safe Area Padding for Bottom Nav */
        .pb-safe { padding-bottom: env(safe-area-inset-bottom, 20px); }
      `}} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}