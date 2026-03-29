import Link from 'next/link';
import { ArrowRight, Sparkles, Clock, TrendingUp } from 'lucide-react';
import { benefits, getDeadlineSoonBenefits, getPopularBenefits } from '@/data/benefits';
import { BenefitCard } from '@/components/benefit/BenefitCard';
import { CATEGORY_LABELS, CATEGORY_ICONS, BenefitCategory } from '@/types/benefit';

const categories = Object.entries(CATEGORY_LABELS) as [BenefitCategory, string][];

const categoryColors: Record<BenefitCategory, string> = {
  housing: 'from-blue-500 to-blue-600',
  finance: 'from-yellow-500 to-orange-500',
  job: 'from-purple-500 to-purple-600',
  culture: 'from-pink-500 to-rose-500',
  health: 'from-green-500 to-emerald-600',
  education: 'from-indigo-500 to-indigo-600',
  life: 'from-orange-400 to-red-500',
};

export default function HomePage() {
  const popular = getPopularBenefits(6);
  const deadlineSoon = getDeadlineSoonBenefits(4);
  const totalCount = benefits.length;

  return (
    <div className="space-y-12">
      {/* 히어로 배너 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-8 py-14 text-white shadow-xl">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white" />
          <div className="absolute -bottom-20 -left-10 h-60 w-60 rounded-full bg-white" />
        </div>
        <div className="relative max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            {totalCount}개의 청년 혜택 수록
          </div>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            자취 청년을 위한<br />
            <span className="text-yellow-300">혜택을 한눈에</span>
          </h1>
          <p className="mt-4 text-lg text-blue-100 leading-relaxed">
            흩어진 정부·지자체 혜택을 모아서<br className="hidden sm:block" />
            나에게 딱 맞는 혜택을 빠르게 찾아보세요.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/diagnose"
              className="flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-gray-900 shadow-lg transition-transform hover:scale-105 hover:bg-yellow-300"
            >
              <Sparkles className="h-4 w-4" />
              맞춤 혜택 진단받기
            </Link>
            <Link
              href="/benefits"
              className="flex items-center gap-2 rounded-full bg-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              전체 혜택 보기
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 카테고리 퀵 링크 */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">분야별 혜택</h2>
          <Link href="/benefits" className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700">
            전체보기 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map(([cat, label]) => (
            <Link
              key={cat}
              href={`/category/${cat}`}
              className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-4 shadow-sm border border-gray-100 transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${categoryColors[cat]} text-2xl shadow-sm group-hover:scale-110 transition-transform`}
              >
                {CATEGORY_ICONS[cat]}
              </div>
              <span className="text-xs font-semibold text-gray-700">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 인기 혜택 */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">인기 혜택 TOP 6</h2>
          </div>
          <Link href="/benefits?sort=popular" className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700">
            더보기 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((b) => (
            <BenefitCard key={b.id} benefit={b} />
          ))}
        </div>
      </section>

      {/* 마감 임박 */}
      {deadlineSoon.length > 0 && (
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-red-500" />
              <h2 className="text-xl font-bold text-gray-900">마감 임박 혜택</h2>
            </div>
            <Link href="/benefits?status=deadline_soon" className="flex items-center gap-1 text-sm font-medium text-red-500 hover:text-red-600">
              더보기 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {deadlineSoon.map((b) => (
              <BenefitCard key={b.id} benefit={b} />
            ))}
          </div>
        </section>
      )}

      {/* 맞춤 진단 CTA */}
      <section className="rounded-3xl bg-gradient-to-r from-indigo-50 to-blue-50 p-8 border border-blue-100">
        <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:gap-8">
          <div className="text-6xl mb-4 sm:mb-0">🎯</div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">내 조건에 딱 맞는 혜택은?</h2>
            <p className="mt-1 text-gray-500">
              나이, 지역, 소득, 주거 형태를 입력하면 맞춤 혜택을 추천해드려요.
            </p>
          </div>
          <Link
            href="/diagnose"
            className="mt-4 sm:mt-0 flex-shrink-0 flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-105 hover:bg-blue-700"
          >
            진단 시작하기
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
