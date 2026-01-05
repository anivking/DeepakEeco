
import React from 'react';
import { Phone, MessageCircle, CheckCircle2, Star, Clock, ExternalLink, ShieldCheck, Award, MessageSquare, Share2 } from 'lucide-react';
import { DRIVER_INFO } from '../constants';

interface DriverProfileProps {
  compact?: boolean;
}

const DriverProfile: React.FC<DriverProfileProps> = ({ compact = false }) => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Deepak Gehlot - Elite Eeco Pilot`,
        text: `Need a 7-seater Eeco in Neemuch? Book Deepak bhai for a safe and comfortable trip!`,
        url: window.location.href,
      });
    }
  };

  if (compact) {
    return (
      <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100 mb-8 relative overflow-hidden group mx-1 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="absolute -top-6 -right-6 p-4 opacity-[0.03] pointer-events-none rotate-12">
          <Award size={160} />
        </div>
        <div className="flex items-center gap-6 relative z-10">
          <div className="relative shrink-0">
            <div className="w-28 h-28 rounded-[2rem] border-4 border-orange-500 overflow-hidden p-1 bg-white shadow-2xl">
              <img 
                src={DRIVER_INFO.photo} 
                className="w-full h-full object-cover rounded-[1.6rem]" 
                alt={DRIVER_INFO.name} 
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white p-1.5 rounded-full border-4 border-white shadow-xl">
              <CheckCircle2 size={16} strokeWidth={3} />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-[900] text-slate-800 tracking-tighter leading-none mb-1.5">{DRIVER_INFO.name}</h2>
            <p className="text-[9px] font-black text-orange-600 uppercase tracking-[0.3em] mb-3">Elite Pilot • Neemuch</p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-100">
                <Star size={12} className="fill-amber-400 text-amber-400" /> 4.9
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-100">
                <Clock size={12} className="text-blue-500" /> {DRIVER_INFO.experience}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3 relative z-10">
          <a href={`tel:${DRIVER_INFO.phone}`} className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white font-[900] py-4 rounded-2xl shadow-xl shadow-orange-500/20 active:scale-95 transition-all text-[10px] uppercase tracking-widest">
            <Phone size={14} strokeWidth={3} /> CALL NOW
          </a>
          <a href={`https://wa.me/${DRIVER_INFO.whatsapp}`} className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-[900] py-4 rounded-2xl shadow-xl shadow-green-500/20 active:scale-95 transition-all text-[10px] uppercase tracking-widest">
            <MessageCircle size={14} strokeWidth={3} /> WHATSAPP
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12 mx-1">
      <div className="bg-[#0F172A] rounded-[3.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <ShieldCheck size={280} />
        </div>
        
        <div className="flex flex-col items-center text-center relative z-10">
          <div className="relative mb-8">
            <div className="w-40 h-40 rounded-[3rem] border-4 border-orange-500 overflow-hidden bg-white p-2 shadow-2xl">
              <img src={DRIVER_INFO.photo} className="w-full h-full object-cover rounded-[2.4rem]" alt={DRIVER_INFO.name} />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-green-500 p-3 rounded-full border-[6px] border-[#0F172A] shadow-2xl">
              <CheckCircle2 size={24} strokeWidth={4} />
            </div>
          </div>

          <h2 className="text-4xl font-[900] mb-2 tracking-tighter leading-none">{DRIVER_INFO.name}</h2>
          <p className="text-orange-500 font-black uppercase tracking-[0.5em] text-[10px] mb-8 opacity-80">VIP Verified Pilot</p>
          
          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="bg-white/5 p-6 rounded-[2.5rem] border border-white/5 backdrop-blur-md">
              <Award size={24} className="text-orange-400 mx-auto mb-3" />
              <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">Trips Done</p>
              <p className="text-lg font-[900] text-white">{DRIVER_INFO.trips}</p>
            </div>
            <div className="bg-white/5 p-6 rounded-[2.5rem] border border-white/5 backdrop-blur-md">
              <Star size={24} className="text-amber-400 mx-auto mb-3 fill-amber-400" />
              <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">Rating</p>
              <p className="text-lg font-[900] text-white">4.9/5.0</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-orange-500 to-orange-600"></div>
        
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-50 text-orange-600 rounded-xl">
              <MessageSquare size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-[900] text-slate-800 tracking-tight">Direct Contact</h3>
          </div>
          <button 
            onClick={handleShare}
            className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-orange-500 hover:bg-orange-50 transition-all active:scale-90"
          >
            <Share2 size={20} strokeWidth={2.5} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          <a href={`tel:${DRIVER_INFO.phone}`} className="flex items-center justify-between p-5 bg-slate-50 rounded-[2rem] group active:scale-[0.98] transition-all border border-transparent hover:border-orange-100 hover:bg-white shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:rotate-6 transition-transform">
                <Phone size={24} strokeWidth={3} />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Voice Call</p>
                <p className="text-xl font-[900] text-slate-800 tracking-tight leading-none">{DRIVER_INFO.phone}</p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-300 group-hover:text-orange-500 group-hover:scale-110 shadow-sm transition-all border border-slate-100">
              <ExternalLink size={18} />
            </div>
          </a>

          <a href={`https://wa.me/${DRIVER_INFO.whatsapp}`} className="flex items-center justify-between p-5 bg-slate-50 rounded-[2rem] group active:scale-[0.98] transition-all border border-transparent hover:border-green-100 hover:bg-white shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:rotate-6 transition-transform">
                <MessageCircle size={24} strokeWidth={3} />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">WhatsApp</p>
                <p className="text-xl font-[900] text-slate-800 tracking-tight leading-none">Chat Pilot</p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-300 group-hover:text-green-500 group-hover:scale-110 shadow-sm transition-all border border-slate-100">
              <ExternalLink size={18} />
            </div>
          </a>
        </div>

        <div className="mt-8 p-5 bg-slate-900 rounded-[2rem] text-white flex items-center justify-between group overflow-hidden relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-8 -mt-8"></div>
          <div className="relative z-10">
            <p className="text-[9px] font-black text-orange-400 uppercase tracking-[0.3em] mb-1">Operating Hub</p>
            <p className="text-sm font-black tracking-tight">Neemuch Bus Stand • 24/7</p>
          </div>
          <div className="bg-white/10 p-2.5 rounded-xl border border-white/10 relative z-10">
            <Clock size={20} className="text-orange-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverProfile;
