import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-cream-50 via-cream-100 to-cream-200 font-sans text-[#3d3529] overflow-hidden">
      {/* Background decorative elements - subtle warm dots */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gold-500/10 animate-pulse"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-8">
        <header className="mb-10 text-center">
          <h1 className="font-serif text-4xl font-black text-gold-600 drop-shadow-sm md:text-5xl">
            四柱八字
          </h1>
          <p className="mt-2 font-serif text-lg text-gold-500/80">
            AI 사주팔자 감정
          </p>
        </header>

        <main>{children}</main>

        <footer className="mt-12 border-t border-warm-300/50 pt-6 text-center text-xs text-warm-500">
          <p>
            본 서비스는 재미를 위한 것이며, 중요한 의사결정의 근거로 사용하지
            마세요.
          </p>
          <p className="mt-1">Powered by Google Gemini AI</p>
        </footer>
      </div>
    </div>
  );
}
