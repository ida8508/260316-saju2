export interface Pillar {
  천간: string;
  지지: string;
}

export interface SajuInfo {
  year_pillar: Pillar;
  month_pillar: Pillar;
  day_pillar: Pillar;
  hour_pillar: Pillar;
  오행_분석: string;
  일간_특성: string;
  용신: string;
}

export interface FortuneCategory {
  name: string;
  score: number;
  summary: string;
  detail: string;
  advice: string;
}

export interface LuckyInfo {
  color: string;
  number: string;
  direction: string;
}

export interface FortuneResult {
  saju_info: SajuInfo;
  categories: FortuneCategory[];
  lucky: LuckyInfo;
  overall_advice: string;
}

export interface BirthInfo {
  year: number;
  month: number;
  day: number;
  timeSlot: string;
  gender: '남성' | '여성';
  calendarType: '양력' | '음력';
  isLeapMonth: boolean;
}
