'use client';
import Link from 'next/link';
import { Bookmark, ArrowRight } from 'lucide-react';
import { useBookmarkStore } from '@/store/bookmarkStore';
import { benefits } from '@/data/benefits';
import { BenefitCard } from '@/components/benefit/BenefitCard';

export default function BookmarksPage() {
  const { bookmarks } = useBookmarkStore();
  const saved = benefits.filter((b) => bookmarks.includes(b.id));

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <Bookmark className="h-6 w-6 fill-yellow-400 text-yellow-400" />
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">북마크한 혜택</h1>
          <p className="text-sm text-gray-500">{saved.length}개의 혜택을 저장했어요</p>
        </div>
      </div>

      {saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-20 text-center">
          <div className="text-6xl mb-4">🔖</div>
          <p className="text-lg font-semibold text-gray-700">아직 저장한 혜택이 없어요</p>
          <p className="mt-1 text-sm text-gray-400">카드의 북마크 버튼을 눌러 관심 혜택을 저장해보세요</p>
          <Link
            href="/benefits"
            className="mt-5 flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            혜택 둘러보기 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((b) => (
            <BenefitCard key={b.id} benefit={b} />
          ))}
        </div>
      )}
    </div>
  );
}
