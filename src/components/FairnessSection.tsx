import React from 'react';
import { ShieldCheck, Database, Calendar, Eye, ShieldAlert, Sparkles } from 'lucide-react';

export default function FairnessSection() {
  const metrics = [
    {
      label: '팬 투표 (Fan Vote)',
      percentage: 50,
      icon: ShieldCheck,
      color: 'bg-gradient-to-r from-pink-500 to-rose-500',
      textColor: 'text-pink-500',
      desc: 'InFlare 매월 공식 웹 투표 및 앱 내 하트 후원 데이터 반영.'
    },
    {
      label: '운영 검증 데이터 (Audited Metrics)',
      percentage: 20,
      icon: Database,
      color: 'bg-gradient-to-r from-purple-500 to-indigo-500',
      textColor: 'text-purple-400',
      desc: 'API 데이터 대조 및 크롤러 기반 유효 반응률 검증 점수.'
    },
    {
      label: '활동성 및 꾸준함 (Consistency)',
      percentage: 15,
      icon: Calendar,
      color: 'bg-gradient-to-r from-teal-500 to-emerald-500',
      textColor: 'text-teal-400',
      desc: '최근 90일 내의 정규 업로드 주기 및 실시간 피드 활성도.'
    },
    {
      label: '팔로워 도달 규모 (Follower Reach)',
      percentage: 10,
      icon: Eye,
      color: 'bg-gradient-to-r from-amber-500 to-yellow-500',
      textColor: 'text-amber-400',
      desc: '플랫폼 통합 총 도달 수와 다국적 팔로워 지리적 가중치.'
    },
    {
      label: '신뢰성 및 안전 (Trust & Safety)',
      percentage: 5,
      icon: ShieldAlert,
      color: 'bg-zinc-700',
      textColor: 'text-zinc-400',
      desc: '어뷰징 필터링 점수, 무단 인게이지먼트 구매 방지 필터.'
    }
  ];

  return (
    <div className="bg-zinc-950 rounded-3xl border border-zinc-900 p-6 md:p-10 relative overflow-hidden" id="fairness-container">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Metric details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-pink-500 block">
              Fair, Transparent, Verifiable
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              수상자와 순위가 정해지는 방식
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              InFlare는 봇 어뷰징이나 로비 없는 투명한 생태계를 위해 전 세계 다국적 플랫폼 데이터와 편집장, 전문 브랜드 심사단의 정교한 가중치 연산을 조합하여 매월 최종 100인을 선정합니다.
            </p>
          </div>

          <div className="space-y-5">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${metric.textColor}`} />
                      {metric.label}
                    </span>
                    <span className="font-mono font-black text-white">{metric.percentage}%</span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-850">
                    <div
                      className={`h-full rounded-full ${metric.color}`}
                      style={{ width: `${metric.percentage}%` }}
                    />
                  </div>
                  
                  <p className="text-[11px] text-zinc-500 leading-relaxed pl-6">
                    {metric.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SHA-256 code block block mock */}
        <div className="lg:col-span-5 bg-black rounded-2xl border border-zinc-900 p-6 space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-pink-500">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase">Integrity Verification</span>
            </div>
            <h4 className="text-lg font-bold text-white">무결성 검증 프로세스</h4>
          </div>

          <div className="space-y-4 text-xs font-mono">
            <div className="space-y-1 text-zinc-400 leading-relaxed">
              <p className="text-zinc-500">// 공정 선발 1인 1표 보증 기법</p>
              <p>• 휴대폰 인증과 기기 ID, IP 대조 기법으로 어뷰징 무효 처리.</p>
              <p>• 봇 감지 알고리즘으로 무단 하트 조작 방지 실시간 스캔.</p>
            </div>

            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-900 space-y-1">
              <div className="text-zinc-600 text-[10px] uppercase">SHA-256 Chain Signature</div>
              <div className="text-[10px] text-pink-500 break-all select-all font-mono leading-tight">
                0x82f4ffdd211e4f9b8c8d8fe82be201ea173d100c8f5e13d1cfbfbd28557b7d00
              </div>
            </div>

            <p className="text-zinc-500 text-[10px] leading-relaxed">
              * 최종 산출되는 점수와 랭킹 리스트 데이터는 암호화 해시 처리되어 임의 변경이 불가한 투명 체인에 기록됩니다.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
