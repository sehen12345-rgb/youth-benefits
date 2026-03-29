'use client';
import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal } from 'lucide-react';
import { benefits } from '@/data/benefits';
import { BenefitCard } from '@/components/benefit/BenefitCard';
import { FilterSidebar } from '@/components/benefit/FilterSidebar';
import { useFilterStore } from '@/store/filterStore';
import { filterBenefits, sortBenefits } from '@/lib/utils';
import { Suspense, useState } from 'react';

const SORT_OPTIONS = [
  { value: 'popular', label: '인기순' },
  { value: 'latest', label: '최신순' },
  { value: 'deadline', label: '마감임박순' },
  { value: 'amount', label: '금액순' },
] as const;

function BenefitListContent() {
  const filter = useFilterStore();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    const f = filterBenefits(benefits, filter);
    return sortBenefits(f, filter.sortBy);
  }, [filter]);

  return (
    <div>
      {/* 상단 헤더 */}
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">전체 혜택</h1>
        <p className="mt-1 text-sm text-gray-500">총 {filtered.length}개의 혜택이 있어요</p>
      </div>

      <div className="flex gap-6">
        {/* 필터 사이드바 (데스크톱) */}
        <div className="hidden w-56 flex-shrink-0 lg:block">
          <div className="sticky top-20 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <FilterSidebar />
          </div>
        </div>

        {/* 메인 콘텐츠 */}
        <div className="flex-1 min-w-0">
          {/* 정렬 + 모바일 필터 버튼 */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" /> 필터
            </button>
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-sm text-gray-500 hidden sm:block">정렬:</span>
              <div className="flex rounded-xl border border-gray-200 bg-white overflow-hidden">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => filter.setSortBy(opt.value)}
                    className={`px-3 py-2 text-xs font-medium transition-colors ${
                      filter.sortBy === opt.value
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 혜택 카드 그리드 */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-20 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-lg font-semibold text-gray-700">조건에 맞는 혜택이 없어요</p>
              <p className="mt-1 text-sm text-gray-400">필터를 조정해 보세요</p>
              <button
                onClick={filter.reset}
                className="mt-4 rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                필터 초기화
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((b) => (
                <BenefitCard key={b.id} benefit={b} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 모바일 필터 오버레이 */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">필터</h2>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200"
              >
                적용
              </button>
            </div>
            <FilterSidebar />
          </div>
        </div>
      )}
    </div>
  );
}

export default function BenefitsPage() {
  return (
    <Suspense>
      <BenefitListContent />
    </Suspense>
  );
}
