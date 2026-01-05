
import React, { useState, useEffect } from 'react';
import { MapPin, Calculator, Users, ArrowRightLeft, Tag, Navigation, Send, IndianRupee, Map as MapIcon, ChevronRight, Sparkles, CheckCircle2, Ticket, Share2, Zap, UserPlus, Repeat } from 'lucide-react';
import { PRICING, DRIVER_INFO } from '../constants';
import { estimateDistance } from '../services/gemini';
import { BookingDetails } from '../types';

interface BookingFormProps {
  initialDestination?: string;
}

const BookingForm: React.FC<BookingFormProps> = ({ initialDestination }) => {
  const [loading, setLoading] = useState(false);
  const [details, setDetails] = useState<Partial<BookingDetails>>({
    pickup: 'Neemuch',
    destination: initialDestination || '',
    tripType: 'one-way',
    passengers: 4,
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    distance: 0,
    totalFare: 0,
    tollEstimate: 0
  });

  useEffect(() => {
    if (initialDestination) {
      calculateFare();
    }
  }, [initialDestination]);

  const calculateFare = async () => {
    if (!details.pickup || !details.destination) return;
    setLoading(true);
    
    const result = await estimateDistance(details.pickup, details.destination);
    
    // Pricing Logic: 
    // One Way = Distance * Rate + One-way Tolls
    // Round Trip = (Distance * 2) * Rate + (One-way Tolls * 2)
    const multiplier = details.tripType === 'round-trip' ? 2 : 1;
    const totalKm = result.distance * multiplier;
    const kmCost = totalKm * PRICING.perKm;
    const totalTolls = result.tolls * multiplier;
    const finalFare = kmCost + totalTolls;

    setDetails(prev => ({
      ...prev,
      distance: result.distance,
      tollEstimate: totalTolls,
      totalFare: Math.round(finalFare)
    }));
    setLoading(false);
  };

  const handleBook = () => {
    if (!details.destination || !details.distance) {
      alert('Please reveal the trip cost first!');
      return;
    }
    const message = `*DEEPAK EECO NEW BOOKING*%0A%0A` +
      `👤 *Guest:* ${details.customerName || 'Premium User'}%0A` +
      `👥 *Passengers:* ${details.passengers}%0A` +
      `📍 *Route:* ${details.pickup} ➔ ${details.destination}%0A` +
      `🔄 *Type:* ${details.tripType === 'round-trip' ? 'Round Trip (Return)' : 'One Way'}%0A` +
      `📅 *Schedule:* ${details.date} at ${details.time}%0A` +
      `📏 *Distance:* ${details.distance} KM (One Way)%0A` +
      `💰 *Total Est:* ₹${details.totalFare}%0A%0A` +
      `_Looking for confirmed booking._`;
    
    window.open(`https://wa.me/${DRIVER_INFO.whatsapp}?text=${message}`, '_blank');
  };

  const handleShare = () => {
    if (navigator.share && details.distance) {
      navigator.share({
        title: 'Deepak Eeco Trip Quote',
        text: `Booking for ${details.destination} (${details.tripType}). Total: ₹${details.totalFare}.`,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="space-y-8 pb-32 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Travel Planner Form */}
      <div className="bg-white rounded-[2.5rem] p-7 shadow-sm border border-slate-100 relative overflow-hidden mx-1">
        <div className="absolute top-0 right-0 p-12 -mr-16 -mt-16 opacity-[0.03] pointer-events-none rotate-45 scale-[2]">
          <Navigation size={200} />
        </div>
        
        <div className="flex items-center gap-4 mb-8 relative z-10 px-1">
           <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-700 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/30 shrink-0">
             <Calculator size={26} strokeWidth={2.5} />
           </div>
           <div>
             <h3 className="text-xl font-[900] text-slate-800 tracking-tighter leading-none mb-1 uppercase">Trip Booking</h3>
             <p className="text-[9px] font-black text-orange-500 uppercase tracking-[0.4em]">Advanced Pricing Engine</p>
           </div>
        </div>

        <div className="space-y-5 relative z-10">
          <div className="grid grid-cols-1 gap-4">
            <div className="group">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-3 mb-1.5 block">Passenger Name</label>
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-slate-50 border-2 border-transparent rounded-[1.25rem] py-4 px-12 font-[800] outline-none focus:bg-white focus:border-orange-500 transition-all text-sm shadow-sm"
                  value={details.customerName || ''}
                  onChange={e => setDetails({...details, customerName: e.target.value})}
                />
                <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="group">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-3 mb-1.5 block">Trip Type</label>
                <div className="relative">
                  <select 
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.25rem] py-4 px-10 font-[800] outline-none focus:bg-white focus:border-orange-500 appearance-none text-xs shadow-sm"
                    value={details.tripType}
                    onChange={e => setDetails({...details, tripType: e.target.value as any})}
                  >
                    <option value="one-way">One Way</option>
                    <option value="round-trip">Round Trip</option>
                  </select>
                  <Repeat className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" size={16} />
                </div>
              </div>
              <div className="group">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-3 mb-1.5 block">Passengers</label>
                <div className="relative">
                  <select 
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.25rem] py-4 px-10 font-[800] outline-none focus:bg-white focus:border-orange-500 appearance-none text-xs shadow-sm"
                    value={details.passengers}
                    onChange={e => setDetails({...details, passengers: parseInt(e.target.value)})}
                  >
                    {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>{n} Persons</option>)}
                  </select>
                  <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" size={16} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="group">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-3 mb-1.5 block">Pick-up</label>
                <div className="relative">
                  <input 
                    type="text"
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.25rem] py-4 px-11 font-[800] outline-none focus:bg-white focus:border-orange-500 transition-all text-sm shadow-sm"
                    value={details.pickup}
                    onChange={e => setDetails({...details, pickup: e.target.value})}
                  />
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" size={18} />
                </div>
              </div>
              <div className="group">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-3 mb-1.5 block">Destination</label>
                <div className="relative">
                  <input 
                    type="text"
                    placeholder="Where to?"
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.25rem] py-4 px-11 font-[800] outline-none focus:bg-white focus:border-orange-500 transition-all text-sm shadow-sm"
                    value={details.destination || ''}
                    onChange={e => setDetails({...details, destination: e.target.value})}
                  />
                  <ArrowRightLeft className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" size={18} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
               <div className="group">
                 <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-3 mb-1.5 block">Date</label>
                 <input 
                    type="date"
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.25rem] py-4 px-4 font-black outline-none focus:bg-white focus:border-orange-500 transition-all text-[10px] shadow-sm uppercase"
                    value={details.date}
                    onChange={e => setDetails({...details, date: e.target.value})}
                  />
               </div>
               <div className="group">
                 <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-3 mb-1.5 block">Time</label>
                 <input 
                    type="time"
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.25rem] py-4 px-4 font-black outline-none focus:bg-white focus:border-orange-500 transition-all text-[10px] shadow-sm uppercase"
                    value={details.time}
                    onChange={e => setDetails({...details, time: e.target.value})}
                  />
               </div>
            </div>
          </div>
          
          <div className="pt-2">
             <button 
              onClick={calculateFare}
              disabled={loading}
              className={`w-full relative overflow-hidden group/btn flex items-center justify-center gap-3 py-5 rounded-[1.5rem] font-[900] text-[11px] uppercase tracking-[0.25em] transition-all duration-500 active:scale-[0.96] shadow-2xl shadow-orange-500/30 ${
                loading 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white'
              }`}
             >
                {!loading && <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity animate-pulse"></div>}
                
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin"></div>
                    <span>LOCATING ROUTE...</span>
                  </>
                ) : (
                  <>
                    <Zap size={16} fill="currentColor" className="animate-bounce" />
                    <span>REVEAL TRIP COST</span>
                    <Sparkles size={16} className="group-hover/btn:rotate-12 transition-transform" />
                  </>
                )}
             </button>
          </div>
        </div>
      </div>

      {/* Improved Results Card - Premium Fare Pass */}
      {details.distance ? (
        <div className="bg-[#0F172A] rounded-[3rem] text-white shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-500 border border-slate-800/50 mx-1">
          <div className="absolute top-0 right-0 p-8 opacity-5 rotate-12 pointer-events-none">
            <Ticket size={140} />
          </div>
          
          <div className="p-8 pb-6">
             <div className="flex justify-between items-start mb-10">
               <div>
                 <div className="flex items-center gap-2 mb-2">
                   <Sparkles size={14} className="text-orange-500" />
                   <p className="text-[9px] font-black text-orange-500 uppercase tracking-[0.5em]">Booking Pass</p>
                 </div>
                 <h4 className="text-2xl font-[900] tracking-tighter uppercase leading-none">Trip Summary</h4>
               </div>
               <div className="flex gap-2">
                 <button 
                  onClick={handleShare}
                  className="bg-white/10 p-2 rounded-xl border border-white/10 text-white hover:bg-white/20 active:scale-90 transition-all"
                 >
                   <Share2 size={16} />
                 </button>
                 <div className="bg-orange-500 text-white px-3 py-1.5 rounded-xl text-[9px] font-[900] uppercase tracking-widest shadow-lg">ELITE</div>
               </div>
             </div>

             <div className="grid grid-cols-2 gap-4 mb-8 pb-6 border-b border-slate-800/50">
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Route Dist.</p>
                  <p className="text-2xl font-[900] text-white tracking-tight">{details.distance} KM <span className="text-[10px] text-slate-500 font-bold">(1-way)</span></p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Trip Type</p>
                  <p className="text-xl font-[900] text-white tracking-tight uppercase">{details.tripType === 'round-trip' ? 'Round Trip' : 'One Way'}</p>
                </div>
             </div>

             <div className="space-y-3">
                <div className="flex justify-between items-center">
                   <span className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">Total Tolls ({details.tripType === 'round-trip' ? 'Both Ways' : '1-Way'})</span>
                   <span className="font-[900] text-lg text-green-400">₹{details.tollEstimate}</span>
                </div>
                <div className="flex justify-between items-center">
                   <span className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">Base Rate</span>
                   <span className="font-[900] text-lg text-white">₹{PRICING.perKm}/KM</span>
                </div>
                <div className="flex justify-between items-center">
                   <span className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">Eeco Premium Cab</span>
                   <span className="font-[900] text-[9px] text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">7 Seater Dual AC</span>
                </div>
             </div>
          </div>

          <div className="relative flex items-center gap-2 px-8">
             <div className="w-6 h-10 rounded-r-full bg-[#F8FAFC] -ml-11"></div>
             <div className="flex-1 border-t-2 border-dotted border-slate-700/30"></div>
             <div className="w-6 h-10 rounded-l-full bg-[#F8FAFC] -mr-11"></div>
          </div>

          <div className="p-8 pt-6 text-center relative">
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em] mb-2 block">Total Estimated Fare</span>
              <div className="flex items-center justify-center gap-2 mb-8">
                <IndianRupee size={32} strokeWidth={3.5} className="text-orange-500" />
                <p className="text-6xl font-[900] text-orange-500 leading-none tracking-tighter">{details.totalFare}</p>
              </div>

              <button 
                onClick={handleBook}
                className="w-full bg-gradient-to-br from-orange-500 to-orange-700 text-white font-[900] py-5 rounded-[1.5rem] shadow-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] text-lg uppercase tracking-widest group"
              >
                <Send size={20} strokeWidth={3} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> CONFIRM ON WHATSAPP
              </button>
              
              <p className="text-[8px] text-slate-500 font-bold mt-6 uppercase tracking-widest">* Fare includes Fuel, Driver & Tolls. Parking extra if applicable.</p>
          </div>
        </div>
      ) : loading && (
        <div className="bg-white rounded-[2.5rem] p-12 shadow-2xl flex flex-col items-center justify-center gap-6 border-4 border-dashed border-orange-50 mx-1">
          <div className="relative">
            <div className="w-20 h-20 border-[6px] border-orange-50 border-t-orange-500 rounded-full animate-spin"></div>
            <MapIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-orange-500" size={24} />
          </div>
          <div className="text-center">
             <h4 className="font-[900] text-slate-800 text-lg tracking-tight">AI Estimator</h4>
             <p className="text-[9px] font-black text-orange-400 mt-1 uppercase tracking-[0.3em] animate-pulse">Scanning Real-time Tolls...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
