import React from 'react';
import { Flame, Globe, Instagram, Youtube, Award } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-900 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-zinc-900">
          
          {/* Logo & Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-pink-500/20 p-[1px]">
                <Flame className="w-4 h-4 text-pink-500" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">InFlare <span className="text-pink-500 text-xs">HOT100</span></span>
            </div>
            <p className="text-sm max-w-sm text-zinc-400 leading-relaxed">
              InFlare는 글로벌 인플루언서들의 가치와 영향력을 공정하게 분석하여 기록하는 럭셔리 매거진이자 글로벌 엑스포(GIE)의 공식 파트너입니다. 매월 진행되는 투표와 분석을 통해 세상의 트렌드를 이끄는 100인을 선정합니다.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-pink-500/10 hover:text-pink-500 flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-pink-500/10 hover:text-pink-500 flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-pink-500/10 hover:text-pink-500 flex items-center justify-center transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-4">GIE 글로벌 엑스포</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-zinc-500 block text-xs">매년 한국 코엑스 컨벤션홀 개최</span>
              </li>
              <li>
                <span className="text-zinc-300">300+ 글로벌 파트너 기업 참가</span>
              </li>
              <li>
                <span className="text-zinc-300">2000+ 전세계 인플루언서 네트워킹</span>
              </li>
              <li>
                <span className="text-zinc-300">라이브 쇼핑 수억 원 매출 혜택</span>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-4">InFlare Editorial</h3>
            <p className="text-sm text-zinc-300">대표이사: 양준영</p>
            <p className="text-sm text-zinc-300 mt-1">주소: 서울특별시 강남구 봉은사로 137 상원빌딩</p>
            <p className="text-sm text-zinc-300 mt-1">이메일: yjune69@naver.com</p>
            <p className="text-[11px] text-zinc-500 mt-4 leading-relaxed">
              본 사이트는 InFlare 매거진의 공정 심사를 위해 제공되는 플랫폼형 웹서비스입니다. 무단 데이터 크롤링을 엄격히 제한합니다.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {currentYear} InFlare HOT100 ASIA - ifh100.com. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-white transition-colors">브랜드 파트너십 안내</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
