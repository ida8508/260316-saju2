import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import ScoreCircle from './ScoreCircle';
import { CATEGORY_ICONS } from '../constants/saju';
import type { FortuneCategory } from '../types/fortune';

interface FortuneCardProps {
  category: FortuneCategory;
  index: number;
}

export default function FortuneCard({ category, index }: FortuneCardProps) {
  const [expanded, setExpanded] = useState(false);
  const icon = CATEGORY_ICONS[category.name] ?? '✨';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.5 }}
      className="rounded-xl border border-warm-300 bg-white/80 shadow-md backdrop-blur-sm overflow-hidden"
    >
      <div className="flex items-center gap-4 p-5">
        <div className="text-3xl">{icon}</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-base font-bold text-gold-600">
            {category.name}
          </h3>
          <p className="mt-0.5 text-sm text-warm-500 truncate">{category.summary}</p>
        </div>
        <ScoreCircle score={category.score} size={64} />
      </div>

      {/* Advice bar */}
      <div className="mx-5 mb-3 rounded-lg bg-gold-400/10 px-3 py-2 text-sm text-gold-600">
        💡 {category.advice}
      </div>

      {/* Expand/collapse */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-center gap-1 border-t border-warm-200 py-2.5 text-xs text-warm-500 transition hover:bg-warm-100 hover:text-[#3d3529]"
      >
        {expanded ? (
          <>접기 <ChevronUp className="h-3 w-3" /></>
        ) : (
          <>상세 보기 <ChevronDown className="h-3 w-3" /></>
        )}
      </button>

      <motion.div
        initial={false}
        animate={{ height: expanded ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="border-t border-warm-200 px-5 py-4 text-sm leading-relaxed text-[#4a4035] whitespace-pre-line">
          {category.detail}
        </div>
      </motion.div>
    </motion.div>
  );
}
