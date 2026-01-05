
import React, { useState } from 'react';
import { Menu, X, Tag, List, Image as ImageIcon, ChevronRight, Navigation, Sparkles, Phone, Compass, Info, User, Star, Clock, MapPin, Heart } from 'lucide-react';
import { ViewType } from './types';
import DriverProfile from './components/DriverProfile';
import BookingForm from './components/BookingForm';
import PlacesSection from './components/PlacesSection';
import VehicleSection from './components/VehicleSection';
import BottomNav from './components/BottomNav';
import { DRIVER_INFO, NOTIFICATIONS, RATE_LIST, GALLERY_IMAGES, TOURIST_PLACES } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [showMenu, setShowMenu] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<string>('');

  const handlePlaceBooking = (destination: string) => {
    setSelectedDestination(destination);
    setActiveView('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return (
          <div className="space-y-10 animate-in fade-in duration-700">
            <DriverProfile compact={true} />
            
            <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group mx-1">
              <Sparkles className="absolute -right-8 -top-8 w-40 h-40 text-white/5 rotate-12 group-hover:rotate-45 transition-transform duration-1000" />
              <div className="flex flex-col gap-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500 p-4 rounded-3xl shadow-xl shadow-orange-500/20">
                    <Tag size={32} strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-1 text-orange-400">Limited Deal</p>
                    <h3 className="text-2xl font-[900] tracking-tight leading-none">Family Trip Offer</h3>
                  </div>
                </div>
                <p className="text-slate-400 font-bold text-sm leading-relaxed">
                  Experience the Elite 7-Seater Eeco at <span className="text-white font-black">₹11/km</span>. Premium safety & AC comfort for your family.
                </p>
                <button 
                  onClick={() => setActiveView('book')}
                  className="w-full bg-white text-slate-900 font-[900] py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-orange-500 hover:text-white transition-all text-xs uppercase tracking-widest shadow-lg"
                >
                  START BOOKING <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <VehicleSection />
            <div className="px-1">
              <PlacesSection onBookTrip={handlePlaceBooking} />
            </div>
          </div>
        );
      case 'book':
        return <BookingForm initialDestination={selectedDestination} />;
      case 'places':
        return <div className="px-1"><PlacesSection onBookTrip={handlePlaceBooking} fullView={true} /></div>;
      case 'driver':
        return <div className="px-1"><DriverProfile /></div>;
      case 'ratelist':
        return (
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 animate-in slide-in-from-bottom-6 mx-1">
             <div className="flex items-center gap-4 mb-10">
               <div className="p-4 bg-orange-50 text-orange-600 rounded-[1.5rem] shadow-sm">
                 <List size={28} strokeWidth={3} />
               </div>
               <h2 className="text-3xl font-[900] text-slate-800 tracking-tight">Rate Card</h2>
             </div>
             <div className="space-y-4">
                {RATE_LIST.map((rate, i) => (
                  <div key={i} className="flex justify-between items-center p-7 bg-[#F8FAFC] rounded-[2rem] border border-slate-50 hover:border-orange-200 transition-colors shadow-sm">
                    <div>
                      <p className="font-[900] text-slate-800 text-base tracking-tight mb-1">{rate.route}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{rate.estKm} KM</span>
                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                        <span className="text-[10px] text-orange-500 font-black uppercase tracking-widest">Deepak Special</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-[900] text-orange-600 leading-none mb-1">{rate.price}</p>
                      <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Estimates</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        );
      case 'gallery':
        return (
          <div className="space-y-8 px-1 pb-20">
             <div className="flex items-center gap-4 mb-4">
               <div className="p-4 bg-orange-50 text-orange-600 rounded-[1.5rem]">
                 <ImageIcon size={28} />
               </div>
               <h2 className="text-3xl font-[900] text-slate-800 tracking-tight">Photo Gallery</h2>
             </div>
             <div className="grid grid-cols-1 gap-8">
                {GALLERY_IMAGES.map((img, i) => (
                  <div key={i} className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white aspect-[16/9] group bg-slate-100">
                    <img src={img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={`Eeco Image ${i+1}`} />
                  </div>
                ))}
             </div>
          </div>
        );
      case 'about':
        return (
          <div className="bg-white rounded-[3rem] p-12 shadow-sm border border-slate-100 text-center space-y-12 mb-20 animate-in zoom-in-95 mx-1">
             <div className="w-32 h-32 bg-orange-100 text-orange-600 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-inner animate-float transform rotate-6">
               <Heart size={60} fill="currentColor" />
             </div>
             <div className="space-y-3">
               <h2 className="text-4xl font-[900] text-slate-800 tracking-tighter">Pilot Deepak</h2>
               <p className="text-orange-500 font-black tracking-[0.4em] uppercase text-[11px]">Serving Neemuch Since 2018</p>
             </div>
             <p className="text-slate-600 font-bold leading-relaxed text-sm bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 italic">
               "My goal is simple: to provide the best, most comfortable Eeco travel service in Neemuch. Every passenger is family."
             </p>
          </div>
        );
      case 'offers':
        return (
          <div className="space-y-8 pb-20 px-1">
             <div className="flex items-center gap-4 mb-2">
               <div className="p-4 bg-orange-500 text-white rounded-[1.5rem] shadow-xl shadow-orange-500/20">
                 <Tag size={28} strokeWidth={3} />
               </div>
               <h2 className="text-3xl font-[900] text-slate-800 tracking-tight">Active Offers</h2>
             </div>
             {NOTIFICATIONS.filter(n => n.type === 'offer').map(n => (
               <div key={n.id} className="bg-[#0F172A] p-12 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                  <h3 className="text-3xl font-[900] mb-4 text-orange-400 tracking-tight">{n.title}</h3>
                  <p className="text-slate-400 font-bold mb-12 text-sm leading-relaxed">{n.text}</p>
                  <button 
                    onClick={() => setActiveView('book')}
                    className="w-full bg-white text-slate-900 px-10 py-5 rounded-2xl font-black shadow-lg active:scale-95 transition-all text-[11px] uppercase tracking-[0.3em]"
                  >
                    SELECT ROUTE
                  </button>
               </div>
             ))}
          </div>
        );
      default:
        return <BookingForm />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-[#F8FAFC] pb-28 relative selection:bg-orange-200 overflow-x-hidden">
      {/* Side Menu Drawer */}
      {showMenu && (
        <div className="fixed inset-0 z-[60] flex transition-all">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setShowMenu(false)}></div>
          <div className="relative w-4/5 h-full bg-white shadow-2xl p-10 flex flex-col animate-in slide-in-from-left duration-300">
            <button onClick={() => setShowMenu(false)} className="absolute top-10 right-10 p-3 bg-slate-100 rounded-2xl text-slate-500"><X size={24}/></button>
            <div className="mt-12 flex flex-col items-center mb-16 text-center">
              <div className="w-24 h-24 bg-orange-500 rounded-[2.5rem] flex items-center justify-center text-white mb-6 shadow-2xl">
                <Compass size={48} strokeWidth={3}/>
              </div>
              <h2 className="text-2xl font-[900] text-slate-800 tracking-tight uppercase leading-none">Pilot Deepak</h2>
              <p className="text-[10px] text-orange-500 font-black uppercase tracking-[0.4em] mt-3">Elite Booking</p>
            </div>
            <nav className="space-y-3 flex-1 overflow-y-auto no-scrollbar">
              {[
                { label: 'Standard Rate Card', icon: List, view: 'ratelist' },
                { label: 'Eeco Gallery', icon: ImageIcon, view: 'gallery' },
                { label: 'About Deepak', icon: Info, view: 'about' },
                { label: 'Offers', icon: Tag, view: 'offers' },
              ].map((item, i) => (
                <button key={i} className="w-full flex items-center gap-5 p-5 rounded-[1.5rem] hover:bg-slate-50 text-slate-700 font-bold" onClick={() => { setActiveView(item.view as ViewType); setShowMenu(false); }}>
                  <item.icon size={22} strokeWidth={2.5}/>
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Modern Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl px-4 py-6 flex items-center justify-between border-b border-slate-100 shadow-sm">
        <div className="flex items-center gap-4" onClick={() => setActiveView('home')}>
          <div className="bg-[#0F172A] p-3 rounded-[1.25rem] text-white">
            <Navigation size={24} strokeWidth={3}/>
          </div>
          <div>
            <h1 className="text-xl font-[900] tracking-tighter text-slate-800 leading-none uppercase">
              DEEPAK EECO <Sparkles size={16} className="text-orange-500 inline-block" />
            </h1>
            <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] mt-1.5 leading-none">Premium Pilot Neemuch</p>
          </div>
        </div>
        <button onClick={() => setShowMenu(true)} className="p-3.5 bg-white rounded-2xl text-slate-600 border border-slate-100 shadow-sm">
          <Menu size={22} strokeWidth={2.5} />
        </button>
      </header>

      {/* Main Content Area - Full Bleed Approach */}
      <main className="p-3 space-y-10 max-w-sm mx-auto overflow-visible">
        {renderContent()}
      </main>

      <BottomNav activeView={activeView} setActiveView={(v) => { setActiveView(v); setSelectedDestination(''); }} />
    </div>
  );
};

export default App;
