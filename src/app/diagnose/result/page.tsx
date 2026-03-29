'use client';
import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, RotateCcw, Trophy } from 'lucide-react';
import { useDiagnoseStore } from '@/store/diagnoseStore';
import { benefits } from '@/data/benefits';
import { getRecommendedBenefits } from '@/lib/diagnose';
import { BenefitCard } from '@/components/benefit/BenefitCard';
import { CATEGORY_LABELS, CATEGORY_ICONS } from '@/types/benefit';
import { UserProfile } from '@/types/benefit';

const EMPLOYMENT_LABELS: Record<string, string> = {
  employed: '재직자',
  unemployed: '미취업',
  student: '재학생',
  freelance: '프리랜서',
};

const HOUSING_LABELS: Record<string, string> = {
  monthly_rent: '월세',
  jeonse: '전세',
  dormitory: '기숙사·고시원',
  self_owned: '자가',
};

export default function DiagnoseResultPage() {
  const router = useRouter();
  const { profile, reset } = useDiagnoseStore();

  useEffect(() => {
    if (!profile.age || !profile.region) {
      router.replace('/diagnose');
    }
  }, [profile, router]);

  const recommended = useMemo(() => {
    if (!profile.age) return [];
    return getRecommendedBenefits(benefits, profile as UserProfile, 12);
  }, [profile]);

  if (!profile.age) return null;

  const categoryCount = recommended.reduce<Record<string, number>>((acc, { benefit }) => {
    acc[benefit.category] = (acc[benefit.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/diagnose"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-800"
      >
        <ArrowLeft className="h-4 w-4" /> 다시 진단하기
      </Link>

      {/* 결과 요약 헤더 */}
      <div className="mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl">
        <div className="flex items-start gap-4">
          <Trophy className="h-10 w-10 flex-shrink-0 text-yellow-300" />
          <div>
            <h1 className="text-2xl font-extrabold">
              {profile.region} {profile.age}세 청년을 위한 혜택
            </h1>
            <p className="mt-1 text-blue-100">
              {recommended.length}개의 혜택을 찾았어요!
            </p>
          </div>
        </div>

        {/* 프로필 요약 */}
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { label: `나이 ${profile.age}세` },
            { label: profile.region || '' },
            { label: `중위소득 ${profile.incomeLevel}% 이하` },
            { label: EMPLOYMENT_LABELS[profile.employmentStatus || ''] },
            { label: HOUSING_LABELS[profile.housingType || ''] },
          ].map((chip) =>
            chip.label ? (
              <span key={chip.label} className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm">
                {chip.label}
              </span>
            ) : null
          )}
        </div>
      </div>

      {/* 분야별 요약 */}
      {Object.keys(categoryCount).length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {Object.entries(categoryCount).map(([cat, count]) => (
            <span key={cat} className="flex items-center gap-1 rounded-full bg-white border border-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm">
              {CATEGORY_ICONS[cat as keyof typeof CATEGORY_ICONS]}
              {CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS]} ({count}개)
            </span>
          ))}
        </div>
      )}

      {/* 결과 카드 */}
      {recommended.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
          <div className="text-5xl mb-4">😢</div>
          <p className="text-lg font-semibold text-gray-700">조건에 맞는 혜택이 없어요</p>
          <p className="mt-1 text-sm text-gray-400">조건을 바꿔 다시 진단해보세요</p>
          <button
            onClick={() => { reset(); router.push('/diagnose'); }}
            className="mt-4 flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            <RotateCcw className="h-4 w-4" /> 다시 진단
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recommended.map(({ benefit, matchReasons }) => (
            <div key={benefit.id} className="relative">
              <BenefitCard benefit={benefit} />
              {matchReasons.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1 px-1">
                  {matchReasons.slice(0, 2).map((r) => (
                    <span key={r} className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-700">
                      ✓ {r}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 하단 버튼 */}
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button
          onClick={() => { reset(); router.push('/diagnose'); }}
          className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          <RotateCcw className="h-4 w-4" /> 조건 변경해서 다시 진단
        </button>
        <Link
          href="/benefits"
          className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
        >
          전체 혜택 보러가기
        </Link>
      </div>
    </div>
  );
}
