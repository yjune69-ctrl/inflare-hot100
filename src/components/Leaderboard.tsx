import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Instagram, Smartphone, Youtube, Award, ArrowUpRight, TrendingUp, HelpCircle, X, Check } from 'lucide-react';
import { Influencer } from '../types';

interface LeaderboardProps {
  influencers: Influencer[];
}

export default function Leaderboard({ influencers }: LeaderboardProps) {
  const [search, setSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'all' | 'instagram' | 'tiktok' | 'youtube'>('all');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);

  // Categories extracted from list
  const categories = useMemo(() => {
    const list = new Set(influencers.map(i => i.category));
    return ['All', ...Array.from(list)];
  }, [influencers]);

  // Filter & Search logic
  const filteredInfluencers = useMemo(() => {
    return influencers
      .filter(inf => {
        const matchesSearch = inf.name.toLowerCase().includes(search.toLowerCase()) || 
                              inf.handle.toLowerCase().includes(search.toLowerCase());
        const matchesPlatform = platformFilter === 'all' || inf.platform === platformFilter;
        const matchesCategory = categoryFilter === 'All' || inf.category === categoryFilter;
        return matchesSearch && matchesPlatform && matchesCategory;
      });
  }, [influencers, search, platformFilter, categoryFilter]);

  return (
    <div className="space-y-6" id="leaderboard-root">
      {/* Search and Filters Header */}
      <div className="bg-zinc-950 rounded-2xl border border-zinc-900 p-4 md:p-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="인플루언서 이름 또는 아이디 검색"
            className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500 transition-colors"
          />
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          {/* Platform Filters */}
          <div className="flex items-center gap-1 bg-zinc-900/80 p-1 rounded-xl border border-zinc-800">
            <button
              onClick={() => setPlatformFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                platformFilter === 'all' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setPlatformFilter('instagram')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                platformFilter === 'instagram' ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Instagram className="w-3.5 h-3.5" />
              IG
            </button>
            <button
              onClick={() => setPlatformFilter('tiktok')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                platformFilter === 'tiktok' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              TikTok
            </button>
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2 bg-zinc-900/80 px-3 py-1.5 rounded-xl border border-zinc-800">
            <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-500" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-transparent text-xs text-zinc-300 font-bold focus:outline-none cursor-pointer"
            >
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-zinc-950 text-zinc-300">
                  {cat === 'All' ? '모든 카테고리' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Leaderboard Table / Cards */}
      <div className="bg-zinc-950 rounded-3xl border border-zinc-900 overflow-hidden shadow-2xl">
        {/* Table Header - Desktop */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 border-b border-zinc-900 text-xs font-bold text-zinc-500 uppercase tracking-widest font-mono">
          <div className="col-span-1 text-center">Rank</div>
          <div className="col-span-4">Influencer</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2 text-right">Followers</div>
          <div className="col-span-1 text-right">Engagement</div>
          <div className="col-span-1 text-right">Growth (3M)</div>
          <div className="col-span-1 text-right text-pink-500">InFlare Score</div>
        </div>

        {/* List Body */}
        <div className="divide-y divide-zinc-900">
          {filteredInfluencers.length > 0 ? (
            filteredInfluencers.map((inf) => (
              <div
                key={inf.id}
                onClick={() => setSelectedInfluencer(inf)}
                className={`grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-4 md:px-6 py-4 hover:bg-zinc-900/40 cursor-pointer transition-all ${
                  inf.isUserAdded ? 'bg-pink-500/[0.02] border-l-2 border-pink-500' : ''
                }`}
                id={`influencer-row-${inf.rank}`}
              >
                {/* Rank & Platform Badge */}
                <div className="col-span-1 flex items-center justify-between md:justify-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-black font-mono w-8 h-8 rounded-full flex items-center justify-center ${
                      inf.rank === 1 
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' 
                        : inf.rank === 2 
                          ? 'bg-zinc-300 text-black' 
                          : inf.rank === 3 
                            ? 'bg-amber-700 text-white' 
                            : 'text-zinc-400'
                    }`}>
                      {inf.rank}
                    </span>
                    {inf.isUserAdded && (
                      <span className="text-[9px] font-mono font-bold bg-pink-500/20 text-pink-500 px-1.5 py-0.5 rounded uppercase md:hidden">
                        My Rank
                      </span>
                    )}
                  </div>
                  {/* Platform Indicator on mobile */}
                  <div className="md:hidden">
                    {inf.platform === 'instagram' ? (
                      <Instagram className="w-4 h-4 text-pink-500" />
                    ) : inf.platform === 'tiktok' ? (
                      <Smartphone className="w-4 h-4 text-teal-400" />
                    ) : (
                      <Youtube className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </div>

                {/* Profile Card */}
                <div className="col-span-1 md:col-span-4 flex items-center gap-3">
                  <img
                    src={inf.avatar}
                    alt={inf.name}
                    className="w-10 h-10 rounded-full object-cover border border-zinc-800"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${inf.name}`;
                    }}
                  />
                  <div>
                    <div className="font-bold text-white text-sm flex items-center gap-1.5">
                      {inf.name}
                      {inf.isUserAdded && (
                        <span className="hidden md:inline-block text-[9px] font-mono font-bold bg-pink-500/20 text-pink-500 px-1.5 py-0.5 rounded uppercase">
                          New
                        </span>
                      )}
                    </div>
                    <span className="text-zinc-500 text-xs font-mono">{inf.handle}</span>
                  </div>
                </div>

                {/* Category & Platform desktop */}
                <div className="col-span-1 md:col-span-2 flex items-center gap-2">
                  <div className="hidden md:block">
                    {inf.platform === 'instagram' ? (
                      <Instagram className="w-3.5 h-3.5 text-pink-500" />
                    ) : inf.platform === 'tiktok' ? (
                      <Smartphone className="w-3.5 h-3.5 text-teal-400" />
                    ) : (
                      <Youtube className="w-3.5 h-3.5 text-red-500" />
                    )}
                  </div>
                  <span className="text-zinc-400 text-xs font-medium">{inf.category}</span>
                </div>

                {/* Followers */}
                <div className="col-span-1 md:col-span-2 md:text-right flex md:block justify-between text-xs">
                  <span className="md:hidden text-zinc-500 font-bold">Followers</span>
                  <span className="text-white font-mono font-bold">{inf.followersFormatted}</span>
                </div>

                {/* Engagement */}
                <div className="col-span-1 md:col-span-1 md:text-right flex md:block justify-between text-xs">
                  <span className="md:hidden text-zinc-500 font-bold">Engagement</span>
                  <span className="text-zinc-300 font-mono">{inf.engagementRate}%</span>
                </div>

                {/* Growth */}
                <div className="col-span-1 md:col-span-1 md:text-right flex md:block justify-between text-xs">
                  <span className="md:hidden text-zinc-500 font-bold">Growth Rate</span>
                  <span className="text-emerald-400 font-mono font-bold flex items-center md:justify-end gap-0.5">
                    <TrendingUp className="w-3 h-3" />
                    {inf.growthRate}%
                  </span>
                </div>

                {/* score */}
                <div className="col-span-1 md:col-span-1 md:text-right flex md:block justify-between text-xs font-mono font-black">
                  <span className="md:hidden text-pink-500 font-bold">InFlare Score</span>
                  <span className="text-pink-500">{inf.score}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center text-zinc-600">
              검색 조건에 맞는 인플루언서가 존재하지 않습니다.
            </div>
          )}
        </div>
      </div>

      {/* Detail Showcase Modal */}
      {selectedInfluencer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in" id="influencer-modal">
          <div className="relative w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 space-y-6">
            
            {/* Hot pink brand strip on top */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />

            {/* Close button */}
            <button
              onClick={() => setSelectedInfluencer(null)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white p-1 rounded-full bg-zinc-900 border border-zinc-800 cursor-pointer"
              aria-label="Close details"
              id="close-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header info */}
            <div className="flex items-center gap-4 border-b border-zinc-900 pb-5">
              <img
                src={selectedInfluencer.avatar}
                alt={selectedInfluencer.name}
                className="w-16 h-16 rounded-full object-cover border border-zinc-800"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${selectedInfluencer.name}`;
                }}
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xl font-black text-white">{selectedInfluencer.name}</h4>
                  <span className="bg-zinc-800 text-zinc-400 font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase">
                    Rank #{selectedInfluencer.rank}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-pink-500">
                  {selectedInfluencer.platform === 'instagram' ? <Instagram className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
                  <span>{selectedInfluencer.handle}</span>
                </div>
              </div>
            </div>

            {/* Detailed Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-900 text-center">
                <span className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">InFlare Score</span>
                <span className="text-lg font-black text-pink-500">{selectedInfluencer.score}</span>
              </div>
              <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-900 text-center">
                <span className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">Followers</span>
                <span className="text-lg font-black text-white">{selectedInfluencer.followersFormatted}</span>
              </div>
              <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-900 text-center">
                <span className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">Engagement</span>
                <span className="text-lg font-black text-white">{selectedInfluencer.engagementRate}%</span>
              </div>
              <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-900 text-center">
                <span className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">Growth (3M)</span>
                <span className="text-lg font-black text-emerald-400">{selectedInfluencer.growthRate}%</span>
              </div>
            </div>

            {/* Content & bio info */}
            <div className="space-y-4">
              <div>
                <span className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1.5">카테고리 및 활동 국가</span>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded bg-zinc-900 text-xs font-bold text-zinc-300 border border-zinc-800">
                    {selectedInfluencer.category}
                  </span>
                  <span className="px-3 py-1 rounded bg-zinc-900 text-xs font-bold text-zinc-300 border border-zinc-800">
                    {selectedInfluencer.country}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">인물 소개 (Bio)</span>
                <p className="text-sm text-zinc-300 leading-relaxed font-medium">
                  {selectedInfluencer.bio}
                </p>
              </div>

              {selectedInfluencer.review && (
                <div className="bg-pink-500/5 p-4 rounded-2xl border border-pink-500/10 space-y-1.5">
                  <span className="block text-xs font-bold text-pink-500 uppercase tracking-wider">
                    InFlare 편집위원회 평가 (GIE Jury Comments)
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                    {selectedInfluencer.review}
                  </p>
                </div>
              )}
            </div>

            {/* CF Connection CTA */}
            <div className="pt-4 border-t border-zinc-900 flex justify-end gap-3">
              <button
                onClick={() => setSelectedInfluencer(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                닫기
              </button>
              <a
                href="#analyzer"
                onClick={() => setSelectedInfluencer(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-pink-500 hover:text-white transition-all cursor-pointer shadow-md"
              >
                브랜드 매칭 CF 광고 제안하기
              </a>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
