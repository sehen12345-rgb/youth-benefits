'use client';
import { cn } from '@/lib/utils';
import { BenefitCategory, BenefitType, CATEGORY_LABELS, BENEFIT_TYPE_LABELS, CATEGORY_ICONS } from '@/types/benefit';

const categoryColors: Record<BenefitCategory, string> = {
  housing: 'bg-blue-100 text-blue-700',
  finance: 'bg-yellow-100 text-yellow-700',
  job: 'bg-purple-100 text-purple-700',
  culture: 'bg-pink-100 text-pink-700',
  health: 'bg-green-100 text-green-700',
  education: 'bg-indigo-100 text-indigo-700',
  life: 'bg-orange-100 text-orange-700',
};

const benefitTypeColors: Record<BenefitType, string> = {
  subsidy: 'bg-red-50 text-red-600',
  loan: 'bg-cyan-50 text-cyan-600',
  discount: 'bg-teal-50 text-teal-600',
  service: 'bg-slate-100 text-slate-600',
  education: 'bg-violet-50 text-violet-600',
};

interface CategoryBadgeProps {
  category: BenefitCategory;
  size?: 'sm' | 'md';
}

export function CategoryBadge({ category, size = 'sm' }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium',
        categoryColors[category],
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      )}
    >
      <span>{CATEGORY_ICONS[category]}</span>
      {CATEGORY_LABELS[category]}
    </span>
  );
}

interface BenefitTypeBadgeProps {
  type: BenefitType;
}

export function BenefitTypeBadge({ type }: BenefitTypeBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        benefitTypeColors[type]
      )}
    >
      {BENEFIT_TYPE_LABELS[type]}
    </span>
  );
}
