import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, MapPin, Building2, ExternalLink,
  CheckCircle2, FileText, ClipboardList, Clock,
} from 'lucide-react';
import { benefits, getBenefitById, getRelatedBenefits } from '@/data/benefits';
import { CategoryBadge, BenefitTypeBadge } from '@/components/ui/BadgeTag';
import { BookmarkButton } from '@/components/ui/BookmarkButton';
import { BenefitCard } from '@/components/benefit/BenefitCard';
import { getDeadlineLabel, formatAmount } from '@/lib/utils';

export function generateStaticParams() {
  return benefits.map((b) => ({ id: b.id }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function BenefitDetailPage({ params }: Props) {
  const { id } = await params;
  const benefit = getBenefitById(id);
  if (!benefit) notFound();

  const related = getRelatedBenefits(benefit);
  const deadline = getDeadlineLabel(benefit);

  return (
    <div className="mx-auto max-w-3xl">
      {/* 뒤로가기 */}
      <Link
        href="/benefits"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-800"
      >
        <ArrowLeft className="h-4 w-4" /> 혜택 목록으로
      </Link>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
        {/* 뱃지 영역 */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <CategoryBadge category={benefit.category} size="md" />
          <BenefitTypeBadge type={benefit.benefitType} />
          {deadline.urgent && (
            <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-600 animate-pulse">
              {deadline.text}
            </span>
          )}
        </div>

        {/* 제목 + 북마크 */}
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-extrabold leading-snug text-gray-900">{benefit.title}</h1>
          <BookmarkButton benefitId={benefit.id} size="md" className="flex-shrink-0 mt-1" />
        </div>

        <p className="mt-2 text-base text-gray-500 leading-relaxed">{benefit.summary}</p>

        {/* 기본 정보 그리드 */}
        <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-gray-50 p-4 sm:grid-cols-4">
          <InfoItem icon={<Building2 className="h-4 w-4" />} label="주관기관" value={benefit.organization} />
          <InfoItem icon={<MapPin className="h-4 w-4" />} label="지역" value={benefit.region + (benefit.regionDetail ? ` ${benefit.regionDetail}` : '')} />
          <InfoItem
            icon={<Clock className="h-4 w-4" />}
            label="신청기간"
            value={benefit.isAlwaysOpen ? '상시 모집' : benefit.applicationEnd ? `~${benefit.applicationEnd}` : '미정'}
            valueClassName={deadline.color}
          />
          <InfoItem
            icon={<span className="text-sm">💰</span>}
            label="지원 내용"
            value={benefit.benefitAmountDesc}
          />
        </div>

        {/* 자격 조건 */}
        <Section title="신청 자격">
          <div className="flex flex-wrap gap-2">
            <Chip label={`나이: ${benefit.minAge}~${benefit.maxAge}세`} />
            {benefit.incomeLimit && <Chip label={`중위소득 ${benefit.incomeLimit}% 이하`} />}
            {benefit.housingTypes.length > 0 && benefit.housingTypes[0] !== 'any' && (
              <Chip label={`주거: ${benefit.housingTypes.join('·')}`} />
            )}
            {benefit.employmentTypes.length > 0 && benefit.employmentTypes[0] !== 'any' && (
              <Chip label={`고용: ${benefit.employmentTypes.join('·')}`} />
            )}
          </div>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
        </Section>

        {/* 필요 서류 */}
        {benefit.requiredDocuments.length > 0 && (
          <Section title="필요 서류" icon={<FileText className="h-5 w-5 text-indigo-500" />}>
            <ul className="space-y-1.5">
              {benefit.requiredDocuments.map((doc, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-green-500" />
                  {doc}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* 신청 방법 */}
        {benefit.applicationSteps.length > 0 && (
          <Section title="신청 방법" icon={<ClipboardList className="h-5 w-5 text-blue-500" />}>
            <ol className="space-y-2">
              {benefit.applicationSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Section>
        )}

        {/* 신청 버튼 */}
        <div className="mt-8">
          <a
            href={benefit.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 text-base font-bold text-white shadow-md transition-transform hover:scale-[1.01] hover:bg-blue-700"
          >
            신청 페이지로 이동
            <ExternalLink className="h-4 w-4" />
          </a>
          <p className="mt-2 text-center text-xs text-gray-400">
            실제 신청은 해당 기관 공식 웹사이트에서 진행됩니다.
          </p>
        </div>
      </div>

      {/* 관련 혜택 */}
      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-bold text-gray-900">비슷한 혜택</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((b) => (
              <BenefitCard key={b.id} benefit={b} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({
  icon, label, value, valueClassName = '',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-center gap-1 text-xs text-gray-400">
        {icon} {label}
      </div>
      <p className={`text-sm font-semibold text-gray-800 leading-tight ${valueClassName}`}>{value}</p>
    </div>
  );
}

function Section({
  title, icon, children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-6 border-t border-gray-100 pt-5">
      <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-gray-900">
        {icon}
        {title}
      </h2>
      {children}
    </div>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
      {label}
    </span>
  );
}
