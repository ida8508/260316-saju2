import { useState, useCallback } from 'react';
import { fetchFortune, getErrorMessage } from '../utils/geminiClient';
import type { BirthInfo, FortuneResult } from '../types/fortune';

interface UseGeminiReturn {
  result: FortuneResult | null;
  loading: boolean;
  error: string | null;
  analyze: (apiKey: string, birthInfo: BirthInfo) => Promise<void>;
  reset: () => void;
}

export function useGemini(): UseGeminiReturn {
  const [result, setResult] = useState<FortuneResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(async (apiKey: string, birthInfo: BirthInfo) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await fetchFortune(apiKey, birthInfo);
      setResult(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, loading, error, analyze, reset };
}
