'use client';
import Link from 'next/link';
import { MapPin, Users, Clock } from 'lucide-react';
import { Benefit } from '@/types/benefit';
import { CategoryBadge, BenefitTypeBadge } from '@/components/ui/BadgeTag';
import { BookmarkButton } from '@/components/ui/BookmarkButton';
import { getDeadlineLabel } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface BenefitCardProps {
  benefit: Benefit;
  compact?: boolean;
}

export function BenefitCard({ benefit, compact = false }: BenefitCardProps) {
  const deadline = getDeadlineLabel(benefit);
  const isClosed = !benefit.isAlwaysOpen && benefit.applicationEnd && deadline.text === '마감';

  return (
    <Link href={`/benefits/${benefit.id}`} className="block group h-full">
      <div
        className={cn(
          'relative flex h-full flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200',
          'hover:shadow-md hover:-translate-y-0.5',
          isClosed && 'opacity-60'
        )}
      >
        {/* 북마크 버튼 */}
        <div className="absolute right-3 top-3">
          <BookmarkButton benefitId={benefit.id} size="sm" />
        </div>

        {/* 뱃지 영역 */}
        <div className="mb-3 flex flex-wrap items-center gap-1.5 pr-8">
          <CategoryBadge category={benefit.category} />
          <BenefitTypeBadge type={benefit.benefitType} />
          {deadline.urgent && (
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600 animate-pulse">
              {deadline.text}
            </span>
          )}
        </div>

        {/* 제목 */}
        <h3 className={cn('font-bold text-gray-900 leading-snug group-hover:text-blue-600 transition-colors', compact ? 'text-sm' : 'text-base')}>
          {benefit.title}
        </h3>

        {/* 요약 */}
        {!compact && (
          <p className="mt-1.5 text-sm text-gray-500 line-clamp-2 flex-1">{benefit.summary}</p>
        )}

        {/* 하단 정보 */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <MapPin className="h-3 w-3" />
              <span>{benefit.region}</span>
              <span className="mx-1 text-gray-200">|</span>
              <Users className="h-3 w-3" />
              <span>{benefit.organization}</span>
            </div>
            <div className={cn('flex items-center gap-1 text-xs font-semibold', deadline.color)}>
              <Clock className="h-3 w-3" />
              <span>{deadline.text}</span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs text-gray-400">지원 내용</p>
            <p className="text-sm font-bold text-blue-600 leading-tight max-w-[120px] text-right line-clamp-1">
              {benefit.benefitAmountDesc.split('(')[0].trim()}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
