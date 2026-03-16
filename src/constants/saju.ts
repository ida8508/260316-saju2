export const TIME_SLOTS = [
  { value: '자시', label: '자시(子時) 23:00~01:00' },
  { value: '축시', label: '축시(丑時) 01:00~03:00' },
  { value: '인시', label: '인시(寅時) 03:00~05:00' },
  { value: '묘시', label: '묘시(卯時) 05:00~07:00' },
  { value: '진시', label: '진시(辰時) 07:00~09:00' },
  { value: '사시', label: '사시(巳時) 09:00~11:00' },
  { value: '오시', label: '오시(午時) 11:00~13:00' },
  { value: '미시', label: '미시(未時) 13:00~15:00' },
  { value: '신시', label: '신시(申時) 15:00~17:00' },
  { value: '유시', label: '유시(酉時) 17:00~19:00' },
  { value: '술시', label: '술시(戌時) 19:00~21:00' },
  { value: '해시', label: '해시(亥時) 21:00~23:00' },
  { value: '모름', label: '모름' },
] as const;

export const CATEGORY_ICONS: Record<string, string> = {
  '재산운': '💰',
  '연애운': '💕',
  '사업운': '💼',
  '건강운': '🏥',
  '학업·경력운': '📚',
  '대인관계운': '👥',
  '종합운': '🌟',
};

export const CATEGORY_ORDER = [
  '재산운',
  '연애운',
  '사업운',
  '건강운',
  '학업·경력운',
  '대인관계운',
  '종합운',
];

export const YEARS = Array.from({ length: 106 }, (_, i) => 2025 - i);
export const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
export const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
