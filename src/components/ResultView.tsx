import { motion } from 'framer-motion';
import { RotateCcw, UserPlus, Sparkles, Compass, Palette, Hash } from 'lucide-react';
import FortuneCard from './FortuneCard';
import type { FortuneResult } from '../types/fortune';

interface ResultViewProps {
  result: FortuneResult;
  onRetry: () => void;
  onReset: () => void;
}

export default function ResultView({ result, onRetry, onReset }: ResultViewProps) {
  const { saju_info, categories, lucky, overall_advice } = result;

  const pillars = [
    { label: '년주(年柱)', data: saju_info.year_pillar },
    { label: '월주(月柱)', data: saju_info.month_pillar },
    { label: '일주(日柱)', data: saju_info.day_pillar },
    { label: '시주(時柱)', data: saju_info.hour_pillar },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Saju pillars */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 rounded-2xl border border-warm-300 bg-white/80 p-6 shadow-lg backdrop-blur-sm"
      >
        <h2 className="mb-4 text-center font-serif text-lg font-bold text-gold-600">
          사주팔자 (四柱八字)
        </h2>
        <div className="grid grid-cols-4 gap-3 text-center">
          {pillars.map((p) => (
            <div key={p.label}>
              <p className="mb-2 text-xs text-warm-500">{p.label}</p>
              <div className="rounded-lg border border-warm-300 bg-cream-100 py-3">
                <p className="font-serif text-xl font-bold text-crimson-500">{p.data.천간}</p>
                <p className="font-serif text-xl font-bold text-gold-600">{p.data.지지}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 오행 분석 & 용신 */}
        <div className="mt-4 space-y-2 text-sm text-[#5a5045]">
          <p><span className="font-medium text-gold-600">오행 분석:</span> {saju_info.오행_분석}</p>
          <p><span className="font-medium text-gold-600">일간 특성:</span> {saju_info.일간_특성}</p>
          <p><span className="font-medium text-gold-600">용신:</span> {saju_info.용신}</p>
        </div>
      </motion.div>

      {/* Fortune cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        {categories.map((cat, i) => (
          <FortuneCard key={cat.name} category={cat} index={i} />
        ))}
      </div>

      {/* Lucky info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mb-6 rounded-2xl border border-warm-300 bg-white/80 p-6 shadow-lg backdrop-blur-sm"
      >
        <h3 className="mb-4 text-center font-serif text-base font-bold text-gold-600">
          <Sparkles className="mb-1 inline h-4 w-4" /> 행운 정보
        </h3>
        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <Palette className="mx-auto mb-1 h-5 w-5 text-gold-500" />
            <p className="text-xs text-warm-500">행운의 색</p>
            <p className="mt-0.5 font-bold text-gold-600">{lucky.color}</p>
          </div>
          <div>
            <Hash className="mx-auto mb-1 h-5 w-5 text-gold-500" />
            <p className="text-xs text-warm-500">행운의 숫자</p>
            <p className="mt-0.5 font-bold text-gold-600">{lucky.number}</p>
          </div>
          <div>
            <Compass className="mx-auto mb-1 h-5 w-5 text-gold-500" />
            <p className="text-xs text-warm-500">행운의 방향</p>
            <p className="mt-0.5 font-bold text-gold-600">{lucky.direction}</p>
          </div>
        </div>
      </motion.div>

      {/* Overall advice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="mb-8 rounded-2xl border border-crimson-500/20 bg-white/80 p-6 shadow-lg backdrop-blur-sm"
      >
        <h3 className="mb-3 font-serif text-base font-bold text-crimson-500">
          🌟 종합 조언
        </h3>
        <p className="text-sm leading-relaxed text-[#4a4035]">{overall_advice}</p>
      </motion.div>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          onClick={onRetry}
          className="flex items-center justify-center gap-2 rounded-lg border border-gold-500 px-6 py-3 text-sm font-medium text-gold-600 transition hover:bg-gold-400/10"
        >
          <RotateCcw className="h-4 w-4" /> 다시 보기
        </button>
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-lg border border-warm-300 px-6 py-3 text-sm font-medium text-warm-500 transition hover:bg-warm-100"
        >
          <UserPlus className="h-4 w-4" /> 다른 사람 보기
        </button>
      </div>
    </motion.div>
  );
}
