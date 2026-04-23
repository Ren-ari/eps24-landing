import './index.css'
import {
  CreditCard, Car, Clock, Gift, Coins, XCircle,
  ChevronDown, Phone, Mail, Building2, ArrowRight,
  Shield, Zap, Users, ImageIcon,
} from 'lucide-react'

const PAY_URL = 'https://pay.eps24.co.kr'

const MANUAL_SECTIONS = [
  {
    id: 'monthly',
    icon: CreditCard,
    title: '월정기결제 등록',
    color: '#c9a96e',
    steps: [
      '웹결제 페이지에서 로그인',
      '홈 화면 → "정기권 신청" 선택',
      '플랜 선택 (종일권/주간권/야간권)',
      '카드 등록 → 자동결제 시작',
    ],
    description: '매달 자동으로 결제되어 편리하게 주차하세요. 키오스크에서 차번호 입력 없이 바로 출차됩니다.',
  },
  {
    id: 'visitor',
    icon: Gift,
    title: '방문객 무료 쿠폰',
    color: '#22c55e',
    steps: [
      '마이페이지 → "방문객 할인" 메뉴',
      '방문 차량번호 4자리 입력',
      '"무료 1시간" 쿠폰 선택',
      '키오스크에서 해당 차량 결제 시 할인 자동 적용',
    ],
    description: '입주민이 방문객에게 무료 주차 쿠폰을 발급할 수 있습니다.',
  },
  {
    id: 'credit',
    icon: Coins,
    title: '크레딧 충전 & 할인',
    color: '#3b82f6',
    steps: [
      '마이페이지 → "크레딧 충전"',
      '원하는 금액 충전 (이지페이)',
      '방문객 할인 발급 시 크레딧으로 결제',
      '30분/1시간/2시간 할인 선택 가능',
    ],
    description: '크레딧을 미리 충전해두면 방문객 할인 쿠폰을 크레딧으로 발급할 수 있습니다.',
  },
  {
    id: 'cancel',
    icon: XCircle,
    title: '월정기결제 해지',
    color: '#ef4444',
    steps: [
      '마이페이지 → "정기결제 관리"',
      '"해지 신청" 버튼 클릭',
      '해지 사유 입력 (선택)',
      '현재 기간 종료 후 자동 해지',
    ],
    description: '해지해도 현재 결제 기간까지는 정상 이용 가능합니다.',
  },
]

function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-5 pt-16 pb-8">
      {/* 배경 그라데이션 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[50%] translate-x-[-50%] w-[800px] h-[800px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(224,6,20,0.3) 0%, transparent 70%)' }} />
      </div>

      {/* 로고/브랜드 */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(224,6,20,0.15)', border: '1px solid rgba(224,6,20,0.3)' }}>
            <Car className="w-6 h-6" style={{ color: '#e00614' }} />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight m-0 leading-tight">EPS24</h1>
            <p className="text-[11px] tracking-[0.15em] uppercase m-0" style={{ color: 'rgba(255,255,255,0.35)' }}>
              이피에스서비스
            </p>
          </div>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-center mb-4 leading-tight">
          스마트 주차 정산
        </h2>
        <p className="text-base sm:text-lg text-center mb-10 max-w-md leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
          간편한 웹 결제로 주차 요금을 빠르게 정산하세요
        </p>

        {/* CTA 버튼 */}
        <a
          href={PAY_URL}
          className="glow-button inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-white font-bold text-lg no-underline"
        >
          <CreditCard className="w-6 h-6" />
          지금 결제하기
          <ArrowRight className="w-5 h-5" />
        </a>

        <p className="mt-4 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
          로그인 없이 차량번호만으로 결제 가능
        </p>
      </div>

      {/* 스크롤 힌트 */}
      <div className="absolute bottom-6 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-[10px] tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.2)' }}>이용 안내</span>
        <ChevronDown className="w-4 h-4" style={{ color: 'rgba(255,255,255,0.2)' }} />
      </div>
    </section>
  )
}

function FeatureCards() {
  const features = [
    { icon: Zap, title: '간편 결제', desc: '차번호 4자리만 입력하면 즉시 결제', color: '#e00614' },
    { icon: Shield, title: '안전한 보안', desc: 'PCI-DSS 준수 이지페이 결제', color: '#c9a96e' },
    { icon: Users, title: '입주민 혜택', desc: '월정기권, 크레딧 할인, 방문객 쿠폰', color: '#3b82f6' },
  ]

  return (
    <section className="px-5 py-12 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {features.map((f) => (
          <div key={f.title} className="glass-card p-6 text-center">
            <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center"
              style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
              <f.icon className="w-6 h-6" style={{ color: f.color }} />
            </div>
            <h3 className="text-sm font-bold mb-2">{f.title}</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function ManualSection() {
  return (
    <section className="px-5 py-12 max-w-5xl mx-auto" id="manual">
      <div className="text-center mb-10">
        <p className="text-[11px] tracking-[0.2em] uppercase mb-2" style={{ color: '#c9a96e' }}>GUIDE</p>
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-3">이용 매뉴얼</h2>
        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
          웹결제 주요 기능을 확인하세요
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {MANUAL_SECTIONS.map((section) => (
          <div key={section.id} className="glass-card p-6 sm:p-8">
            {/* 헤더 */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${section.color}15`, border: `1px solid ${section.color}30` }}>
                <section.icon className="w-5 h-5" style={{ color: section.color }} />
              </div>
              <h3 className="text-base font-bold">{section.title}</h3>
            </div>

            {/* 설명 */}
            <p className="text-xs leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {section.description}
            </p>

            {/* 스텝 */}
            <div className="space-y-3">
              {section.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-bold"
                    style={{ background: `${section.color}15`, color: section.color, border: `1px solid ${section.color}25` }}>
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed pt-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{step}</span>
                </div>
              ))}
            </div>

            {/* 스크린샷 placeholder */}
            <div className="mt-6 rounded-xl overflow-hidden flex items-center justify-center h-48"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.1)' }}>
              <div className="text-center">
                <ImageIcon className="w-8 h-8 mx-auto mb-2" style={{ color: 'rgba(255,255,255,0.1)' }} />
                <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.15)' }}>스크린샷 추가 예정</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function CtaSection() {
  return (
    <section className="px-5 py-16 text-center">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-black tracking-tight mb-3">지금 바로 시작하세요</h2>
        <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
          차량번호 4자리만 입력하면 바로 결제할 수 있습니다
        </p>
        <a
          href={PAY_URL}
          className="glow-button inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-white font-bold text-lg no-underline"
        >
          <CreditCard className="w-6 h-6" />
          주차요금 결제하기
          <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="px-5 py-10 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(224,6,20,0.1)', border: '1px solid rgba(224,6,20,0.2)' }}>
            <Building2 className="w-4 h-4" style={{ color: '#e00614' }} />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold">이피에스서비스</p>
            <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.3)' }}>EPS AI Parking</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <a href="tel:010-3160-8708" className="flex items-center gap-2 text-xs no-underline" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <Phone className="w-3.5 h-3.5" />
            010-3160-8708
          </a>
          <a href="mailto:contact@eps24.co.kr" className="flex items-center gap-2 text-xs no-underline" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <Mail className="w-3.5 h-3.5" />
            contact@eps24.co.kr
          </a>
        </div>

        <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.2)' }}>
          © 2026 EPS Service. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeatureCards />
      <ManualSection />
      <CtaSection />
      <Footer />
    </div>
  )
}
