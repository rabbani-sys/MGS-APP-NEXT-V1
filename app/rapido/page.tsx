"use client";
import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Briefcase, 
  Radio, 
  ClipboardList, 
  User, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Video, 
  Users, 
  Navigation,
  ChevronRight,
  Power,
  Search,
  Bell,
  Plane,
  FileText,
  Map as MapIcon,
  Activity
} from 'lucide-react';

const MOCK_LIVE_JOBS = [
  { id: 1, title: 'Waiter — Dubai', company: 'ABC Hospitality', location: 'Dubai, UAE', salary: 'AED 2,500', openings: 25, available: 18, type: 'Walk-in / Video' },
  { id: 2, title: 'Electrician — Qatar', company: 'Gulf Tech Corp', location: 'Doha, Qatar', salary: 'QAR 3,000', openings: 15, available: 42, type: 'Video Interview' },
];

const MOCK_INTERVIEW_QUEUE = [
  { id: '001', name: 'Rajesh Kumar', time: '10:00 AM', status: 'ready', role: 'Waiter' },
  { id: '002', name: 'Amit Singh', time: '10:15 AM', status: 'ready', role: 'Waiter' },
  { id: '003', name: 'Mohammed Ali', time: '10:30 AM', status: 'waiting', role: 'Waiter' },
];

const TRACKING_STAGES = [
  { id: 'docs', label: 'Documents Verified', status: 'completed', date: 'Oct 12' },
  { id: 'visa', label: 'Visa Approved', status: 'completed', date: 'Oct 15' },
  { id: 'flight', label: 'Flight Booked', status: 'current', date: 'Today' },
  { id: 'transit', label: 'In Transit', status: 'upcoming', date: 'Tomorrow' },
  { id: 'arrive', label: 'Arrived in UAE', status: 'upcoming', date: 'Pending' },
  { id: 'joined', label: 'Joined Employer', status: 'upcoming', date: 'Pending' },
];

const CandidateDashboard = ({ isLive, setIsLive, navigateTo }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20 overflow-y-auto">
      {/* Header */}
      <div className="bg-white p-5 pt-8 rounded-b-3xl shadow-sm sticky top-0 z-10 flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm font-medium">GL-MOS LIVEHIRE</p>
          <h1 className="text-2xl font-bold text-gray-900">Good Morning 👋</h1>
        </div>
        <div className="flex space-x-3">
          <button className="p-2 bg-gray-100 rounded-full relative">
            <Bell size={20} className="text-gray-700" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border-2 border-indigo-200">
            C
          </div>
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Go Live Toggle Card */}
        <div className={`p-6 rounded-3xl text-center shadow-lg transition-all duration-300 ${isLive ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white' : 'bg-white border-2 border-gray-100'}`}>
          <div className="flex justify-center mb-4">
            <button 
              onClick={() => setIsLive(!isLive)}
              className={`w-20 h-20 rounded-full flex items-center justify-center shadow-inner transition-transform active:scale-95 ${isLive ? 'bg-green-400 border-4 border-green-300' : 'bg-gray-100 border-4 border-gray-200 text-gray-400'}`}
            >
              <Power size={36} className={isLive ? 'text-white' : 'text-gray-400'} />
            </button>
          </div>
          <h2 className="text-xl font-bold mb-1">{isLive ? 'YOU ARE LIVE' : 'GO AVAILABLE'}</h2>
          <p className={`text-sm ${isLive ? 'text-green-100' : 'text-gray-500'}`}>
            {isLive ? 'Matching with live employers...' : 'Turn on to receive instant job matches'}
          </p>
        </div>

        {/* Live Jobs Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 flex items-center">
              <span className="w-2 h-2 rounded-full bg-red-500 mr-2 animate-pulse"></span>
              LIVE JOBS NEAR YOU
            </h3>
            <button className="text-indigo-600 text-sm font-medium">View All</button>
          </div>

          <div className="space-y-4">
            {MOCK_LIVE_JOBS.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg flex items-center">
                  <span className="w-1.5 h-1.5 bg-white rounded-full mr-1 animate-ping"></span>
                  HIRING NOW
                </div>
                <h4 className="font-bold text-lg text-gray-900 pr-20">{job.title}</h4>
                <div className="flex items-center text-sm text-gray-500 mt-1 mb-3">
                  <MapPin size={14} className="mr-1" /> {job.location} • {job.company}
                </div>
                
                <div className="flex justify-between items-center mb-4 bg-gray-50 p-3 rounded-xl">
                  <div>
                    <p className="text-xs text-gray-500">Salary</p>
                    <p className="font-bold text-gray-900">{job.salary}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Interview</p>
                    <p className="font-semibold text-indigo-600 flex items-center justify-end">
                      <Video size={14} className="mr-1" /> TODAY
                    </p>
                  </div>
                </div>

                <button className="w-full bg-gray-900 text-white font-medium py-3 rounded-xl hover:bg-gray-800 transition-colors">
                  Apply & Join Interview
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* My Applications Progress */}
        <div>
          <h3 className="font-bold text-gray-900 mb-4">MY APPLICATIONS</h3>
          <div 
            onClick={() => navigateTo('tracking')}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:scale-95 transition-transform"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                <Plane size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Driver — Germany</h4>
                <p className="text-sm text-gray-500">Visa Processing</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-blue-600">65%</span>
              <ChevronRight size={20} className="text-gray-400 mt-1 inline" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const EmployerDashboard = ({ navigateTo }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20 overflow-y-auto">
      {/* Header */}
      <div className="bg-indigo-900 text-white p-5 pt-8 rounded-b-3xl shadow-md sticky top-0 z-10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-indigo-200 text-sm font-medium">LIVEHIRE BUSINESS</p>
            <h1 className="text-2xl font-bold">ABC Hospitality</h1>
          </div>
          <div className="w-10 h-10 bg-indigo-800 rounded-full flex items-center justify-center font-bold border border-indigo-700">
            AH
          </div>
        </div>
        
        <button 
          onClick={() => navigateTo('live-map')}
          className="w-full bg-red-500 text-white font-bold py-3.5 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30 active:scale-95 transition-all"
        >
          <Radio size={20} className="mr-2 animate-pulse" />
          + CREATE LIVE HIRING
        </button>
      </div>

      <div className="p-5 space-y-6 mt-2">
        {/* Active Requirements Progress */}
        <div>
          <h3 className="font-bold text-gray-900 mb-4 flex justify-between items-center">
            LIVE REQUIREMENTS
            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-bold">2 ACTIVE</span>
          </h3>
          
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Waiters — Dubai</h4>
                  <p className="text-sm text-gray-500 mt-1">25 / 50 filled</p>
                </div>
                <span className="text-sm font-bold text-green-500">50%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 mt-2">
                <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '50%' }}></div>
              </div>
              <div className="mt-4 flex justify-between gap-2">
                <button className="flex-1 bg-indigo-50 text-indigo-700 py-2 rounded-lg text-sm font-semibold">View Matches</button>
                <button className="flex-1 bg-gray-50 text-gray-700 py-2 rounded-lg text-sm font-semibold">Edit</button>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Cleaners — Dubai</h4>
                  <p className="text-sm text-gray-500 mt-1">12 / 20 filled</p>
                </div>
                <span className="text-sm font-bold text-orange-500">60%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 mt-2">
                <div className="bg-orange-400 h-2.5 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Interview Queue */}
        <div>
          <h3 className="font-bold text-gray-900 mb-4 flex items-center">
            <Video size={18} className="mr-2 text-indigo-600" />
            TODAY'S INTERVIEW QUEUE
          </h3>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {MOCK_INTERVIEW_QUEUE.map((candidate, idx) => (
              <div key={candidate.id} className={`p-4 flex items-center justify-between ${idx !== MOCK_INTERVIEW_QUEUE.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="flex items-center">
                  <div className="w-12 text-center mr-3">
                    <p className="text-xs font-bold text-gray-900">{candidate.time}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{candidate.name}</h4>
                    <p className="text-xs text-gray-500">#{candidate.id} • {candidate.role}</p>
                  </div>
                </div>
                <div>
                  {candidate.status === 'ready' ? (
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span> Ready
                    </span>
                  ) : (
                    <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center">
                      <Clock size={10} className="mr-1" /> Waiting
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div className="p-3 bg-gray-50 text-center border-t border-gray-100">
              <button className="text-indigo-600 text-sm font-bold w-full">Open Live Room</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LiveTracking = ({ navigateTo }) => {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="bg-white p-5 border-b border-gray-100 sticky top-0 z-10 flex items-center">
        <button onClick={() => navigateTo('home')} className="mr-3 p-2 hover:bg-gray-100 rounded-full">
          <ChevronRight size={24} className="rotate-180 text-gray-700" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Deployment Tracker</h1>
          <p className="text-xs text-gray-500">Candidate: Rajesh Kumar (#001)</p>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto pb-24">
        <div className="bg-blue-50 p-4 rounded-2xl mb-8 flex items-center justify-between">
          <div className="flex items-center">
            <Plane size={24} className="text-blue-600 mr-3" />
            <div>
              <p className="text-sm font-bold text-blue-900">ETA: 2 Days</p>
              <p className="text-xs text-blue-700">Flight EK501 to DXB</p>
            </div>
          </div>
          <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">In Progress</span>
        </div>

        <div className="relative pl-6 space-y-8">
          {/* Vertical Line */}
          <div className="absolute left-8 top-2 bottom-4 w-0.5 bg-gray-200"></div>

          {TRACKING_STAGES.map((stage, idx) => {
            const isCompleted = stage.status === 'completed';
            const isCurrent = stage.status === 'current';
            
            return (
              <div key={stage.id} className="relative flex items-start">
                <div className={`absolute -left-[1.35rem] w-6 h-6 rounded-full flex items-center justify-center border-2 ${isCompleted ? 'bg-green-500 border-green-500' : isCurrent ? 'bg-white border-blue-500' : 'bg-white border-gray-300'}`}>
                  {isCompleted && <CheckCircle2 size={14} className="text-white" />}
                  {isCurrent && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse"></div>}
                </div>
                
                <div className={`ml-4 ${isCompleted ? 'opacity-70' : isCurrent ? 'opacity-100' : 'opacity-40'}`}>
                  <h4 className={`font-bold ${isCurrent ? 'text-blue-700 text-lg' : 'text-gray-900'}`}>{stage.label}</h4>
                  <p className="text-sm text-gray-500">{stage.date}</p>
                  
                  {isCurrent && (
                    <div className="mt-3 bg-white p-3 rounded-xl border border-blue-100 shadow-sm">
                      <p className="text-xs text-gray-600 mb-2">Upload e-ticket and final boarding pass.</p>
                      <button className="text-xs bg-blue-50 text-blue-700 font-semibold py-1.5 px-3 rounded-lg border border-blue-200">
                        View Documents
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const LiveMap = ({ navigateTo }) => {
  return (
    <div className="flex flex-col h-full bg-gray-900 relative">
      <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between">
        <button onClick={() => navigateTo('home')} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
          <ChevronRight size={20} className="rotate-180 text-white" />
        </button>
        <div className="bg-red-500 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center shadow-lg shadow-red-500/50">
          <span className="w-2 h-2 bg-white rounded-full mr-2 animate-ping"></span>
          LIVE HIRING ACTIVE
        </div>
      </div>

      {/* Simulated Radar/Map Background */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
        {/* Radar Rings */}
        <div className="absolute w-[800px] h-[800px] border border-white/5 rounded-full"></div>
        <div className="absolute w-[600px] h-[600px] border border-white/10 rounded-full"></div>
        <div className="absolute w-[400px] h-[400px] border border-white/10 rounded-full"></div>
        <div className="absolute w-[200px] h-[200px] border border-white/20 rounded-full"></div>
        
        {/* Center Pin (Job Site) */}
        <div className="absolute z-20 flex flex-col items-center">
          <div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,1)] z-10"></div>
          <div className="w-1 h-8 bg-gradient-to-b from-red-500 to-transparent"></div>
          <div className="bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded border border-white/10 mt-1">
            JOB SITE
          </div>
        </div>

        {/* Simulated Candidates on Map */}
        <div className="absolute top-1/4 left-1/4 flex flex-col items-center animate-bounce delay-100">
          <div className="w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
          <span className="text-white/70 text-[9px] mt-1">96% Match</span>
        </div>
        <div className="absolute bottom-1/3 right-1/4 flex flex-col items-center animate-bounce delay-300">
          <div className="w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
          <span className="text-white/70 text-[9px] mt-1">88% Match</span>
        </div>
        <div className="absolute top-1/2 left-1/5 flex flex-col items-center animate-bounce delay-200">
          <div className="w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
          <span className="text-white/70 text-[9px] mt-1">91% Match</span>
        </div>
        <div className="absolute bottom-1/4 left-1/3 flex flex-col items-center">
          <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
        </div>
        
        {/* Sweeping Radar Effect */}
        <div className="absolute w-[400px] h-[400px] bg-gradient-to-tr from-transparent via-green-500/10 to-green-500/30 rounded-full origin-bottom-left animate-[spin_4s_linear_infinite] top-1/2 left-1/2 -ml-[400px] -mt-[400px]" style={{ clipPath: 'polygon(100% 100%, 100% 0, 50% 0)' }}></div>
      </div>

      {/* Bottom Panel */}
      <div className="bg-white rounded-t-3xl p-6 shadow-[0_-10px_25px_rgba(0,0,0,0.1)] absolute bottom-0 w-full z-20">
        <h3 className="text-xl font-bold text-gray-900 mb-1">Scanning Candidates...</h3>
        <p className="text-sm text-gray-500 mb-4">Finding available Waiters in 20km radius</p>
        
        <div className="flex space-x-4 mb-6">
          <div className="flex-1 bg-gray-50 p-3 rounded-xl border border-gray-100 text-center">
            <p className="text-2xl font-bold text-green-600">42</p>
            <p className="text-xs text-gray-500">Live</p>
          </div>
          <div className="flex-1 bg-gray-50 p-3 rounded-xl border border-gray-100 text-center">
            <p className="text-2xl font-bold text-indigo-600">18</p>
            <p className="text-xs text-gray-500">Matched</p>
          </div>
        </div>

        <button className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl flex items-center justify-center">
          Invite Matched Candidates
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useState(null); // 'candidate' | 'employer' | null
  const [activeTab, setActiveTab] = useState('home');
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'tracking' | 'live-map'
  const [isCandidateLive, setIsCandidateLive] = useState(false);

  // App Navigation Handler
  const navigateTo = (view) => {
    setCurrentView(view);
  };

  // Role Selection Screen
  if (!role) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-center items-center p-6 mx-auto max-w-md shadow-2xl relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-50 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
        
        <div className="text-center mb-12 z-10">
          <div className="w-20 h-20 bg-gray-900 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl rotate-3">
            <Radio size={40} className="text-red-400" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">GL-MOS <span className="text-red-500">LiveHire</span></h1>
          <p className="text-gray-500 mt-2 font-medium">Live Jobs. Live Hiring. Global Workforce.</p>
        </div>

        <div className="w-full space-y-4 z-10">
          <p className="text-center text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Select Your Role</p>
          
          <button 
            onClick={() => { setRole('candidate'); setCurrentView('home'); }}
            className="w-full bg-white border-2 border-gray-100 hover:border-indigo-500 hover:shadow-md p-5 rounded-2xl flex items-center transition-all group"
          >
            <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mr-4 group-hover:scale-110 transition-transform">
              <User size={24} />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-gray-900 text-lg">Candidate</h3>
              <p className="text-sm text-gray-500">Find instant jobs & go live</p>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
          </button>

          <button 
            onClick={() => { setRole('employer'); setCurrentView('home'); }}
            className="w-full bg-white border-2 border-gray-100 hover:border-red-500 hover:shadow-md p-5 rounded-2xl flex items-center transition-all group"
          >
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 mr-4 group-hover:scale-110 transition-transform">
              <Briefcase size={24} />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-gray-900 text-lg">Employer</h3>
              <p className="text-sm text-gray-500">Hire workers instantly</p>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-red-500 transition-colors" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[100dvh] w-full max-w-md mx-auto bg-gray-50 flex flex-col shadow-2xl relative sm:border sm:border-gray-200 overflow-hidden font-sans">
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {currentView === 'home' && role === 'candidate' && (
          <CandidateDashboard isLive={isCandidateLive} setIsLive={setIsCandidateLive} navigateTo={navigateTo} />
        )}
        
        {currentView === 'home' && role === 'employer' && (
          <EmployerDashboard navigateTo={navigateTo} />
        )}

        {currentView === 'tracking' && (
          <LiveTracking navigateTo={navigateTo} />
        )}

        {currentView === 'live-map' && (
          <LiveMap navigateTo={navigateTo} />
        )}
      </div>

      {/* Bottom Navigation (Only show on home view for purity) */}
      {currentView === 'home' && (
        <div className="bg-white border-t border-gray-100 p-2 pb-safe absolute bottom-0 w-full flex justify-around items-center z-50">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center p-2 min-w-[64px] ${activeTab === 'home' ? 'text-indigo-600' : 'text-gray-400'}`}>
            <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} className="mb-1" />
            <span className="text-[10px] font-medium">Home</span>
          </button>
          
          <button onClick={() => setActiveTab('jobs')} className={`flex flex-col items-center p-2 min-w-[64px] ${activeTab === 'jobs' ? 'text-indigo-600' : 'text-gray-400'}`}>
            <Search size={24} strokeWidth={activeTab === 'jobs' ? 2.5 : 2} className="mb-1" />
            <span className="text-[10px] font-medium">{role === 'candidate' ? 'Jobs' : 'Talent'}</span>
          </button>
          
          <button onClick={() => {
            if(role === 'employer') {
              navigateTo('live-map');
            } else {
              setActiveTab('live');
            }
          }} className="flex flex-col items-center -mt-6 relative group">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-white ${role === 'employer' ? 'bg-red-500' : (isCandidateLive ? 'bg-green-500' : 'bg-gray-900')}`}>
              <Radio size={24} className="text-white" />
            </div>
            <span className="text-[10px] font-bold mt-1 text-gray-900">LIVE</span>
          </button>
          
          <button onClick={() => { setActiveTab('hiring'); if(role === 'candidate') navigateTo('tracking'); }} className={`flex flex-col items-center p-2 min-w-[64px] ${activeTab === 'hiring' ? 'text-indigo-600' : 'text-gray-400'}`}>
            <Activity size={24} strokeWidth={activeTab === 'hiring' ? 2.5 : 2} className="mb-1" />
            <span className="text-[10px] font-medium">{role === 'candidate' ? 'Status' : 'Hiring'}</span>
          </button>
          
          <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center p-2 min-w-[64px] ${activeTab === 'profile' ? 'text-indigo-600' : 'text-gray-400'}`}>
            <User size={24} strokeWidth={activeTab === 'profile' ? 2.5 : 2} className="mb-1" />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      )}
    </div>
  );
}