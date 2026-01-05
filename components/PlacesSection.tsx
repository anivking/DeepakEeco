
import React from 'react';
import { Compass, MapPin, Info, Star, ChevronRight, Navigation, Map as MapIcon, Sparkles } from 'lucide-react';
// Added DRIVER_INFO to the constants import
import { PLACES_SPIRITUAL, PLACES_HERITAGE, PLACES_NEARBY, DRIVER_INFO } from '../constants';
import { TouristPlace } from '../types';

interface PlacesSectionProps {
  onBookTrip?: (destination: string) => void;
  fullView?: boolean;
}

// Properly typed PlaceCard component to ensure 'key' prop is recognized correctly in JSX
interface PlaceCardProps {
  place: TouristPlace;
  onBook?: (d: string) => void;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ place, onBook }) => (
  <div className="shrink-0 w-80 bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 snap-center active:scale-[0.98] transition-all group">
    <div className="relative aspect-[16/10] overflow-hidden">
      <img src={place.image} alt={place.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60"></div>
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm border border-white/50">
        <Star size={12} className="text-amber-500 fill-amber-500" />
        <span className="text-[10px] font-black text-slate-800 uppercase">Top Rated</span>
      </div>
      <div className="absolute bottom-4 left-4 bg-orange-600 px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-xl">
        <MapPin size={12} className="text-white" />
        <span className="text-[10px] font-black text-white uppercase tracking-widest">{place.distance} KM Way</span>
      </div>
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-[900] text-slate-800 text-xl leading-none tracking-tight mb-1">{place.name}</h4>
          <p className="text-[11px] text-orange-600 font-black uppercase tracking-widest">{place.nameHi}</p>
        </div>
        <a 
          href={place.mapUrl} 
          target="_blank" 
          className="p-3 bg-slate-50 text-slate-400 rounded-2xl border border-slate-100 hover:text-orange-600 hover:bg-orange-50 transition-all active:scale-90"
          title="Open in Google Maps"
        >
          <Navigation size={20} strokeWidth={2.5} />
        </a>
      </div>
      <p className="text-slate-500 text-[13px] font-bold leading-relaxed mb-6 line-clamp-2">{place.description}</p>
      <button 
        className="w-full py-4 bg-[#1E293B] text-white rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest hover:bg-orange-600 transition-all flex items-center justify-center gap-3 shadow-lg"
        onClick={() => onBook?.(place.name)}
      >
        SELECT DESTINATION <ChevronRight size={16} />
      </button>
    </div>
  </div>
);

const PlaceRow = ({ title, subtitle, icon: Icon, data, onBook }: { title: string, subtitle: string, icon: any, data: TouristPlace[], onBook?: (d: string) => void }) => (
  <div className="space-y-5">
    <div className="px-1 flex justify-between items-center">
       <div>
         <h3 className="text-2xl font-[900] text-slate-800 leading-tight tracking-tight">{title}</h3>
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{subtitle}</p>
       </div>
       <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center">
         <Icon size={20} strokeWidth={2.5} />
       </div>
    </div>
    <div className="flex gap-5 overflow-x-auto no-scrollbar pb-6 -mx-6 px-6 snap-x snap-mandatory">
      {data.map((place) => <PlaceCard key={place.id} place={place} onBook={onBook} />)}
    </div>
  </div>
);

const PlacesSection: React.FC<PlacesSectionProps> = ({ onBookTrip, fullView = false }) => {
  if (!fullView) {
    return (
      <div className="space-y-12 mb-8">
        <PlaceRow 
          title="Temple Visits" 
          subtitle="Spiritual Routes" 
          icon={Star} 
          data={PLACES_SPIRITUAL} 
          onBook={onBookTrip} 
        />
        <div className="p-6 bg-[#0F172A] rounded-[2.5rem] flex items-start gap-5 shadow-2xl relative overflow-hidden group">
          <Sparkles className="absolute -right-8 -top-8 w-32 h-32 text-white/5 transition-transform group-hover:rotate-12" />
          <div className="bg-orange-500 p-3 rounded-2xl shadow-xl shadow-orange-500/20 text-white shrink-0">
             <Info size={24} />
          </div>
          <p className="text-[12px] font-bold text-slate-300 leading-relaxed relative z-10">
            Expert Pilot <span className="text-white font-black">Deepak Gehlot</span> knows every corner of Neemuch & nearby regions. <span className="text-orange-400">Punctual & Safe travel guaranteed.</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-20">
      <div className="flex flex-col gap-2 mb-4 px-1">
        <h2 className="text-4xl font-[900] text-slate-800 tracking-tighter flex items-center gap-4">
          Route Guide <MapIcon className="text-orange-500" size={32} />
        </h2>
        <p className="text-slate-400 font-black uppercase text-[11px] tracking-[0.4em]">Premium Destinations from Neemuch</p>
      </div>

      <PlaceRow 
        title="Spiritual Sites" 
        subtitle="Holy Temple Darshan" 
        icon={Star} 
        data={PLACES_SPIRITUAL} 
        onBook={onBookTrip} 
      />

      <PlaceRow 
        title="Royal Forts" 
        subtitle="Exploring History" 
        icon={Navigation} 
        data={PLACES_HERITAGE} 
        onBook={onBookTrip} 
      />

      <PlaceRow 
        title="City Hubs" 
        subtitle="Shopping & Sightseeing" 
        icon={Compass} 
        data={PLACES_NEARBY} 
        onBook={onBookTrip} 
      />
      
      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 text-center space-y-4">
         <MapIcon className="mx-auto text-orange-200" size={60} />
         <h4 className="text-xl font-black text-slate-800 tracking-tight">Need a Custom Route?</h4>
         <p className="text-sm font-bold text-slate-500 leading-relaxed px-4">Deepak bhai can drive you to any location in MP, Rajasthan or Gujarat. Just call for a custom quote!</p>
         <button onClick={() => window.open(`tel:${DRIVER_INFO.phone}`)} className="bg-orange-500 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/20 uppercase text-xs tracking-widest mt-4">Direct Contact</button>
      </div>
    </div>
  );
};

export default PlacesSection;
