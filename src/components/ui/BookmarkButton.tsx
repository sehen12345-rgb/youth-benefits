'use client';
import { Bookmark } from 'lucide-react';
import { useBookmarkStore } from '@/store/bookmarkStore';
import { cn } from '@/lib/utils';

interface BookmarkButtonProps {
  benefitId: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function BookmarkButton({ benefitId, size = 'md', className }: BookmarkButtonProps) {
  const { toggle, isBookmarked } = useBookmarkStore();
  const saved = isBookmarked(benefitId);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(benefitId);
      }}
      aria-label={saved ? '북마크 해제' : '북마크 저장'}
      className={cn(
        'flex items-center justify-center rounded-full transition-colors',
        saved ? 'text-yellow-500 hover:text-yellow-600' : 'text-gray-400 hover:text-gray-600',
        size === 'sm' ? 'h-7 w-7' : 'h-9 w-9',
        className
      )}
    >
      <Bookmark
        className={cn(size === 'sm' ? 'h-4 w-4' : 'h-5 w-5', saved && 'fill-yellow-500')}
      />
    </button>
  );
}
