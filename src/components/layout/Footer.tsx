import Link from 'next/link';
import { CATEGORY_LABELS, CATEGORY_ICONS, BenefitCategory } from '@/types/benefit';

const categories = Object.keys(CATEGORY_LABELS) as BenefitCategory[];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🏡</span>
              <span className="font-extrabold text-gray-900 text-lg">
                청년혜택<span className="text-blue-600">모아</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              자취 청년을 위한<br />
              정부·지자체 혜택 한눈에 모아보기
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-700">분야별 혜택</h4>
            <ul className="space-y-1.5">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/category/${cat}`}
                    className="text-sm text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-1.5"
                  >
                    <span>{CATEGORY_ICONS[cat]}</span>
                    {CATEGORY_LABELS[cat]} 혜택
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-700">서비스</h4>
            <ul className="space-y-1.5">
              <li><Link href="/benefits" className="text-sm text-gray-500 hover:text-blue-600">전체 혜택 목록</Link></li>
              <li><Link href="/diagnose" className="text-sm text-gray-500 hover:text-blue-600">맞춤 혜택 진단</Link></li>
              <li><Link href="/bookmarks" className="text-sm text-gray-500 hover:text-blue-600">북마크</Link></li>
              <li><Link href="/search" className="text-sm text-gray-500 hover:text-blue-600">통합 검색</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-700">주요 외부 링크</h4>
            <ul className="space-y-1.5">
              {[
                { label: '복지로', href: 'https://www.bokjiro.go.kr' },
                { label: '정부24', href: 'https://www.gov.kr' },
                { label: '청년포털(청년정책)', href: 'https://www.youthcenter.go.kr' },
                { label: '워크넷', href: 'https://www.work.go.kr' },
                { label: '한국장학재단', href: 'https://www.kosaf.go.kr' },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    {l.label} →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 text-center">
          <p className="text-xs text-gray-400">
            본 서비스는 공공정보를 기반으로 제공되며, 실제 신청 시 해당 기관에서 최신 정보를 확인하세요.
          </p>
          <p className="mt-1 text-xs text-gray-400">© 2026 청년혜택모아. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
