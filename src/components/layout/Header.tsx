'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { Search, Bookmark, Menu, X } from 'lucide-react';
import { benefits } from '@/data/benefits';
import { useBookmarkStore } from '@/store/bookmarkStore';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/benefits', label: '혜택 전체' },
  { href: '/category/housing', label: '주거' },
  { href: '/category/finance', label: '금융' },
  { href: '/category/job', label: '취업' },
  { href: '/diagnose', label: '맞춤 진단' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { bookmarks } = useBookmarkStore();

  useEffect(() => {
    if (!query.trim()) { setSuggestions([]); return; }
    const q = query.toLowerCase();
    const matched = benefits
      .filter((b) => b.title.toLowerCase().includes(q) || b.tags.some((t) => t.includes(q)))
      .slice(0, 6)
      .map((b) => b.title);
    setSuggestions([...new Set(matched)]);
  }, [query]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setSuggestions([]);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        {/* 로고 */}
        <Link href="/" className="flex-shrink-0 flex items-center gap-2">
          <span className="text-2xl">🏡</span>
          <span className="hidden font-extrabold text-gray-900 sm:block text-lg">
            청년혜택<span className="text-blue-600">모아</span>
          </span>
        </Link>

        {/* 검색바 */}
        <form onSubmit={handleSearch} className="relative flex-1 max-w-lg">
          <div className="relative flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-gray-400" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => setTimeout(() => setSuggestions([]), 150)}
              placeholder="혜택 이름, 키워드 검색..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-4 text-sm outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>
          {suggestions.length > 0 && (
            <ul className="absolute top-full left-0 right-0 mt-1 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg z-50">
              {suggestions.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onMouseDown={() => {
                      setQuery(s);
                      setSuggestions([]);
                      router.push(`/search?q=${encodeURIComponent(s)}`);
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50"
                  >
                    <Search className="h-3.5 w-3.5 text-gray-400" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </form>

        {/* 데스크톱 내비게이션 */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                pathname === l.href
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* 북마크 아이콘 */}
        <Link
          href="/bookmarks"
          className="relative flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
        >
          <Bookmark className="h-5 w-5" />
          {bookmarks.length > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
              {bookmarks.length > 9 ? '9+' : bookmarks.length}
            </span>
          )}
        </Link>

        {/* 모바일 햄버거 */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* 모바일 메뉴 */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 lg:hidden">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'block rounded-lg px-3 py-2.5 text-sm font-medium mt-1',
                pathname === l.href ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
