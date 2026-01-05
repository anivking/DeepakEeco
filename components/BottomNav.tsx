
import React from 'react';
import { Home, Car, Map, User } from 'lucide-react';
import { ViewType } from '../types';

interface BottomNavProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'book', icon: Car, label: 'Book' },
    { id: 'places', icon: Map, label: 'Places' },
    { id: 'driver', icon: User, label: 'Pilot' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-2xl rounded-full px-4 py-2 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewType)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                isActive ? 'scale-110 -translate-y-1' : 'opacity-60 grayscale'
              }`}
            >
              <div className={`p-2.5 rounded-full transition-all ${
                isActive ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/40' : 'text-slate-600'
              }`}>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'text-orange-600' : 'text-slate-500'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
