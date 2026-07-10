import React from 'react';
import { Newspaper, BookOpen, ExternalLink } from 'lucide-react';

export default function PressRoom() {
  const articles = [
    {
      title: '인플루언서 HOT 100, 2026년 하반기 아시아 9개국 공동 화보 발간 예정',
      category: 'InFlare Editorial',
      date: '2026.07.10',
      image: 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=400',
      desc: '한국, 일본, 베트남, 태국, 대만 등 아시아 주요 9개국에 동시 유통되는 오프라인 잡지 및 공식 디지털 플랫폼에서 TOP 100 메인 커버 촬영 돌입.'
    },
    {
      title: 'GIE 2026 글로벌 엑스포, 300개 부스 마감 및 라이브 방송 수억 매출 기여',
      category: 'GIE Convention',
      date: '2026.06.18',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=400',
      desc: '코엑스 컨벤션홀을 메운 2,000여 명의 글로벌 크리에이터와 중소·중견 기업 간의 초일류 부스 네트워킹을 통한 사상 최고 라이브 쇼핑 결제액 경신.'
    },
    {
      title: '브랜드 연계 CF 및 프리미엄 기업 광고 매칭 혜택 공식화',
      category: 'Brand CF Collab',
      date: '2026.05.02',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400',
      desc: 'InFlare HOT100 차트인에 성공한 인플루언서 대상으로 삼성, 아모레퍼시픽, 휠라 등 주요 파트너사의 신규 시즌 글로벌 앰버서더 추천권 우선 부여.'
    }
  ];

  return (
    <div className="space-y-12" id="pressroom-container">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 bg-pink-500/10 text-pink-500 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
          <Newspaper className="w-3.5 h-3.5" /> Editorial Press Room
        </div>
        <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          InFlare 프레스룸 & 매거진 화보 소식
        </h3>
        <p className="text-zinc-400 text-sm max-w-xl mx-auto leading-relaxed">
          글로벌 엑스포 현장 스케치, 시상식 성과 보고, 크리에이터 잡지 수록 화보 등 가장 뜨거운 소식을 미디어 프레스로 만나보세요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((article, idx) => (
          <div
            key={article.title}
            className="group bg-zinc-950 rounded-2xl border border-zinc-900 overflow-hidden hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between"
            id={`press-article-${idx}`}
          >
            <div>
              {/* Visual Frame */}
              <div className="h-48 overflow-hidden relative border-b border-zinc-900">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-black/80 backdrop-blur-md text-[9px] font-mono font-bold uppercase tracking-wider text-pink-500 border border-zinc-800">
                  {article.category}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <span className="text-[10px] text-zinc-500 font-mono">{article.date}</span>
                <h4 className="text-base font-bold text-white group-hover:text-pink-400 transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                  {article.desc}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 flex justify-end">
              <button className="text-[11px] font-mono font-bold text-zinc-500 group-hover:text-white flex items-center gap-1 transition-colors cursor-pointer">
                <span>기사 전문 보기</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
