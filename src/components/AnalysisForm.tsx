import React, { useState, useRef } from 'react';
import { Upload, Camera, ShieldAlert, Sparkles, Check, RefreshCw, Smartphone, Instagram, Flame } from 'lucide-react';
import { AnalysisRequest, AnalysisResponse, Influencer } from '../types';

interface AnalysisFormProps {
  onInfluencerEvaluated: (newInfluencer: Influencer) => void;
}

export default function AnalysisForm({ onInfluencerEvaluated }: AnalysisFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    platform: 'instagram' as 'instagram' | 'tiktok',
    handle: '',
    profileUrl: '',
    category: 'Beauty',
  });
  
  const [screenshotBase64, setScreenshotBase64] = useState<string>('');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [scanningStep, setScanningStep] = useState<string>('');
  const [evaluationResult, setEvaluationResult] = useState<AnalysisResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isRegistered, setIsRegistered] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setScreenshotBase64(uploadEvent.target.result as string);
          setErrorMsg('');
        }
      };
      reader.readAsDataURL(file);
    } else {
      setErrorMsg('이미지 파일(*.png, *.jpg, *.jpeg)만 업로드할 수 있습니다.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handlePlatformChange = (platform: 'instagram' | 'tiktok') => {
    setFormData(prev => ({
      ...prev,
      platform,
      // Default placeholder handles
      handle: prev.handle || (platform === 'instagram' ? '@username' : '@username')
    }));
  };

  const simulateScanning = async () => {
    const steps = [
      '계정 존재 여부 및 활성도 분석 중...',
      '프로필 캡쳐 이미지 데이터 OCR 텍스트 스캔 중...',
      '팔로워 데이터 및 반응률(Engagement Rate) 연산 중...',
      'InFlare 독점 AI 영향력 가치 알고리즘 점수 산출 중...',
      '아시아 9개국 통합 가중치 조율 및 최적 Rank 슬롯 배치 중...'
    ];

    for (const step of steps) {
      setScanningStep(step);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.handle) {
      setErrorMsg('이름과 계정 핸들(@아이디)을 입력해주세요.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setEvaluationResult(null);
    setIsRegistered(false);

    try {
      // Start visual scanning animation
      const scanPromise = simulateScanning();
      
      const response = await fetch('/api/analyze-influencer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          platform: formData.platform,
          handle: formData.handle.startsWith('@') ? formData.handle : `@${formData.handle}`,
          profileUrl: formData.profileUrl,
          category: formData.category,
          screenshot: screenshotBase64 || undefined
        })
      });

      // Wait for scanning simulation to complete
      await scanPromise;

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Gemini 분석 중 에러가 발생했습니다.');
      }

      const result: AnalysisResponse = await response.json();
      setEvaluationResult(result);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || '인플루언서 랭킹 진단 중 네트워크 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterToBoard = () => {
    if (!evaluationResult) return;

    // Map evaluation result to Influencer model
    const newInfluencer: Influencer = {
      id: `user-${Date.now()}`,
      name: evaluationResult.name,
      rank: evaluationResult.estimatedRank,
      handle: evaluationResult.handle,
      platform: evaluationResult.platform,
      // Fallback user photo
      avatar: screenshotBase64 || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      followers: parseInt(evaluationResult.followersEst.replace(/[^0-9]/g, '')) * (evaluationResult.followersEst.includes('M') ? 1000000 : 1000) || 500000,
      followersFormatted: evaluationResult.followersEst,
      category: evaluationResult.category,
      country: 'South Korea', // User default
      engagementRate: evaluationResult.engagementRate,
      growthRate: evaluationResult.growthRate,
      score: evaluationResult.score,
      bio: evaluationResult.verdict,
      review: evaluationResult.reviewComment,
      isUserAdded: true
    };

    onInfluencerEvaluated(newInfluencer);
    setIsRegistered(true);
  };

  const categories = [
    'Beauty & Makeup',
    'Fashion & Luxury',
    'Tech & Gadgets',
    'Gaming & Esports',
    'Dance & Pop',
    'Comedy & Entertainment',
    'Travel & Lifestyle',
    'Food & Mukbang'
  ];

  return (
    <div className="bg-zinc-950 rounded-3xl border border-zinc-800/80 p-6 md:p-10 shadow-2xl relative overflow-hidden" id="analysis-form-container">
      {/* Absolute Glow Backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Form Inputs & Upload Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 text-pink-500 text-xs font-mono font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> GIE AI Rank Diagnosis
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              실시간 순위 자동 진단 프로그램
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              틱톡/인스타그램 계정 정보와 프로필 캡쳐 이미지를 제출하세요. InFlare의 독점 AI 알고리즘과 Gemini가 데이터를 분석하여 가치 등급 및 예상 랭킹 차트를 즉시 산출합니다.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Platform Selector */}
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2.5">
                대상 소셜 플랫폼 선택
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handlePlatformChange('instagram')}
                  className={`py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                    formData.platform === 'instagram'
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 border-transparent text-white shadow-lg shadow-pink-500/20'
                      : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                  }`}
                  id="platform-instagram-btn"
                >
                  <Instagram className="w-4.5 h-4.5" />
                  Instagram URL / 계정
                </button>
                <button
                  type="button"
                  onClick={() => handlePlatformChange('tiktok')}
                  className={`py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                    formData.platform === 'tiktok'
                      ? 'bg-gradient-to-r from-teal-500 to-indigo-600 border-transparent text-white shadow-lg shadow-teal-500/20'
                      : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                  }`}
                  id="platform-tiktok-btn"
                >
                  <Smartphone className="w-4.5 h-4.5" />
                  TikTok URL / 계정
                </button>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2" htmlFor="influencer-name">
                  본명 또는 크리에이터 활동명
                </label>
                <input
                  type="text"
                  id="influencer-name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="예: 제니 (Jennie)"
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2" htmlFor="influencer-handle">
                  소셜 계정 아이디 (Handle)
                </label>
                <input
                  type="text"
                  id="influencer-handle"
                  value={formData.handle}
                  onChange={(e) => setFormData(prev => ({ ...prev, handle: e.target.value }))}
                  placeholder="예: @jennierubyjane"
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500 transition-colors"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2" htmlFor="influencer-category">
                  주요 활동 분야 (카테고리)
                </label>
                <select
                  id="influencer-category"
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors"
                >
                  {categories.map(c => (
                    <option key={c} value={c} className="bg-zinc-950">{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2" htmlFor="profile-url">
                  프로필 전체 URL (선택)
                </label>
                <input
                  type="url"
                  id="profile-url"
                  value={formData.profileUrl}
                  onChange={(e) => setFormData(prev => ({ ...prev, profileUrl: e.target.value }))}
                  placeholder="https://instagram.com/..."
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500 transition-colors"
                />
              </div>
            </div>

            {/* Drag & Drop File Upload */}
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                계정 통계 / 프로필 화면 캡쳐 업로드 (선택)
              </label>
              
              <div 
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer relative ${
                  dragActive 
                    ? 'border-pink-500 bg-pink-500/5' 
                    : screenshotBase64 
                      ? 'border-zinc-700 bg-zinc-900/40' 
                      : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/20'
                }`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                id="screenshot-dropzone"
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                
                {screenshotBase64 ? (
                  <div className="space-y-3">
                    <div className="relative mx-auto w-32 h-20 rounded-lg overflow-hidden border border-zinc-700 shadow-md">
                      <img 
                        src={screenshotBase64} 
                        alt="Profile capture preview" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Camera className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="text-xs font-medium text-pink-500">
                      이미지 업로드 완료. 순위 측정 준비 끝.
                    </div>
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setScreenshotBase64('');
                      }}
                      className="text-[11px] text-zinc-500 underline hover:text-zinc-300 cursor-pointer"
                    >
                      다른 이미지 선택
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 py-2">
                    <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center mx-auto border border-zinc-800">
                      <Upload className="w-5 h-5 text-zinc-400" />
                    </div>
                    <div className="text-xs text-zinc-300">
                      <span className="font-semibold text-pink-500">클릭하여 파일 업로드</span> 또는 이미지를 드래그 앤 드롭 하세요
                    </div>
                    <div className="text-[10px] text-zinc-500 font-mono">
                      PNG, JPG, JPEG (권장: 팔로워/조회수가 노출된 대시보드 화면)
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-950/40 border border-red-900/60 text-xs text-red-400">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold tracking-wider text-sm flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                loading
                  ? 'bg-zinc-850 text-zinc-500 cursor-not-allowed border border-zinc-800'
                  : 'bg-white hover:bg-pink-500 hover:text-white text-black font-extrabold shadow-lg hover:shadow-pink-500/20'
              }`}
              id="submit-analysis-btn"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{scanningStep}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4.5 h-4.5" />
                  <span>인플루언서 랭킹 자동 연산하기</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Evaluation Results Panel */}
        <div className="lg:col-span-5 h-full flex flex-col justify-between">
          {!evaluationResult && !loading && (
            <div className="border border-dashed border-zinc-800 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4 h-[500px] bg-zinc-900/20">
              <div className="w-14 h-14 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                <Smartphone className="w-6 h-6 text-zinc-600" />
              </div>
              <h4 className="font-bold text-white text-lg">대기 중인 프로필 리포트</h4>
              <p className="text-zinc-500 text-xs max-w-xs leading-relaxed">
                좌측 폼에 소셜 계정과 캡쳐 이미지를 올린 뒤 분석 버튼을 누르면 이 자리에 맞춤형 InFlare 매거진 리포트와 순위 증표가 발행됩니다.
              </p>
            </div>
          )}

          {loading && (
            <div className="border border-pink-500/30 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-6 h-[500px] bg-black relative overflow-hidden">
              {/* Radar Grid Scan Loop */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10" />
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-scan" />
              <div className="relative w-28 h-28 rounded-full border border-pink-500/20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-pink-500/40 animate-spin-slow" />
                <div className="w-16 h-16 rounded-full bg-pink-500/10 flex items-center justify-center">
                  <Flame className="w-8 h-8 text-pink-500 animate-pulse" />
                </div>
              </div>
              <div className="space-y-2 relative z-10">
                <h4 className="font-bold text-white text-lg animate-pulse">InFlare AI Engine Parsing...</h4>
                <p className="text-zinc-400 text-xs max-w-xs leading-relaxed font-mono">
                  {scanningStep}
                </p>
              </div>
            </div>
          )}

          {evaluationResult && !loading && (
            <div className="border border-zinc-800 bg-zinc-900/50 rounded-3xl p-6 space-y-6 flex flex-col justify-between h-[550px] animate-fade-in relative overflow-hidden">
              {/* Hot pink brand strip on top */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />
              
              <div className="space-y-4">
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                    Official Evaluation
                  </span>
                  <div className="px-2.5 py-1 rounded bg-pink-500 text-white font-mono font-extrabold text-[10px] uppercase">
                    EST. RANK #{evaluationResult.estimatedRank}
                  </div>
                </div>

                <div className="border-t border-zinc-800/80 pt-4 space-y-1.5">
                  <h4 className="text-2xl font-black text-white leading-tight">
                    {evaluationResult.name}
                  </h4>
                  <p className="text-pink-500 text-xs font-mono font-bold">
                    {evaluationResult.handle} ({evaluationResult.platform.toUpperCase()})
                  </p>
                  <span className="inline-block bg-zinc-800 text-zinc-400 text-[10px] px-2 py-0.5 rounded-full mt-1">
                    {evaluationResult.category}
                  </span>
                </div>

                {/* Score Big Display */}
                <div className="grid grid-cols-3 gap-3 bg-black/60 p-4 rounded-2xl border border-zinc-800/80">
                  <div className="text-center">
                    <span className="block text-[10px] text-zinc-500 uppercase font-mono">InFlare Score</span>
                    <span className="text-xl font-extrabold text-pink-500">{evaluationResult.score}</span>
                  </div>
                  <div className="text-center border-l border-zinc-800">
                    <span className="block text-[10px] text-zinc-500 uppercase font-mono">Followers</span>
                    <span className="text-xl font-extrabold text-white">{evaluationResult.followersEst}</span>
                  </div>
                  <div className="text-center border-l border-zinc-800">
                    <span className="block text-[10px] text-zinc-500 uppercase font-mono">Engagement</span>
                    <span className="text-xl font-extrabold text-white">{evaluationResult.engagementRate}%</span>
                  </div>
                </div>

                {/* Editorial Comments */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                    <span>심사위원 종합 평정 (Verdict)</span>
                  </div>
                  <p className="text-sm font-medium text-white italic leading-relaxed">
                    &ldquo;{evaluationResult.verdict}&rdquo;
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-900/80 p-3 rounded-xl border border-zinc-800/60 mt-1">
                    {evaluationResult.reviewComment}
                  </p>
                </div>
              </div>

              {/* Registration Actions */}
              <div className="pt-4 border-t border-zinc-800/80">
                {isRegistered ? (
                  <div className="w-full py-3 bg-zinc-800 text-green-400 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5">
                    <Check className="w-4.5 h-4.5" />
                    <span>InFlare HOT100 차트에 성공적으로 반영됨</span>
                  </div>
                ) : (
                  <button
                    onClick={handleRegisterToBoard}
                    className="w-full py-3 rounded-xl font-bold text-xs bg-pink-500 hover:bg-pink-600 text-white cursor-pointer shadow-lg shadow-pink-500/20 transition-all uppercase tracking-wider"
                    id="register-influencer-btn"
                  >
                    이 순위 결과로 LIVE TOP 100 차트에 박제하기
                  </button>
                )}
                <p className="text-[10px] text-zinc-500 text-center mt-2 font-mono">
                  *등록 즉시 하단의 리더보드에 반영되어 상호 랭킹이 대조 연산됩니다.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
