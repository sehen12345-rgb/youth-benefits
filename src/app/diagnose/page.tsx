'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useDiagnoseStore } from '@/store/diagnoseStore';
import { REGIONS, HousingType, EmploymentStatus } from '@/types/benefit';
import { cn } from '@/lib/utils';

const STEPS = ['나이', '지역', '소득', '고용 상태', '주거 형태'];

const housingOptions: { value: HousingType; label: string; emoji: string }[] = [
  { value: 'monthly_rent', label: '월세', emoji: '🏠' },
  { value: 'jeonse', label: '전세', emoji: '🏘️' },
  { value: 'dormitory', label: '기숙사·고시원·반지하', emoji: '🛏️' },
  { value: 'self_owned', label: '자가', emoji: '🏡' },
];

const employmentOptions: { value: EmploymentStatus; label: string; emoji: string; desc: string }[] = [
  { value: 'employed', label: '재직자', emoji: '👔', desc: '현재 직장에 다니고 있어요' },
  { value: 'unemployed', label: '미취업·구직 중', emoji: '🔍', desc: '일자리를 찾고 있어요' },
  { value: 'student', label: '재학생', emoji: '🎓', desc: '학교에 다니고 있어요' },
  { value: 'freelance', label: '프리랜서·자영업', emoji: '💻', desc: '독립적으로 일하고 있어요' },
];

const incomeLevels = [
  { value: 40, label: '40% 이하', desc: '기초·차상위 수준' },
  { value: 60, label: '41~60%', desc: '저소득 청년' },
  { value: 100, label: '61~100%', desc: '중간 소득' },
  { value: 150, label: '101~150%', desc: '중산층' },
  { value: 200, label: '150% 초과', desc: '비교적 여유로운 편' },
];

export default function DiagnosePage() {
  const router = useRouter();
  const { step, profile, setStep, updateProfile, reset } = useDiagnoseStore();
  const [age, setAge] = useState(profile.age?.toString() || '');

  function goNext() {
    if (step < STEPS.length - 1) setStep(step + 1);
    else {
      router.push('/diagnose/result');
    }
  }

  function goPrev() {
    if (step > 0) setStep(step - 1);
  }

  const canNext =
    (step === 0 && age !== '' && Number(age) >= 15 && Number(age) <= 65) ||
    (step === 1 && !!profile.region) ||
    (step === 2 && !!profile.incomeLevel) ||
    (step === 3 && !!profile.employmentStatus) ||
    (step === 4 && !!profile.housingType);

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-extrabold text-gray-900">맞춤 혜택 진단</h1>
        <p className="mt-1 text-gray-500">5단계 질문으로 딱 맞는 혜택을 찾아드려요</p>
      </div>

      {/* 진행 표시 */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {STEPS.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors',
                  i < step
                    ? 'bg-green-500 text-white'
                    : i === step
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-400'
                )}
              >
                {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </div>
              <span className={cn('text-xs hidden sm:block', i === step ? 'font-bold text-blue-600' : 'text-gray-400')}>
                {s}
              </span>
            </div>
          ))}
        </div>
        <div className="relative h-1.5 rounded-full bg-gray-100">
          <div
            className="absolute left-0 top-0 h-full rounded-full bg-blue-600 transition-all"
            style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
          />
        </div>
      </div>

      {/* 스텝 카드 */}
      <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
        {/* Step 0: 나이 */}
        {step === 0 && (
          <div>
            <StepHeader emoji="🎂" title="나이가 어떻게 되세요?" />
            <div className="mt-6 flex items-center justify-center gap-3">
              <input
                type="number"
                min={15}
                max={65}
                value={age}
                onChange={(e) => {
                  setAge(e.target.value);
                  updateProfile({ age: Number(e.target.value) });
                }}
                placeholder="나이 입력"
                className="w-32 rounded-2xl border-2 border-gray-200 px-4 py-3 text-center text-2xl font-bold outline-none focus:border-blue-400"
              />
              <span className="text-2xl font-bold text-gray-400">세</span>
            </div>
            <p className="mt-3 text-center text-sm text-gray-400">만 나이로 입력해 주세요 (15~65세)</p>
          </div>
        )}

        {/* Step 1: 지역 */}
        {step === 1 && (
          <div>
            <StepHeader emoji="📍" title="어디에 살고 계세요?" />
            <div className="mt-4 grid grid-cols-3 gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => updateProfile({ region: r })}
                  className={cn(
                    'rounded-xl border-2 px-2 py-2.5 text-sm font-medium transition-colors',
                    profile.region === r
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-100 bg-gray-50 text-gray-700 hover:border-gray-200'
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: 소득 */}
        {step === 2 && (
          <div>
            <StepHeader emoji="💰" title="가구 소득 수준은?" />
            <p className="mt-1 text-center text-xs text-gray-400">기준 중위소득 대비 어느 수준인가요?</p>
            <div className="mt-5 space-y-2">
              {incomeLevels.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateProfile({ incomeLevel: opt.value })}
                  className={cn(
                    'flex w-full items-center justify-between rounded-2xl border-2 px-5 py-3.5 text-left transition-colors',
                    profile.incomeLevel === opt.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-100 hover:border-gray-200'
                  )}
                >
                  <div>
                    <p className={cn('font-semibold', profile.incomeLevel === opt.value ? 'text-blue-700' : 'text-gray-800')}>
                      {opt.label}
                    </p>
                    <p className="text-xs text-gray-400">{opt.desc}</p>
                  </div>
                  {profile.incomeLevel === opt.value && (
                    <CheckCircle2 className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: 고용 상태 */}
        {step === 3 && (
          <div>
            <StepHeader emoji="💼" title="현재 상황은 어떤가요?" />
            <div className="mt-5 space-y-2">
              {employmentOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateProfile({ employmentStatus: opt.value })}
                  className={cn(
                    'flex w-full items-center gap-4 rounded-2xl border-2 px-5 py-3.5 text-left transition-colors',
                    profile.employmentStatus === opt.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-100 hover:border-gray-200'
                  )}
                >
                  <span className="text-2xl">{opt.emoji}</span>
                  <div>
                    <p className={cn('font-semibold', profile.employmentStatus === opt.value ? 'text-blue-700' : 'text-gray-800')}>
                      {opt.label}
                    </p>
                    <p className="text-xs text-gray-400">{opt.desc}</p>
                  </div>
                  {profile.employmentStatus === opt.value && (
                    <CheckCircle2 className="ml-auto h-5 w-5 text-blue-500 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: 주거 형태 */}
        {step === 4 && (
          <div>
            <StepHeader emoji="🏠" title="어떤 형태로 살고 있나요?" />
            <div className="mt-5 grid grid-cols-2 gap-3">
              {housingOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    updateProfile({ housingType: opt.value, isIndependent: true });
                  }}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-2xl border-2 px-4 py-5 text-center transition-colors',
                    profile.housingType === opt.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-100 hover:border-gray-200'
                  )}
                >
                  <span className="text-3xl">{opt.emoji}</span>
                  <span className={cn('text-sm font-semibold', profile.housingType === opt.value ? 'text-blue-700' : 'text-gray-700')}>
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 네비게이션 버튼 */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            onClick={goPrev}
            disabled={step === 0}
            className="flex items-center gap-1 rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 disabled:opacity-30 hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4" /> 이전
          </button>
          <button
            onClick={goNext}
            disabled={!canNext}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-blue-600 py-2.5 text-sm font-bold text-white disabled:opacity-40 hover:bg-blue-700 transition-colors"
          >
            {step === STEPS.length - 1 ? '결과 보기 🎉' : '다음'}
            {step < STEPS.length - 1 && <ArrowRight className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

function StepHeader({ emoji, title }: { emoji: string; title: string }) {
  return (
    <div className="text-center">
      <div className="mb-3 text-4xl">{emoji}</div>
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
    </div>
  );
}
