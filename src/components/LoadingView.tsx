import { motion } from 'framer-motion';

const MESSAGES = [
  '사주를 풀고 있습니다...',
  '천간과 지지를 배열하고 있습니다...',
  '오행의 조화를 분석하고 있습니다...',
  '운세를 감정하고 있습니다...',
];

export default function LoadingView() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Spinning circle */}
      <motion.div
        className="relative mb-8 h-24 w-24"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-warm-300" />
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-t-gold-500 border-r-transparent border-b-transparent border-l-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-4xl">
          🔮
        </div>
      </motion.div>

      {/* Cycling messages */}
      <div className="h-6">
        {MESSAGES.map((msg, i) => (
          <motion.p
            key={msg}
            className="text-center font-serif text-sm text-gold-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 4,
              delay: i * 4,
              repeat: Infinity,
              repeatDelay: (MESSAGES.length - 1) * 4,
              times: [0, 0.1, 0.9, 1],
            }}
            style={{ position: i === 0 ? 'relative' : 'absolute' }}
          >
            {msg}
          </motion.p>
        ))}
      </div>

      {/* Skeleton cards */}
      <div className="mt-10 w-full max-w-lg space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={i}
            className="h-20 rounded-xl bg-warm-200/60"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
          />
        ))}
      </div>
    </div>
  );
}
