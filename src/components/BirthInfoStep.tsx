import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft } from 'lucide-react';
import { TIME_SLOTS, YEARS, MONTHS, DAYS } from '../constants/saju';
import type { BirthInfo } from '../types/fortune';

interface BirthInfoStepProps {
  onSubmit: (info: BirthInfo) => void;
  onBack: () => void;
  initialValues?: BirthInfo | null;
}

function isValidDate(year: number, month: number, day: number): boolean {
  const d = new Date(year, month - 1, day);
  return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day;
}

export default function BirthInfoStep({ onSubmit, onBack, initialValues }: BirthInfoStepProps) {
  const [year, setYear] = useState(initialValues?.year ?? 1990);
  const [month, setMonth] = useState(initialValues?.month ?? 1);
  const [day, setDay] = useState(initialValues?.day ?? 1);
  const [timeSlot, setTimeSlot] = useState(initialValues?.timeSlot ?? '모름');
  const [gender, setGender] = useState<'남성' | '여성'>(initialValues?.gender ?? '남성');
  const [calendarType, setCalendarType] = useState<'양력' | '음력'>(initialValues?.calendarType ?? '양력');
  const [isLeapMonth, setIsLeapMonth] = useState(initialValues?.isLeapMonth ?? false);
  const [error, setError] = useState('');

  function handleSubmit() {
    if (calendarType === '양력' && !isValidDate(year, month, day)) {
      setError('유효하지 않은 날짜입니다. 확인해주세요.');
      return;
    }
    setError('');
    onSubmit({ year, month, day, timeSlot, gender, calendarType, isLeapMonth });
  }

  const selectClass =
    'rounded-lg border border-warm-300 bg-cream-50 px-3 py-2.5 text-sm text-[#3d3529] outline-none transition focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40 appearance-none cursor-pointer';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mx-auto max-w-lg"
    >
      <div className="rounded-2xl border border-warm-300 bg-white/80 p-8 shadow-lg backdrop-blur-sm">
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-1 text-sm text-warm-500 transition hover:text-gold-500"
        >
          <ArrowLeft className="h-4 w-4" /> 뒤로
        </button>

        <div className="mb-6 flex items-center justify-center">
          <div className="rounded-full bg-gold-400/15 p-4">
            <Calendar className="h-8 w-8 text-gold-500" />
          </div>
        </div>

        <h2 className="mb-6 text-center font-serif text-xl font-bold text-gold-600">
          생년월일시 입력
        </h2>

        {/* Calendar type toggle */}
        <div className="mb-5">
          <label className="mb-1.5 block text-sm text-warm-500">양력 / 음력</label>
          <div className="flex overflow-hidden rounded-lg border border-warm-300">
            {(['양력', '음력'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setCalendarType(t)}
                className={`flex-1 py-2 text-sm font-medium transition ${
                  calendarType === t
                    ? 'bg-gold-500 text-white'
                    : 'bg-cream-50 text-warm-500 hover:text-[#3d3529]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          {calendarType === '음력' && (
            <label className="mt-2 flex items-center gap-2 text-sm text-warm-500">
              <input
                type="checkbox"
                checked={isLeapMonth}
                onChange={(e) => setIsLeapMonth(e.target.checked)}
                className="h-4 w-4 rounded border-warm-300 bg-cream-50 text-gold-500 focus:ring-gold-400/40"
              />
              윤달
            </label>
          )}
        </div>

        {/* Date selectors */}
        <div className="mb-5">
          <label className="mb-1.5 block text-sm text-warm-500">생년월일</label>
          <div className="grid grid-cols-3 gap-2">
            <select value={year} onChange={(e) => setYear(Number(e.target.value))} className={selectClass}>
              {YEARS.map((y) => (
                <option key={y} value={y}>{y}년</option>
              ))}
            </select>
            <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className={selectClass}>
              {MONTHS.map((m) => (
                <option key={m} value={m}>{m}월</option>
              ))}
            </select>
            <select value={day} onChange={(e) => setDay(Number(e.target.value))} className={selectClass}>
              {DAYS.map((d) => (
                <option key={d} value={d}>{d}일</option>
              ))}
            </select>
          </div>
        </div>

        {/* Time slot */}
        <div className="mb-5">
          <label className="mb-1.5 block text-sm text-warm-500">태어난 시간</label>
          <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} className={`w-full ${selectClass}`}>
            {TIME_SLOTS.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        {/* Gender */}
        <div className="mb-6">
          <label className="mb-1.5 block text-sm text-warm-500">성별</label>
          <div className="flex overflow-hidden rounded-lg border border-warm-300">
            {(['남성', '여성'] as const).map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`flex-1 py-2 text-sm font-medium transition ${
                  gender === g
                    ? 'bg-gold-500 text-white'
                    : 'bg-cream-50 text-warm-500 hover:text-[#3d3529]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="mb-3 text-sm text-crimson-500">{error}</p>}

        <button
          onClick={handleSubmit}
          className="w-full rounded-lg bg-gradient-to-r from-crimson-500 to-crimson-600 px-6 py-3 font-serif text-lg font-bold text-white shadow-md transition hover:from-crimson-600 hover:to-crimson-500 active:scale-[0.98]"
        >
          🔮 사주 보기
        </button>
      </div>
    </motion.div>
  );
}
