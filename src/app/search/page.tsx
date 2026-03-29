'use client';
import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { benefits } from '@/data/benefits';
import { searchBenefits, sortBenefits } from '@/lib/utils';
import { BenefitCard } from '@/components/benefit/BenefitCard';

const POPULAR_KEYWORDS = ['월세', '취업', '장학금', '대출', '의료', '청년도약계좌', '교통비', '내일채움'];

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const results = searchBenefits(benefits, query);
  const sorted = sortBenefits(results, 'popular');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  function handleKeyword(kw: string) {
    setQuery(kw);
    router.push(`/search?q=${encodeURIComponent(kw)}`);
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-gray-900">통합 검색</h1>

      {/* 검색 입력 */}
      <form onSubmit={handleSubmit} className="relative mb-4">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="혜택 이름, 키워드를 입력하세요"
          className="w-full rounded-2xl border border-gray-200 bg-white py-3.5 pl-12 pr-12 text-sm shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        />
        {query && (
          <button
            type="button"
            onClick={() => { setQuery(''); router.push('/search'); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {/* 인기 검색어 */}
      {!query && (
        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold text-gray-600">인기 검색어</p>
          <div className="flex flex-wrap gap-2">
            {POPULAR_KEYWORDS.map((kw) => (
              <button
                key={kw}
                onClick={() => handleKeyword(kw)}
                className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                {kw}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 검색 결과 */}
      {query && (
        <div>
          <p className="mb-4 text-sm text-gray-500">
            <span className="font-semibold text-gray-800">&ldquo;{query}&rdquo;</span> 검색 결과{' '}
            <span className="font-bold text-blue-600">{sorted.length}개</span>
          </p>
          {sorted.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-20 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-lg font-semibold text-gray-700">검색 결과가 없어요</p>
              <p className="mt-1 text-sm text-gray-400">다른 키워드로 검색해보세요</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {POPULAR_KEYWORDS.slice(0, 4).map((kw) => (
                  <button
                    key={kw}
                    onClick={() => handleKeyword(kw)}
                    className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-100"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sorted.map((b) => (
                <BenefitCard key={b.id} benefit={b} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* 검색어 없을 때 전체 혜택 미리보기 */}
      {!query && (
        <div>
          <p className="mb-4 text-sm font-semibold text-gray-600">전체 혜택 ({benefits.length}개)</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sortBenefits(benefits, 'popular').slice(0, 9).map((b) => (
              <BenefitCard key={b.id} benefit={b} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}
