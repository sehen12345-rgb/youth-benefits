import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Benefit, FilterState } from '@/types/benefit';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAmount(amount: number): string {
  if (amount >= 10000) return `${(amount / 10000).toFixed(0)}억원`;
  if (amount >= 1000) return `${(amount / 1000).toFixed(0)}천만원`;
  return `${amount}만원`;
}

export function getDaysUntilDeadline(dateStr: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const end = new Date(dateStr);
  end.setHours(0, 0, 0, 0);
  return Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDeadlineLabel(benefit: Benefit): {
  text: string;
  urgent: boolean;
  color: string;
} {
  if (benefit.isAlwaysOpen) return { text: '상시 모집', urgent: false, color: 'text-emerald-600' };
  if (!benefit.applicationEnd) return { text: '기간 미정', urgent: false, color: 'text-gray-500' };

  const days = getDaysUntilDeadline(benefit.applicationEnd);
  if (days < 0) return { text: '마감', urgent: false, color: 'text-gray-400' };
  if (days === 0) return { text: 'D-Day', urgent: true, color: 'text-red-600' };
  if (days <= 7) return { text: `D-${days}`, urgent: true, color: 'text-red-500' };
  if (days <= 30) return { text: `D-${days}`, urgent: false, color: 'text-orange-500' };
  return { text: `D-${days}`, urgent: false, color: 'text-gray-500' };
}

export function filterBenefits(benefits: Benefit[], filter: Partial<FilterState>): Benefit[] {
  return benefits.filter((b) => {
    if (filter.categories && filter.categories.length > 0) {
      if (!filter.categories.includes(b.category)) return false;
    }
    if (filter.region && filter.region !== '전국') {
      if (b.region !== '전국' && b.region !== filter.region) return false;
    }
    if (filter.minAge !== undefined && filter.maxAge !== undefined) {
      if (b.maxAge < filter.minAge || b.minAge > filter.maxAge) return false;
    }
    if (filter.incomeLimit && filter.incomeLimit < 200) {
      if (b.incomeLimit && b.incomeLimit < filter.incomeLimit) return false;
    }
    if (filter.status === 'open') {
      if (!b.isAlwaysOpen && b.applicationEnd) {
        const days = getDaysUntilDeadline(b.applicationEnd);
        if (days < 0) return false;
      }
    }
    if (filter.status === 'deadline_soon') {
      if (b.isAlwaysOpen) return false;
      if (!b.applicationEnd) return false;
      const days = getDaysUntilDeadline(b.applicationEnd);
      if (days < 0 || days > 30) return false;
    }
    if (filter.status === 'always_open') {
      if (!b.isAlwaysOpen) return false;
    }
    return true;
  });
}

export function sortBenefits(benefits: Benefit[], sortBy: FilterState['sortBy']): Benefit[] {
  const sorted = [...benefits];
  switch (sortBy) {
    case 'latest':
      return sorted.sort((a, b) => (b.applicationStart || '').localeCompare(a.applicationStart || ''));
    case 'deadline':
      return sorted.sort((a, b) => {
        if (a.isAlwaysOpen && b.isAlwaysOpen) return 0;
        if (a.isAlwaysOpen) return 1;
        if (b.isAlwaysOpen) return -1;
        if (!a.applicationEnd) return 1;
        if (!b.applicationEnd) return -1;
        return new Date(a.applicationEnd).getTime() - new Date(b.applicationEnd).getTime();
      });
    case 'popular':
      return sorted.sort((a, b) => b.bookmarkCount - a.bookmarkCount);
    case 'amount':
      return sorted.sort((a, b) => (b.benefitAmount || 0) - (a.benefitAmount || 0));
    default:
      return sorted;
  }
}

export function searchBenefits(benefits: Benefit[], query: string): Benefit[] {
  const q = query.toLowerCase().trim();
  if (!q) return benefits;
  return benefits.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.summary.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q) ||
      b.organization.toLowerCase().includes(q) ||
      b.tags.some((t) => t.toLowerCase().includes(q))
  );
}
