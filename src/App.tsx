import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import ApiKeyStep from './components/ApiKeyStep';
import BirthInfoStep from './components/BirthInfoStep';
import ResultView from './components/ResultView';
import LoadingView from './components/LoadingView';
import { useGemini } from './hooks/useGemini';
import type { BirthInfo } from './types/fortune';

type Step = 'apiKey' | 'birthInfo' | 'result';

export default function App() {
  const [step, setStep] = useState<Step>('apiKey');
  const [apiKey, setApiKey] = useState('');
  const [birthInfo, setBirthInfo] = useState<BirthInfo | null>(null);
  const { result, loading, error, analyze, reset } = useGemini();

  const handleApiKey = useCallback((key: string) => {
    setApiKey(key);
    setStep('birthInfo');
  }, []);

  const handleBirthInfo = useCallback(
    async (info: BirthInfo) => {
      setBirthInfo(info);
      setStep('result');
      await analyze(apiKey, info);
    },
    [apiKey, analyze],
  );

  const handleRetry = useCallback(() => {
    if (birthInfo) {
      reset();
      setStep('birthInfo');
    }
  }, [birthInfo, reset]);

  const handleReset = useCallback(() => {
    reset();
    setBirthInfo(null);
    setStep('birthInfo');
  }, [reset]);

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {step === 'apiKey' && (
          <ApiKeyStep key="apiKey" onNext={handleApiKey} />
        )}

        {step === 'birthInfo' && (
          <BirthInfoStep
            key="birthInfo"
            onSubmit={handleBirthInfo}
            onBack={() => setStep('apiKey')}
            initialValues={birthInfo}
          />
        )}

        {step === 'result' && (
          <div key="result">
            {loading && <LoadingView />}

            {error && (
              <div className="mx-auto max-w-md rounded-xl border border-crimson-500/20 bg-white/80 p-6 text-center shadow-md">
                <p className="mb-4 text-sm text-crimson-500">{error}</p>
                <button
                  onClick={handleRetry}
                  className="rounded-lg border border-gold-500 px-6 py-2 text-sm text-gold-600 transition hover:bg-gold-400/10"
                >
                  다시 시도
                </button>
              </div>
            )}

            {result && !loading && (
              <ResultView
                result={result}
                onRetry={handleRetry}
                onReset={handleReset}
              />
            )}
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
