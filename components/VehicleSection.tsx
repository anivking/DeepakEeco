
import React from 'react';
import { Users, ShieldCheck, Sparkles, Snowflake, Luggage, Camera, Navigation2, Star } from 'lucide-react';
import { GALLERY_IMAGES, VEHICLE_INFO } from '../constants';

const VehicleSection: React.FC = () => {
  return (
    <div className="mb-12">
      {/* Cinematic Full-Bleed Section */}
      <div className="space-y-12">
        <div className="px-4">
          <div className="flex items-center gap-2 mb-3">
             <div className="w-1.5 h-6 bg-orange-500 rounded-full"></div>
             <span className="text-orange-600 text-[10px] font-black uppercase tracking-[0.3em]">Deepak Eeco Fleet</span>
          </div>
          <h3 className="text-3xl font-[900] text-slate-800 tracking-tighter leading-none mb-2">Premium 7-Seater</h3>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Fully Sanitized • Dual Air Conditioning</p>
        </div>

        <div className="space-y-16">
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className="group animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${i * 150}ms` }}>
              {/* Full Bleed Image Container */}
              <div className="-mx-4 md:mx-0 shadow-2xl relative overflow-hidden group-hover:shadow-orange-500/10 transition-all duration-700">
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img 
                    src={img} 
                    className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110" 
                    alt={`Fleet Snapshot ${i + 1}`}
                    loading="lazy"
                  />
                </div>
                {/* Visual Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="absolute bottom-4 left-6 flex items-center gap-2 text-white/90 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <div className="p-2 bg-orange-500 rounded-full shadow-lg">
                     <Star size={12} fill="white" />
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.2em]">Showroom Condition</span>
                </div>

                <div className="absolute top-4 right-6 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 text-white shadow-xl">
                  <Camera size={16} />
                </div>
              </div>
              
              {/* Labels BELOW the image */}
              <div className="mt-6 px-4">
                 <div className="flex justify-between items-start">
                    <div>
                       <p className="text-[9px] font-black text-orange-500 uppercase tracking-[0.4em] mb-1.5">Feature Hub {i + 1}</p>
                       <h4 className="text-xl font-[900] text-slate-800 tracking-tight leading-tight uppercase">
                        {i === 0 ? "Spacious Cabin Layout" : i === 1 ? "Luxurious Captain Seats" : "Sleek Aerodynamic Build"}
                       </h4>
                       <p className="text-xs font-bold text-slate-400 mt-2 leading-relaxed max-w-[250px]">
                         Maintained with 100% genuine parts for the safest long-distance travel.
                       </p>
                    </div>
                    <div className="bg-slate-900 text-white p-4 rounded-[1.5rem] shadow-xl shadow-slate-900/10 active:scale-90 transition-all">
                       <Navigation2 size={20} className="rotate-45" />
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Features Grid */}
      <div className="mt-16 bg-white rounded-[3rem] p-8 shadow-sm border border-slate-100 mx-1 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-[0.02] pointer-events-none">
          <ShieldCheck size={180} />
        </div>
        
        <div className="text-center mb-10">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-3">Premium Specs</h4>
          <div className="w-10 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { icon: Users, label: 'Seats', val: VEHICLE_INFO.capacity, bg: 'bg-slate-50', text: 'text-slate-600' },
            { icon: Snowflake, label: 'AC', val: 'Turbo Cooling', bg: 'bg-blue-50/50', text: 'text-blue-500' },
            { icon: Luggage, label: 'Storage', val: 'Roof Carrier', bg: 'bg-purple-50/50', text: 'text-purple-500' },
            { icon: ShieldCheck, label: 'Safety', val: 'ABS + Airbags', bg: 'bg-green-50/50', text: 'text-green-500' }
          ].map((item, idx) => (
            <div key={idx} className={`${item.bg} p-6 rounded-[2.2rem] border border-transparent flex flex-col gap-4 active:scale-[0.97] transition-all shadow-sm group`}>
               <div className={`${item.text} bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                 <item.icon size={24} strokeWidth={2.5} />
               </div>
               <div className="min-w-0">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest truncate mb-0.5">{item.label}</p>
                  <p className="text-[14px] font-[900] text-slate-800 truncate tracking-tight">{item.val}</p>
               </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0F172A] rounded-[2.5rem] p-7 text-white flex items-center gap-6 relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
           <div className="bg-gradient-to-br from-orange-400 to-orange-600 p-4 rounded-2xl shadow-xl shadow-orange-500/20 relative z-10 shrink-0">
              <Sparkles size={24} className="text-white animate-pulse" />
           </div>
           <p className="text-[12px] font-bold text-slate-400 leading-relaxed relative z-10">
             Trusted for <span className="text-white font-black italic">Wedding & Tourist tours</span> in MP & Rajasthan.
           </p>
        </div>
      </div>
    </div>
  );
};

export default VehicleSection;
