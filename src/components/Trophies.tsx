import React from 'react';
import { Award, Zap, Star, ShieldAlert } from 'lucide-react';

export default function Trophies() {
  const trophies = [
    {
      no: 'No.1',
      name: 'Icon Prism',
      color: 'from-amber-400 via-yellow-500 to-amber-600',
      shadowColor: 'shadow-amber-500/20',
      textColor: 'text-amber-500',
      desc: 'MONTHLY ICON AWARD • CHAMPAGNE GOLD',
      review: '샴페인 골드 크리스탈의 찬란한 반사광. 카테고리 최고 평점의 압도적 팬덤을 가진 크리에이터에게 선사하는 최고의 상징입니다.'
    },
    {
      no: 'No.2',
      name: 'Spotlight Prism',
      color: 'from-pink-500 via-rose-500 to-red-500',
      shadowColor: 'shadow-pink-500/20',
      textColor: 'text-pink-500',
      desc: 'SPOTLIGHT AWARD • ROSE GOLD',
      review: '로즈골드와 플래티넘 플레이트 조합. 매월 가장 강력한 화제성과 콘텐츠 파괴력으로 시장의 주목을 받는 크리에이터 대상.'
    },
    {
      no: 'No.3',
      name: 'Rising Prism',
      color: 'from-teal-400 via-blue-500 to-indigo-600',
      shadowColor: 'shadow-teal-500/20',
      textColor: 'text-teal-400',
      desc: 'RISING STAR AWARD • AURORA BLUE',
      review: '오로라 블루와 아쿠아마린 크리스탈 마감. 급성장하는 가파른 지표를 기록하며 떠오르는 신성 인플루언서에게 주어집니다.'
    }
  ];

  return (
    <div className="space-y-12" id="trophies-container">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
          <Star className="w-3.5 h-3.5 fill-amber-500" /> Monthly Winners Trophy
        </div>
        <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          팬들이 선택한 영향력의 증표
        </h3>
        <p className="text-zinc-400 text-sm max-w-xl mx-auto leading-relaxed">
          매월 국가·카테고리 1-2-3위에게는 물리 트로피와 함께 InFlare 매거진 공식 커버 화보 촬영 및 글로벌 기프트 박스가 수여됩니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {trophies.map((trophy, idx) => (
          <div
            key={trophy.name}
            className="group relative bg-zinc-950/40 rounded-3xl border border-zinc-900 p-6 md:p-8 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300 overflow-hidden"
            id={`trophy-card-${idx}`}
          >
            {/* Hologram top edge */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${trophy.color}`} />
            
            {/* Shadow Flare */}
            <div className={`absolute top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-gradient-to-tr ${trophy.color} rounded-full blur-[70px] opacity-10 group-hover:opacity-20 transition-all duration-500`} />

            <div className="space-y-6 relative z-10">
              <div className="flex justify-between items-start">
                <span className={`text-sm font-mono font-extrabold tracking-widest ${trophy.textColor}`}>
                  {trophy.no}
                </span>
                <div className={`w-8 h-8 rounded-full bg-zinc-900/80 border border-zinc-800 flex items-center justify-center ${trophy.textColor}`}>
                  <Award className="w-4 h-4" />
                </div>
              </div>

              {/* simulated Trophy Visual Display */}
              <div className="h-44 w-full bg-gradient-to-b from-zinc-900/40 to-zinc-950 rounded-2xl border border-zinc-900 flex items-center justify-center relative overflow-hidden group-hover:border-zinc-800 transition-colors">
                {/* Visual glass prism mockup using CSS */}
                <div className={`w-14 h-32 bg-gradient-to-b ${trophy.color} opacity-20 transform rotate-12 scale-y-110 skew-x-3 rounded-md blur-[1px] relative flex items-center justify-center group-hover:scale-y-125 transition-transform duration-500`}>
                  {/* Neon light line */}
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1.5 bg-white opacity-40 blur-[2px]" />
                </div>
                
                {/* Physical Base of trophy */}
                <div className="absolute bottom-4 w-28 h-4 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-[7px] font-mono tracking-widest text-zinc-500 uppercase">{trophy.name}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-black text-white">{trophy.name}</h4>
                <span className="block text-[10px] font-mono tracking-wider text-zinc-500 uppercase">
                  {trophy.desc}
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {trophy.review}
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-900 flex items-center justify-between relative z-10">
              <span className="text-[10px] text-zinc-500 font-mono tracking-wider">SECURED VERIFICATION</span>
              <span className={`text-[10px] font-mono font-extrabold ${trophy.textColor} hover:underline cursor-pointer flex items-center gap-0.5`}>
                GIE SPEC PAGE ↗
              </span>
            </div>

          </div>
        ))}
      </div>
      
      {/* Footer notes */}
      <p className="text-center font-mono text-[10px] text-zinc-600 leading-relaxed uppercase">
        모든 프리즘은 GIE 글로벌 공식 가상 체인과 NFC 칩셋으로 실물 위조 여부가 100% 디지털 검증 가능하도록 연계됩니다.
      </p>
    </div>
  );
}
