import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { KeyRound, ExternalLink, Eye, EyeOff } from 'lucide-react';

const STORAGE_KEY = 'saju_gemini_api_key';

interface ApiKeyStepProps {
  onNext: (apiKey: string) => void;
}

export default function ApiKeyStep({ onNext }: ApiKeyStepProps) {
  const [apiKey, setApiKey] = useState('');
  const [saveKey, setSaveKey] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setApiKey(saved);
      setSaveKey(true);
    }
  }, []);

  function handleSubmit() {
    const trimmed = apiKey.trim();
    if (!trimmed) {
      setError('API Key를 입력해주세요.');
      return;
    }
    if (trimmed.length < 10) {
      setError('올바른 API Key 형식이 아닙니다.');
      return;
    }
    setError('');

    if (saveKey) {
      localStorage.setItem(STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }

    onNext(trimmed);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mx-auto max-w-md"
    >
      <div className="rounded-2xl border border-warm-300 bg-white/80 p-8 shadow-lg backdrop-blur-sm">
        <div className="mb-6 flex items-center justify-center">
          <div className="rounded-full bg-gold-400/15 p-4">
            <KeyRound className="h-8 w-8 text-gold-500" />
          </div>
        </div>

        <h2 className="mb-2 text-center font-serif text-xl font-bold text-gold-600">
          Google Gemini API Key
        </h2>
        <p className="mb-6 text-center text-sm text-warm-500">
          사주 분석을 위해 Gemini API Key가 필요합니다
        </p>

        <div className="relative mb-2">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => {
              setApiKey(e.target.value);
              setError('');
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="API Key를 입력하세요"
            className="w-full rounded-lg border border-warm-300 bg-cream-50 px-4 py-3 pr-10 text-sm text-[#3d3529] placeholder-warm-400 outline-none transition focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40"
          />
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-400 hover:text-warm-500"
          >
            {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {error && (
          <p className="mb-3 text-sm text-crimson-500">{error}</p>
        )}

        <label className="mb-4 flex cursor-pointer items-center gap-2 text-sm text-warm-500">
          <input
            type="checkbox"
            checked={saveKey}
            onChange={(e) => setSaveKey(e.target.checked)}
            className="h-4 w-4 rounded border-warm-300 bg-cream-50 text-gold-500 focus:ring-gold-400/40"
          />
          이 브라우저에 API Key 저장
        </label>

        <button
          onClick={handleSubmit}
          className="w-full rounded-lg bg-gradient-to-r from-gold-500 to-gold-400 px-6 py-3 font-bold text-white shadow-md transition hover:from-gold-400 hover:to-gold-500 active:scale-[0.98]"
        >
          다음
        </button>

        <a
          href="https://aistudio.google.com/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center gap-1 text-sm text-warm-500 transition hover:text-gold-500"
        >
          API Key가 없으신가요?
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </motion.div>
  );
}
