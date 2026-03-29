'use client';
import { useFilterStore } from '@/store/filterStore';
import {
  CATEGORY_LABELS, CATEGORY_ICONS, REGIONS,
  BenefitCategory, HousingType, EmploymentStatus,
} from '@/types/benefit';
import { RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = Object.keys(CATEGORY_LABELS) as BenefitCategory[];

const housingOptions: { value: HousingType; label: string }[] = [
  { value: 'monthly_rent', label: '월세' },
  { value: 'jeonse', label: '전세' },
  { value: 'dormitory', label: '기숙사·고시원' },
  { value: 'self_owned', label: '자가' },
];

const employmentOptions: { value: EmploymentStatus; label: string }[] = [
  { value: 'employed', label: '재직자' },
  { value: 'unemployed', label: '미취업' },
  { value: 'student', label: '재학생' },
  { value: 'freelance', label: '프리랜서' },
];

const statusOptions = [
  { value: 'all', label: '전체' },
  { value: 'open', label: '접수 중' },
  { value: 'deadline_soon', label: '마감 임박' },
  { value: 'always_open', label: '상시 모집' },
] as const;

export function FilterSidebar() {
  const filter = useFilterStore();

  function toggleCategory(cat: BenefitCategory) {
    const next = filter.categories.includes(cat)
      ? filter.categories.filter((c) => c !== cat)
      : [...filter.categories, cat];
    filter.setCategories(next);
  }

  function toggleHousing(h: HousingType) {
    const next = filter.housingTypes.includes(h)
      ? filter.housingTypes.filter((x) => x !== h)
      : [...filter.housingTypes, h];
    filter.setHousingTypes(next);
  }

  function toggleEmployment(e: EmploymentStatus) {
    const next = filter.employmentTypes.includes(e)
      ? filter.employmentTypes.filter((x) => x !== e)
      : [...filter.employmentTypes, e];
    filter.setEmploymentTypes(next);
  }

  const activeCount =
    filter.categories.length +
    (filter.region !== '전국' ? 1 : 0) +
    (filter.status !== 'all' ? 1 : 0) +
    filter.housingTypes.length +
    filter.employmentTypes.length;

  return (
    <aside className="w-full space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900">
          필터
          {activeCount > 0 && (
            <span className="ml-2 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">{activeCount}</span>
          )}
        </h2>
        {activeCount > 0 && (
          <button
            onClick={filter.reset}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500"
          >
            <RotateCcw className="h-3 w-3" /> 초기화
          </button>
        )}
      </div>

      {/* 분야 */}
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">분야</p>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={cn(
                'flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                filter.categories.includes(cat)
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              )}
            >
              {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* 신청 상태 */}
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">신청 상태</p>
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => filter.setStatus(opt.value)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                filter.status === opt.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 지역 */}
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">지역</p>
        <select
          value={filter.region}
          onChange={(e) => filter.setRegion(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* 나이 범위 */}
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">
          나이 범위 <span className="font-normal text-gray-400">({filter.minAge}~{filter.maxAge}세)</span>
        </p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={15}
            max={filter.maxAge}
            value={filter.minAge}
            onChange={(e) => filter.setAgeRange(Number(e.target.value), filter.maxAge)}
            className="w-20 rounded-xl border border-gray-200 px-3 py-2 text-sm text-center outline-none focus:border-blue-400"
          />
          <span className="text-gray-400">~</span>
          <input
            type="number"
            min={filter.minAge}
            max={65}
            value={filter.maxAge}
            onChange={(e) => filter.setAgeRange(filter.minAge, Number(e.target.value))}
            className="w-20 rounded-xl border border-gray-200 px-3 py-2 text-sm text-center outline-none focus:border-blue-400"
          />
          <span className="text-sm text-gray-500">세</span>
        </div>
      </div>

      {/* 소득 기준 */}
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">
          중위소득 기준 <span className="font-normal text-gray-400">({filter.incomeLimit >= 200 ? '제한없음' : `${filter.incomeLimit}% 이하`})</span>
        </p>
        <input
          type="range"
          min={40}
          max={200}
          step={10}
          value={filter.incomeLimit}
          onChange={(e) => filter.setIncomeLimit(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="mt-1 flex justify-between text-xs text-gray-400">
          <span>40%</span><span>100%</span><span>200%↑</span>
        </div>
      </div>

      {/* 주거 형태 */}
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">주거 형태</p>
        <div className="flex flex-wrap gap-2">
          {housingOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => toggleHousing(opt.value)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                filter.housingTypes.includes(opt.value)
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 고용 상태 */}
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-700">고용 상태</p>
        <div className="flex flex-wrap gap-2">
          {employmentOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => toggleEmployment(opt.value)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                filter.employmentTypes.includes(opt.value)
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
