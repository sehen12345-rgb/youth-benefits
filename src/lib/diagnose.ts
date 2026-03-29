import { Benefit, UserProfile } from '@/types/benefit';

export interface ScoredBenefit {
  benefit: Benefit;
  score: number;
  matchReasons: string[];
}

export function scoreBenefit(benefit: Benefit, profile: UserProfile): ScoredBenefit {
  let score = 0;
  const matchReasons: string[] = [];

  // 나이 조건
  if (profile.age >= benefit.minAge && profile.age <= benefit.maxAge) {
    score += 30;
    matchReasons.push('나이 조건 충족');
  } else {
    return { benefit, score: 0, matchReasons: [] };
  }

  // 지역 조건
  if (benefit.region === '전국') {
    score += 20;
    matchReasons.push('전국 대상');
  } else if (benefit.region === profile.region) {
    score += 25;
    matchReasons.push(`${profile.region} 거주자 대상`);
  } else {
    score -= 10;
  }

  // 소득 조건
  if (!benefit.incomeLimit || benefit.incomeLimit >= profile.incomeLevel) {
    score += 15;
    matchReasons.push('소득 조건 충족');
  } else {
    score -= 20;
  }

  // 주거 형태
  if (
    benefit.housingTypes.includes('any') ||
    benefit.housingTypes.length === 0 ||
    benefit.housingTypes.includes(profile.housingType)
  ) {
    score += 10;
    matchReasons.push('주거 형태 적합');
  }

  // 고용 상태
  if (
    benefit.employmentTypes.includes('any') ||
    benefit.employmentTypes.length === 0 ||
    benefit.employmentTypes.includes(profile.employmentStatus)
  ) {
    score += 10;
    matchReasons.push('고용 상태 적합');
  }

  // 자취 여부 보너스 (주거 관련 혜택)
  if (profile.isIndependent && benefit.category === 'housing') {
    score += 5;
    matchReasons.push('자취 청년 우대');
  }

  // 인기도 보너스
  score += Math.min(benefit.bookmarkCount / 1000, 5);

  return { benefit, score: Math.max(0, score), matchReasons };
}

export function getRecommendedBenefits(
  benefits: Benefit[],
  profile: UserProfile,
  limit = 10
): ScoredBenefit[] {
  return benefits
    .map((b) => scoreBenefit(b, profile))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
