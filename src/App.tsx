import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AnalysisForm from './components/AnalysisForm';
import Leaderboard from './components/Leaderboard';
import Trophies from './components/Trophies';
import FairnessSection from './components/FairnessSection';
import PressRoom from './components/PressRoom';
import { getFullTop100 } from './data/seedInfluencers';
import { Influencer } from './types';
import { Flame, Star, Award, Users, Globe, Building2, TrendingUp, Sparkles, Instagram, Smartphone } from 'lucide-react';

export default function App() {
  const [userAdded, setUserAdded] = useState<Influencer[]>([]);

  // Load from localStorage on mount if exists
  useEffect(() => {
    const saved = localStorage.getItem('inflare_user_influencers');
    if (saved) {
      try {
        setUserAdded(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved influencers:', e);
      }
    }
  }, []);

  const handleNewInfluencer = (newInf: Influencer) => {
    const updated = [newInf, ...userAdded];
    setUserAdded(updated);
    localStorage.setItem('inflare_user_influencers', JSON.stringify(updated));
    
    // Smooth scroll down to the leaderboard to see themselves instantly!
    setTimeout(() => {
      document.getElementById('rankings')?.scrollIntoView({ behavior: 'smooth' });
    }, 800);
  };

  const allInfluencers = useMemo(() => {
    return getFullTop100(userAdded);
  }, [userAdded]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const partners = [
    { name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
    { name: 'Toyota', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Toyota_Simple_Logo.svg' },
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
    { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Nike', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg' },
    { name: 'Sony', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg' },
    { name: 'Nintendo', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Nintendo.svg' },
    { name: 'Coca-Cola', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Coca-Cola_logo.svg' },
    { name: 'McDonald\'s', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg' },
    { name: 'HYBE', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/dd/HYBE_Logo.svg' },
    { name: 'Shiseido', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Shiseido_logo.svg' }
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-pink-500 selection:text-white overflow-x-hidden font-sans">
      
      {/* Absolute background visual details */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[800px] bg-gradient-to-b from-pink-500/5 via-purple-500/0 to-transparent blur-[150px] pointer-events-none" />

      {/* Header */}
      <Header onScrollTo={handleScrollTo} />

      {/* Hero Section */}
      <section id="hero" className="relative pt-12 pb-20 md:py-32 px-4 sm:px-6 lg:px-8 border-b border-zinc-900 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 relative z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 text-pink-500 text-xs font-mono font-bold tracking-widest uppercase">
              <Flame className="w-3.5 h-3.5 fill-pink-500" /> INFLARE MAGAZINE HOT100
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-none text-white uppercase">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">Hot</span> <br />
              Issue.
            </h1>

            <div className="space-y-4 max-w-xl mx-auto lg:mx-0">
              <p className="text-lg md:text-xl font-bold text-zinc-300 leading-snug">
                매월 발행되는 새로운 이슈. <br />
                커버의 주인공은 당신의 데이터와 투표가 정합니다.
              </p>
              <p className="text-zinc-500 text-sm leading-relaxed">
                InFlare는 인플루언서의 참된 영향력을 평가하여 기록하는 럭셔리 매거진입니다. 매년 대한민국 코엑스 컨벤션홀에서 열리는 초대형 <span className="text-white font-semibold">GLOBAL INFLUENCER EXPO (GIE)</span>에서 시상식과 300여 개 대기업 부스 비즈니스 매칭, 글로벌 2,000인 네트워크 네트워킹을 보장합니다.
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => handleScrollTo('analyzer')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-extrabold text-black bg-white hover:bg-pink-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-pink-500/20 cursor-pointer uppercase tracking-wider"
              >
                순위 자동 연산 / 등록하기
              </button>
              <button
                onClick={() => handleScrollTo('rankings')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-extrabold text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all cursor-pointer uppercase tracking-wider"
              >
                LIVE TOP 100 차트 보기
              </button>
            </div>
          </div>

          {/* Hero Right Visual magazine mock / stats mockup */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-80 h-[480px] bg-zinc-950 rounded-3xl border border-zinc-800/80 overflow-hidden shadow-2xl shadow-pink-500/10 group">
              {/* Visual cover image */}
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
                alt="Magazine cover model mockup"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              {/* Cover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              {/* Magazine Headings */}
              <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                <span className="font-extrabold text-xl tracking-tight text-white font-serif italic">InFlare</span>
                <span className="text-[10px] font-mono tracking-widest text-zinc-400">JULY 2026 EDITION</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-pink-500 uppercase font-bold">Cover Story</span>
                <h2 className="text-2xl font-black text-white leading-tight uppercase">
                  THE SILENT HUMOR <br />
                  OF KHABY LAME
                </h2>
                <p className="text-zinc-400 text-xs">
                  전 세계 1억 6천만 팔로워를 매료시킨 무언의 유머가 가진 마법. GIE 2026 어워드 최고 부스 라이브 쇼핑 완판 기여 비하인드.
                </p>
              </div>
            </div>

            {/* Float Badge */}
            <div className="absolute -bottom-5 -right-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-4 border border-white/10 shadow-xl animate-bounce-slow flex items-center gap-3">
              <Award className="w-8 h-8 text-white shrink-0" />
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-pink-200">GIE Global</span>
                <span className="font-extrabold text-xs text-white">300+ Brands Networked</span>
              </div>
            </div>
          </div>

        </div>

        {/* Stats Row */}
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-zinc-900/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <span className="block text-2xl md:text-4xl font-extrabold text-white font-mono">6+</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold">참여 국가 (Countries)</span>
            </div>
            <div className="space-y-1 border-l border-zinc-900">
              <span className="block text-2xl md:text-4xl font-extrabold text-white font-mono">8+</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold">선정 부문 (Categories)</span>
            </div>
            <div className="space-y-1 border-l border-zinc-900">
              <span className="block text-2xl md:text-4xl font-extrabold text-white font-mono">100+</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold">인플루언서 후보 (HOT100)</span>
            </div>
            <div className="space-y-1 border-l border-zinc-900">
              <span className="block text-2xl md:text-4xl font-extrabold text-white font-mono">300+</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold">협력 기업 부스 (Brands)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Section: 우리는 아시아의 얼굴을 기록합니다 */}
      <section className="py-20 bg-zinc-950/40 px-4 sm:px-6 lg:px-8 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 text-zinc-500 text-xs uppercase font-mono font-bold tracking-widest">
            <Users className="w-4 h-4" /> Editorial Manifesto
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
            &ldquo;우리는 아시아의 얼굴을 기록합니다&rdquo;
          </h2>
          <div className="h-0.5 w-16 bg-pink-500 mx-auto" />
          <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            무대 위 연예인이 아니어도 세상을 움직이는 시대 — <span className="text-white font-semibold">세상을 움직이는 건 크리에이터이고, 크리에이터를 움직이는 건 유지인입니다.</span> 인플루언서 핫100은 그 영향력을 공정하게 재고, 기록하고, 보상하는 아시아의 월간 무대이자 글로벌 엑스포 GIE의 정수입니다.
          </p>
        </div>
      </section>

      {/* Live AI Analyzer Form Section */}
      <section id="analyzer" className="py-20 px-4 sm:px-6 lg:px-8 bg-black border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <AnalysisForm onInfluencerEvaluated={handleNewInfluencer} />
        </div>
      </section>

      {/* Leaderboard Chart Section */}
      <section id="rankings" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950/20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-pink-500/10 text-pink-500 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" /> LIVE INFLARE TOP 100 CHART
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              실시간 인플루언서 랭킹 차트
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto leading-relaxed">
              InFlare 편집위원회의 검증 기준에 맞추어 연산된 최신 순위입니다. 카테고리별 정렬, 소셜 플랫폼별 검색을 통해 아시아 최고 인플루언서의 데이터 위상을 조회하세요.
            </p>
          </div>

          <Leaderboard influencers={allInfluencers} />
        </div>
      </section>

      {/* Winner Trophies Section */}
      <section id="trophies" className="py-20 px-4 sm:px-6 lg:px-8 bg-black border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <Trophies />
        </div>
      </section>

      {/* Algorithm Fairness Section */}
      <section id="fairness" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950/20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <FairnessSection />
        </div>
      </section>

      {/* GIE Partner Brands Grid */}
      <section id="partners" className="py-20 px-4 sm:px-6 lg:px-8 bg-black border-b border-zinc-900">
        <div className="max-w-7xl mx-auto space-y-10">
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1 bg-zinc-900 text-zinc-500 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" /> GIE Official Sponsors
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              시상식과 기프트 박스를 함께 만드는 파트너
            </h3>
            <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed">
              InFlare 매거진 화보 및 크리에이터 CF 제작 콜라보레이션을 적극 지지하는 글로벌 탑 브랜드 어라이언스입니다.
            </p>
          </div>

          {/* Grid list of brands */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 items-center">
            {partners.map((partner) => (
              <div 
                key={partner.name}
                className="h-20 bg-zinc-950 rounded-2xl border border-zinc-900 p-4 flex items-center justify-center hover:border-zinc-800 hover:bg-zinc-900/20 transition-all group"
                id={`partner-brand-${partner.name.toLowerCase()}`}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-8 max-w-[100px] object-contain opacity-40 group-hover:opacity-100 transition-opacity invert brightness-0 hover:filter-none"
                  onError={(e) => {
                    // Fallback to text if logo fails to load
                    (e.target as HTMLImageElement).style.display = 'none';
                    const parent = (e.target as HTMLElement).parentElement;
                    if (parent) {
                      const textNode = document.createElement('span');
                      textNode.className = 'text-sm font-bold text-zinc-600 hover:text-white transition-colors';
                      textNode.innerText = partner.name;
                      parent.appendChild(textNode);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News and Press Releases */}
      <section id="press" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950/20">
        <div className="max-w-7xl mx-auto">
          <PressRoom />
        </div>
      </section>

      {/* Footer */}
      <Footer />

    </div>
  );
}
