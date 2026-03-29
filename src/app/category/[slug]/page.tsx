import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { benefits } from '@/data/benefits';
import { BenefitCard } from '@/components/benefit/BenefitCard';
import {
  BenefitCategory, CATEGORY_LABELS, CATEGORY_ICONS,
} from '@/types/benefit';
import { sortBenefits } from '@/lib/utils';

const categoryDescriptions: Record<BenefitCategory, string> = {
  housing: '월세 지원, 전세 대출, 공공임대 등 자취 청년의 주거 안정을 위한 혜택을 모았어요.',
  finance: '적금, 대출, 이자 지원 등 청년의 자산 형성과 금융 생활을 돕는 혜택이에요.',
  job: '취업 지원금, 직업 훈련, 창업 자금 등 일자리를 찾거나 키우는 데 도움이 되는 혜택이에요.',
  culture: '공연, 전시, 스포츠, 여행 등 문화생활을 즐기는 데 쓸 수 있는 혜택이에요.',
  health: '심리 상담, 의료비 지원, 건강검진 등 몸과 마음 건강을 지키는 혜택이에요.',
  education: '장학금, 학자금 대출, 직업 훈련비 등 배움을 이어가는 데 필요한 혜택이에요.',
  life: '교통비, 식비, 통신비, 공과금 등 일상 생활비를 아끼는 데 도움되는 혜택이에요.',
};

const VALID_CATEGORIES = Object.keys(CATEGORY_LABELS) as BenefitCategory[];

export function generateStaticParams() {
  return VALID_CATEGORIES.map((slug) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  if (!VALID_CATEGORIES.includes(slug as BenefitCategory)) notFound();
  const category = slug as BenefitCategory;

  const categoryBenefits = sortBenefits(
    benefits.filter((b) => b.category === category),
    'popular'
  );

  return (
    <div>
      <Link
        href="/benefits"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-800"
      >
        <ArrowLeft className="h-4 w-4" /> 전체 혜택
      </Link>

      {/* 카테고리 헤더 */}
      <div className="mb-8 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 p-8 border border-blue-100">
        <div className="text-5xl mb-3">{CATEGORY_ICONS[category]}</div>
        <h1 className="text-2xl font-extrabold text-gray-900">
          {CATEGORY_LABELS[category]} 혜택
        </h1>
        <p className="mt-2 text-gray-600 leading-relaxed">{categoryDescriptions[category]}</p>
        <p className="mt-3 text-sm font-semibold text-blue-600">
          총 {categoryBenefits.length}개의 혜택
        </p>
      </div>

      {/* 혜택 카드 그리드 */}
      {categoryBenefits.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-gray-500">해당 분야의 혜택이 없어요</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryBenefits.map((b) => (
            <BenefitCard key={b.id} benefit={b} />
          ))}
        </div>
      )}

      {/* 다른 분야 바로가기 */}
      <div className="mt-10 rounded-2xl bg-white border border-gray-100 p-6 shadow-sm">
        <h2 className="mb-4 font-bold text-gray-900">다른 분야 혜택도 확인해보세요</h2>
        <div className="flex flex-wrap gap-2">
          {VALID_CATEGORIES.filter((c) => c !== category).map((c) => (
            <Link
              key={c}
              href={`/category/${c}`}
              className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700 hover:border-blue-400 hover:text-blue-600 transition-colors"
            >
              {CATEGORY_ICONS[c]} {CATEGORY_LABELS[c]}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
