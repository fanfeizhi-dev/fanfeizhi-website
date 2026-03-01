import { Terminal } from 'lucide-react';

interface NavigationProps {
  currentView: 'home' | 'about';
  setCurrentView: (view: 'home' | 'about') => void;
}

export default function Navigation({ currentView, setCurrentView }: NavigationProps) {
  return (
    <header className="flex items-center justify-between border-b border-border-light px-6 lg:px-12 py-6 sticky top-0 bg-white/90 backdrop-blur-sm z-50">
      <button 
        onClick={() => setCurrentView('home')}
        className="flex items-center gap-3 group hover:opacity-80 transition-opacity"
      >
        <Terminal className="w-6 h-6 text-primary-text group-hover:text-action-blue transition-colors" />
        <span className="text-lg font-bold tracking-tight uppercase">Fanfei Zhi</span>
      </button>
      
      <div className="flex items-center">
        {currentView === 'home' ? (
          <button 
            onClick={() => setCurrentView('about')}
            className="flex items-center justify-center h-10 px-6 bg-primary-text text-white text-xs font-bold tracking-widest uppercase hover:bg-action-blue transition-colors rounded-none"
          >
            About & Contact
          </button>
        ) : (
          <button 
            onClick={() => setCurrentView('home')}
            className="text-secondary-text text-[10px] font-bold tracking-widest hover:text-action-blue transition-colors uppercase"
          >
            Home
          </button>
        )}
      </div>
    </header>
  );
}
