export type BenefitCategory =
  | 'housing'
  | 'finance'
  | 'job'
  | 'culture'
  | 'health'
  | 'education'
  | 'life';

export type BenefitType =
  | 'subsidy'   // 보조금/지원금
  | 'loan'      // 대출
  | 'discount'  // 할인
  | 'service'   // 서비스
  | 'education'; // 교육/장학금

export type EmploymentStatus =
  | 'employed'
  | 'unemployed'
  | 'freelance'
  | 'student'
  | 'any';

export type HousingType =
  | 'monthly_rent'   // 월세
  | 'jeonse'         // 전세
  | 'self_owned'     // 자가
  | 'dormitory'      // 기숙사/고시원
  | 'any';

export interface Benefit {
  id: string;
  title: string;
  summary: string;
  description: string;
  category: BenefitCategory;
  organization: string;
  organizationType: 'central' | 'local' | 'public';
  region: string;      // '전국' | 시도명
  regionDetail?: string; // 시군구
  benefitType: BenefitType;
  benefitAmount?: number;           // 단위: 만원
  benefitAmountDesc: string;
  minAge: number;
  maxAge: number;
  incomeLimit?: number;             // 기준 중위소득 %
  housingTypes: HousingType[];
  employmentTypes: EmploymentStatus[];
  applicationStart?: string;        // ISO date string
  applicationEnd?: string;          // ISO date string, null = 상시
  isAlwaysOpen: boolean;
  applicationUrl: string;
  requiredDocuments: string[];
  applicationSteps: string[];
  viewCount: number;
  bookmarkCount: number;
  tags: string[];
}

export interface UserProfile {
  age: number;
  region: string;
  incomeLevel: number;   // 중위소득 %
  employmentStatus: EmploymentStatus;
  housingType: HousingType;
  isIndependent: boolean;
}

export interface FilterState {
  categories: BenefitCategory[];
  region: string;
  minAge: number;
  maxAge: number;
  incomeLimit: number;
  housingTypes: HousingType[];
  employmentTypes: EmploymentStatus[];
  status: 'all' | 'open' | 'deadline_soon' | 'always_open';
  sortBy: 'latest' | 'deadline' | 'popular' | 'amount';
}

export const CATEGORY_LABELS: Record<BenefitCategory, string> = {
  housing: '주거',
  finance: '금융',
  job: '취업',
  culture: '문화',
  health: '의료·건강',
  education: '교육',
  life: '생활',
};

export const CATEGORY_ICONS: Record<BenefitCategory, string> = {
  housing: '🏠',
  finance: '💰',
  job: '💼',
  culture: '🎨',
  health: '🏥',
  education: '📚',
  life: '🛒',
};

export const BENEFIT_TYPE_LABELS: Record<BenefitType, string> = {
  subsidy: '지원금',
  loan: '대출',
  discount: '할인',
  service: '서비스',
  education: '장학금',
};

export const REGIONS = [
  '전국', '서울', '부산', '대구', '인천', '광주', '대전', '울산',
  '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주',
];
