import { GoogleGenerativeAI } from '@google/generative-ai';
import { SAJU_SYSTEM_PROMPT, buildUserPrompt } from './prompts';
import type { BirthInfo, FortuneResult } from '../types/fortune';

const resultCache = new Map<string, FortuneResult>();

function buildCacheKey(info: BirthInfo): string {
  return `${info.calendarType}-${info.year}-${info.month}-${info.day}-${info.timeSlot}-${info.gender}-${info.isLeapMonth}`;
}

export async function fetchFortune(
  apiKey: string,
  birthInfo: BirthInfo,
): Promise<FortuneResult> {
  const cacheKey = buildCacheKey(birthInfo);
  const cached = resultCache.get(cacheKey);
  if (cached) return cached;

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    systemInstruction: SAJU_SYSTEM_PROMPT,
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.8,
      maxOutputTokens: 8192,
    },
  });

  const userPrompt = buildUserPrompt(
    birthInfo.calendarType,
    birthInfo.year,
    birthInfo.month,
    birthInfo.day,
    birthInfo.isLeapMonth,
    birthInfo.timeSlot,
    birthInfo.gender,
  );

  let lastError: unknown;
  const MAX_RETRIES = 3;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const result = await model.generateContent(userPrompt);
      const text = result.response.text();
      const parsed: FortuneResult = JSON.parse(text);
      resultCache.set(cacheKey, parsed);
      return parsed;
    } catch (err) {
      lastError = err;
      const isRateLimit =
        err instanceof Error &&
        (err.message.includes('429') || err.message.includes('RATE_LIMIT') || err.message.includes('RESOURCE_EXHAUSTED'));
      if (isRateLimit && attempt < MAX_RETRIES - 1) {
        const delay = (attempt + 1) * 15000;
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      if (!isRateLimit && attempt < MAX_RETRIES - 1) {
        await new Promise((r) => setTimeout(r, 2000));
        continue;
      }
    }
  }

  throw lastError;
}

export function getErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    const msg = err.message;
    if (msg.includes('401') || msg.includes('API_KEY_INVALID')) {
      return 'API Key가 올바르지 않습니다. 확인 후 다시 시도해주세요.';
    }
    if (msg.includes('429') || msg.includes('RATE_LIMIT') || msg.includes('RESOURCE_EXHAUSTED')) {
      return '요청이 너무 많습니다. 1~2분 후 다시 시도해주세요. (Gemini 무료 티어 분당 요청 제한)';
    }
    if (msg.includes('Failed to fetch') || msg.includes('NetworkError')) {
      return '인터넷 연결을 확인해주세요.';
    }
    return `오류가 발생했습니다: ${msg}`;
  }
  return '알 수 없는 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
}
