import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Minus, Phone, Plus, Copy, Check } from 'lucide-react';
import { SafeImage } from './components/SafeImage';

// ============================================================================
// [공방 설정 영역] 아래 CONFIG 객체의 값만 수정하면 전체 화면에 바로 반영됩니다.
// ============================================================================
export const CONFIG = {
  workshopName: '따뜻한 공방',
  phone: '010-0000-0000',
  // [입력 필요: 카카오톡 오픈채팅 URL] 예: 'https://open.kakao.com/o/example'
  kakaoUrl: '#',
  address: '예시시 예시동 12 (예시)',
  // [입력 필요: 실제 공방 운영시간, 기본값: 화–일 10:00 ~ 19:00 (매주 월요일 휴무)]
  hours: '화–일 10:00 ~ 19:00 (매주 월요일 휴무)',
  hero: {
    image:
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1000&q=80',
    alt: '따뜻한 분위기의 수공예 공방 작업 공간 대표 사진',
    title: '손끝에서 피어나는 나만의 작은 물건',
    subtitle: '처음 오시는 분도 편안하게 즐길 수 있는 소규모 원데이 공방입니다.',
  },
  classes: [
    {
      id: 'leather-wallet',
      name: '가죽 카드지갑 만들기',
      duration: '소요시간 90분',
      price: 35000,
      image: '/assets/aistudio/im1_031210ad.png',
      alt: '가죽 공예 도구와 수제 가죽 지갑 예시 사진',
    },
    {
      id: 'wood-tray',
      name: '원목 트레이 만들기',
      duration: '소요시간 120분',
      price: 45000,
      image: '/assets/aistudio/im2_b92b3c1d.png',
      alt: '원목 작업과 목공 도구 예시 사진',
    },
    {
      id: 'candle-holder',
      name: '향기 캔들 홀더 만들기',
      duration: '소요시간 60분',
      price: 30000,
      image: '/assets/aistudio/im3_3b3b0b51.png',
      alt: '따뜻한 캔들과 홀더가 놓인 공방 분위기 예시 사진',
    },
  ],
} as const;

type ClassItem = (typeof CONFIG.classes)[number];

const MIN_PEOPLE = 1;
const MAX_PEOPLE = 10;

export default function App() {
  const [selectedClassId, setSelectedClassId] = useState<ClassItem['id']>(
    CONFIG.classes[0].id
  );
  const [peopleCount, setPeopleCount] = useState<number>(1);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [showCopyFallback, setShowCopyFallback] = useState<boolean>(false);

  const classesSectionRef = useRef<HTMLElement | null>(null);
  const calculatorSectionRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const selectedClass =
    CONFIG.classes.find((item) => item.id === selectedClassId) ??
    CONFIG.classes[0];

  const totalPrice = selectedClass.price * peopleCount;
  const formattedTotalPrice = totalPrice.toLocaleString('ko-KR');

  const quoteText = `[${CONFIG.workshopName} 체험 문의] 클래스: ${selectedClass.name} / 인원: ${peopleCount}명 / 예상 금액: ${formattedTotalPrice}원 (예시)`;

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;

    let ogUrlMeta = document.querySelector('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', currentUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = (targetRef: React.RefObject<HTMLElement | null>) => {
    targetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectClassFromCard = (classId: ClassItem['id']) => {
    setSelectedClassId(classId);
    scrollToSection(calculatorSectionRef);
  };

  const handleDecrementPeople = () => {
    setPeopleCount((prev) => Math.max(MIN_PEOPLE, prev - 1));
  };

  const handleIncrementPeople = () => {
    setPeopleCount((prev) => Math.min(MAX_PEOPLE, prev + 1));
  };

  const handleCopyQuote = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(quoteText);
      setShowCopyFallback(false);
      setShowToast(true);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setShowToast(false);
      }, 2000);
    } catch {
      setShowToast(false);
      setShowCopyFallback(true);
    }
  };

  const isKakaoConfigured = CONFIG.kakaoUrl !== '#';

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#3B2A1E]">
      {/* 상단 고정 헤더 */}
      <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#EAE0D5]">
        <div className="max-w-md mx-auto h-14 px-4 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-bold tracking-tight text-[#09f2b1] whitespace-nowrap shrink-0"
          >
            {CONFIG.workshopName}
          </a>

          <nav aria-label="섹션 이동" className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToSection(classesSectionRef)}
              className="min-h-[44px] px-2.5 text-sm font-medium text-[#6E5645] hover:text-[#3B2A1E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              클래스 보기
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(calculatorSectionRef)}
              className="min-h-[44px] px-2.5 text-[14px] font-bold italic underline text-[#e31db1] hover:text-[#3B2A1E] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              체험비 계산
            </button>
          </nav>
        </div>
      </header>

      {/* 모바일 세로 화면 기준 중앙 정렬 본문 */}
      <main id="top" className="max-w-md mx-auto px-4 pt-5">
        {/* 2. 히어로 섹션 */}
        <section aria-label="공방 소개" className="pb-10">
          <SafeImage
            src={CONFIG.hero.image}
            alt={CONFIG.hero.alt}
            priority
          />
          <div className="mt-5">
            <h1 className="text-[1.625rem] leading-snug font-bold text-[#3B2A1E] tracking-tight [text-wrap:balance]">
              {CONFIG.hero.title}
            </h1>
            <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[#6E5645]">
              {CONFIG.hero.subtitle}
            </p>
          </div>
        </section>

        {/* 3. 대표 체험 클래스 3종 섹션 */}
        <section
          id="classes"
          ref={classesSectionRef}
          aria-labelledby="classes-heading"
          className="scroll-mt-20 pb-12"
        >
          <div className="mb-4">
            <h2
              id="classes-heading"
              className="text-xl font-bold text-[#3B2A1E] tracking-tight"
            >
              대표 체험 클래스
            </h2>
          </div>

          <div className="space-y-5">
            {CONFIG.classes.map((item) => (
              <article
                key={item.id}
                className="bg-[#FFFDF9] border border-[#EAE0D5] rounded-2xl shadow-sm p-4"
              >
                <SafeImage src={item.image} alt={item.alt} />

                <div className="mt-3.5">
                  <h3 className="text-lg font-bold text-[#3B2A1E]">
                    {item.name}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-2 text-sm text-[#6E5645] tabular-nums">
                    <span>{item.duration}</span>
                    <span aria-hidden="true" className="text-[#8C7362]">
                      ·
                    </span>
                    <span className="font-semibold text-[#3B2A1E]">
                      {item.price.toLocaleString('ko-KR')}원 (예시)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectClassFromCard(item.id)}
                  className="mt-4 w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#9C623E] text-[#FFFDF9] text-sm font-semibold hover:bg-[#875333] active:scale-[0.99] transition-all cursor-pointer"
                >
                  이 클래스 계산하기
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* 4. 인원수별 예상 체험비 계산기 섹션 */}
        <section
          id="calculator"
          ref={calculatorSectionRef}
          aria-labelledby="calculator-heading"
          className="scroll-mt-20 pb-12"
        >
          <div className="mb-4">
            <h2
              id="calculator-heading"
              className="text-xl font-bold text-[#3B2A1E] tracking-tight"
            >
              예상 체험비 계산기
            </h2>
          </div>

          <div className="bg-[#FFFDF9] border border-[#EAE0D5] rounded-2xl shadow-sm p-5">
            {/* 클래스 선택 버튼 탭 */}
            <div>
              <p className="text-sm font-semibold text-[#3B2A1E] mb-2.5">
                클래스 선택
              </p>
              <div
                role="tablist"
                aria-label="체험 클래스 선택"
                className="grid grid-cols-1 gap-2"
              >
                {CONFIG.classes.map((item) => {
                  const isSelected = item.id === selectedClass.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedClassId(item.id)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#9C623E] border-[#9C623E] text-[#FFFDF9]'
                          : 'bg-[#FAF6F0] border-[#EAE0D5] text-[#3B2A1E] hover:border-[#9C623E]/60'
                      }`}
                    >
                      <span className="text-sm font-semibold truncate">
                        {item.name}
                      </span>
                      <span
                        className={`text-sm tabular-nums whitespace-nowrap shrink-0 ${
                          isSelected ? 'text-[#FAF6F0]' : 'text-[#6E5645]'
                        }`}
                      >
                        {item.price.toLocaleString('ko-KR')}원
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 인원수 조절 (1~10명, 할인 없음) */}
            <div className="mt-6 pt-5 border-t border-[#EAE0D5] flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#3B2A1E]">인원수</p>
                <p className="text-xs text-[#6E5645] mt-0.5">1명 ~ 10명</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleDecrementPeople}
                  disabled={peopleCount <= MIN_PEOPLE}
                  aria-label="인원 1명 줄이기"
                  className="min-h-[44px] min-w-[44px] rounded-xl border border-[#EAE0D5] bg-[#FAF6F0] text-[#3B2A1E] flex items-center justify-center hover:border-[#9C623E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>

                <span
                  aria-live="polite"
                  className="min-w-[3.25rem] text-center text-lg font-bold text-[#3B2A1E] tabular-nums"
                >
                  {peopleCount}명
                </span>

                <button
                  type="button"
                  onClick={handleIncrementPeople}
                  disabled={peopleCount >= MAX_PEOPLE}
                  aria-label="인원 1명 늘리기"
                  className="min-h-[44px] min-w-[44px] rounded-xl border border-[#EAE0D5] bg-[#FAF6F0] text-[#3B2A1E] flex items-center justify-center hover:border-[#9C623E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 총 예상 금액 표시 */}
            <div className="mt-6 pt-5 border-t border-[#EAE0D5]">
              <div className="flex items-center justify-between text-sm text-[#6E5645] tabular-nums">
                <span>계산 기준</span>
                <span>
                  {selectedClass.price.toLocaleString('ko-KR')}원 × {peopleCount}명
                </span>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-[#3B2A1E]">
                  총 예상 금액
                </span>
                <div className="text-right tabular-nums">
                  <span className="text-2xl font-bold text-[#9C623E]">
                    {formattedTotalPrice}원
                  </span>
                  <span className="ml-1.5 text-sm font-medium text-[#6E5645]">
                    (예시)
                  </span>
                </div>
              </div>
            </div>

            {/* 견적 내용 복사하기 버튼 */}
            <button
              type="button"
              onClick={handleCopyQuote}
              className="mt-5 w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#9C623E] text-[#FFFDF9] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#875333] active:scale-[0.99] transition-all cursor-pointer"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>견적 내용 복사하기</span>
            </button>

            {/* 클립보드 복사 실패 시 수동 복사 안내 영역 */}
            {showCopyFallback && (
              <div
                role="region"
                aria-label="수동 복사 안내"
                className="mt-4 rounded-xl bg-[#FAF6F0] border border-[#EAE0D5] p-3.5"
              >
                <p className="text-xs font-semibold text-[#9C623E]">
                  아래 문구를 길게 눌러 복사해 주세요
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3B2A1E] select-all break-words">
                  {quoteText}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 5. 푸터 섹션 */}
        <footer className="border-t border-[#EAE0D5] pt-7 pb-32 text-sm text-[#6E5645]">
          <p className="font-bold text-[#3B2A1E]">{CONFIG.workshopName}</p>
          <dl className="mt-3 space-y-1.5 leading-relaxed">
            <div className="flex gap-2">
              <dt className="shrink-0 font-semibold text-[#3B2A1E]">운영시간:</dt>
              <dd>{CONFIG.hours}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 font-semibold text-[#3B2A1E]">주소:</dt>
              <dd>{CONFIG.address}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 font-semibold text-[#3B2A1E]">연락처:</dt>
              <dd className="tabular-nums">{CONFIG.phone} (예시)</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-[#8C7362]">
            연습용 예시 페이지입니다. 표시된 이름·가격·연락처는 모두 예시입니다.
          </p>
        </footer>
      </main>

      {/* 클립보드 복사 성공 토스트 알림 (하단 고정 바 위) */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#3B2A1E] text-[#FFFDF9] text-sm font-medium shadow-sm flex items-center gap-1.5 whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-[#FAF6F0]" aria-hidden="true" />
          <span>복사됐어요</span>
        </div>
      )}

      {/* 6. 하단 고정 CTA 바 */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#EAE0D5]">
        <div className="max-w-md mx-auto px-4 py-2.5 flex items-center gap-3">
          <a
            href={`tel:${CONFIG.phone}`}
            className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl border border-[#EAE0D5] bg-[#FAF6F0] text-[#3B2A1E] text-sm font-semibold flex items-center justify-center gap-1.5 hover:border-[#9C623E] active:scale-[0.99] transition-all whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#9C623E]" aria-hidden="true" />
            <span>전화 문의</span>
          </a>

          <a
            href={CONFIG.kakaoUrl}
            target={isKakaoConfigured ? '_blank' : undefined}
            rel={isKakaoConfigured ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              if (!isKakaoConfigured) {
                e.preventDefault();
              }
            }}
            className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#9C623E] text-[#FFFDF9] text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-[#875333] active:scale-[0.99] transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>카카오톡 문의</span>
          </a>
        </div>
      </div>
    </div>
  );
}
