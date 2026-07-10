import React from 'react';
import { Award, Flame, Menu, X, Users, Globe, BookOpen } from 'lucide-react';

interface HeaderProps {
  onScrollTo: (elementId: string) => void;
}

export default function Header({ onScrollTo }: HeaderProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { label: 'TOP 100 차트', id: 'rankings' },
    { label: 'AI 순위 진단', id: 'analyzer' },
    { label: '시상 트로피', id: 'trophies' },
    { label: '선정 기준', id: 'fairness' },
    { label: '글로벌 파트너', id: 'partners' },
    { label: '뉴스 프레스', id: 'press' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            onClick={() => onScrollTo('hero')}
            className="flex items-center gap-2 cursor-pointer group"
            id="header-logo"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-pink-600 via-purple-600 to-indigo-600 p-[2px] shadow-lg shadow-pink-500/20 group-hover:shadow-pink-500/30 transition-all duration-300">
              <div className="flex items-center justify-center w-full h-full bg-black rounded-full">
                <Flame className="w-5 h-5 text-pink-500 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-pink-400 transition-colors">
                InFlare
              </span>
              <span className="text-[10px] font-mono tracking-widest text-pink-500 block uppercase font-bold -mt-1">
                HOT100 ASIA
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onScrollTo(item.id)}
                className="text-sm font-medium text-zinc-300 hover:text-pink-500 transition-colors relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-pink-500 hover:after:w-full after:transition-all"
                id={`nav-btn-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => onScrollTo('analyzer')}
              className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-pink-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-pink-500/20 cursor-pointer"
              id="cta-nav-apply"
            >
              순위 분석 신청
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-2"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950/95 border-b border-zinc-800 px-4 py-4 space-y-3 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onScrollTo(item.id);
                setIsOpen(false);
              }}
              className="block w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-zinc-300 hover:text-pink-500 hover:bg-zinc-900/50 transition-all"
              id={`nav-mobile-btn-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                onScrollTo('analyzer');
                setIsOpen(false);
              }}
              className="w-full text-center px-4 py-3 rounded-full text-sm font-bold text-black bg-white hover:bg-pink-500 hover:text-white transition-all"
              id="cta-mobile-apply"
            >
              순위 분석 신청
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
