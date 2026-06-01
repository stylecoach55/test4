const iconPaths = {
  ArrowRight: 'M5 12h14M13 5l7 7-7 7',
  Sparkles: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM5 17l.8 2.2L8 20l-2.2.8L5 23l-.8-2.2L2 20l2.2-.8L5 17z',
  Play: 'M8 5v14l11-7-11-7z',
  Network: 'M6 8a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM18 8a3 3 0 100-6 3 3 0 000 6zM8.6 6.7l6.8 3.6M8.6 17.3l6.8-3.6',
  Video: 'M4 7h10a3 3 0 013 3v4a3 3 0 01-3 3H4V7zM17 11l4-3v8l-4-3',
  Layers3: 'M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
  Clapperboard: 'M4 7h16v13H4V7zM4 7l3-4h4L8 7M12 7l3-4h4l-3 4',
  CheckCircle2: 'M20 6L9 17l-5-5M21 12a9 9 0 11-3.2-6.9',
  Building2: 'M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M3 21h18M8 7h1M8 11h1M8 15h1M13 7h1M13 11h1M13 15h1',
  PackageCheck: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M9 16l2 2 4-5',
  Bot: 'M12 8V4M8 4h8M6 12a6 6 0 0112 0v5H6v-5zM9 14h.01M15 14h.01M8 21h8',
  GraduationCap: 'M22 10l-10-5-10 5 10 5 10-5zM6 12v4c2 2 10 2 12 0v-4M20 11v6',
  Mail: 'M4 6h16v12H4V6zM4 7l8 6 8-6',
  MessageSquareText: 'M4 5h16v12H8l-4 4V5zM8 9h8M8 13h6',
};

function Icon({ name, size = 24, className = '', fill = 'none', ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
      <path d={iconPaths[name]} />
    </svg>
  );
}



const navigationItems = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const aboutPoints = ['기업 메시지 구조화', 'AI 기반 콘텐츠 기획', '영상 제작과 교육의 결합'];

const services = [
  {
    title: '회사홍보 영상 제작',
    description: '기업의 철학, 사업모델, 강점을 한눈에 전달하는 회사소개 및 브랜드 홍보 영상을 제작합니다.',
    icon: 'Building2',
  },
  {
    title: '제품홍보 영상 제작',
    description: '제품의 특징, 사용 장면, 구매 포인트를 직관적으로 보여주는 제품 소개 영상을 제작합니다.',
    icon: 'PackageCheck',
  },
  {
    title: 'AI 활용 기업 컨설팅',
    description: '업무 프로세스, 마케팅, 홍보, 콘텐츠 제작에 생성형 AI를 적용할 수 있도록 진단하고 실행 방안을 제안합니다.',
    icon: 'Bot',
  },
  {
    title: 'AI 활용 교육',
    description: 'ChatGPT, Gemini, GPTs, 이미지·영상 생성 AI 등을 활용해 실무자가 바로 적용할 수 있는 교육을 제공합니다.',
    icon: 'GraduationCap',
  },
];

const reasons = [
  '기업 실무를 이해하는 콘텐츠 기획',
  'AI를 활용한 빠르고 효율적인 제작 프로세스',
  '영상제작과 컨설팅을 함께 제공',
  'B2B 홍보와 제안 목적에 맞는 메시지 설계',
  '교육을 통해 기업 내부 활용 역량 강화',
];

export const portfolioItems = [
  {
    title: '회사홍보 영상 샘플',
    category: 'Brand Film',
    description: '기업 소개, 브랜드 철학, 사업 강점을 담는 영상 포트폴리오 영역입니다.',
    videoUrl: '',
  },
  {
    title: '제품홍보 영상 샘플',
    category: 'Product Film',
    description: '제품 특징, 사용 장면, 구매 포인트를 보여주는 영상 링크를 연결할 수 있습니다.',
    videoUrl: '',
  },
  {
    title: 'SNS 숏폼 콘텐츠',
    category: 'Short-form',
    description: '릴스, 쇼츠, 광고 소재 등 짧고 명확한 콘텐츠 썸네일로 교체하기 쉽습니다.',
    videoUrl: '',
  },
  {
    title: 'AI 활용 교육 콘텐츠',
    category: 'AI Training',
    description: '기업 교육 현장, 강의 커리큘럼, 실습 콘텐츠 사례를 연결할 수 있습니다.',
    videoUrl: '',
  },
];

const processSteps = [
  '상담 및 요구사항 분석',
  '브랜드/제품 이해',
  '콘텐츠 기획',
  'AI 기반 스크립트 구성',
  '영상 제작 및 편집',
  '피드백 반영',
  '최종 납품 및 활용 가이드 제공',
];

const interestOptions = ['회사홍보 영상', '제품홍보 영상', 'AI 기업교육', 'AI 컨설팅', '기타'];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/85 backdrop-blur-xl">
      <nav className="section-container flex h-20 items-center justify-between" aria-label="주요 메뉴">
        <a href="#top" className="group flex items-center gap-3" aria-label="Nextcontents 홈으로 이동">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-deep text-white shadow-soft transition-transform group-hover:-translate-y-0.5">
            <Icon name="Sparkles" size={20} />
          </span>
          <span className="text-xl font-black tracking-tight text-brand-deep">Nextcontents</span>
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-semibold text-brand-gray transition-colors hover:text-brand-purple">
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden rounded-full bg-brand-deep px-5 py-3 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-purple focus:outline-none focus:ring-4 focus:ring-brand-lavender/35 sm:inline-flex"
        >
          상담 문의
        </a>
      </nav>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto max-w-xl rounded-[2rem] bg-gradient-to-br from-brand-deep via-brand-purple to-[#7C3AED] p-4 shadow-2xl shadow-brand-deep/25 lg:max-w-none">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-lavender/30 blur-2xl" />
      <div className="absolute -bottom-10 -left-8 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/20 bg-white/10 p-5 text-white backdrop-blur">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-white/80" />
            <span className="h-3 w-3 rounded-full bg-white/50" />
            <span className="h-3 w-3 rounded-full bg-white/30" />
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">AI Content Studio</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl bg-white p-4 text-brand-dark shadow-card">
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-brand-light to-white">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-deep text-white shadow-soft">
                <Icon name="Play" fill="currentColor" size={26} />
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <div className="h-3 w-3/4 rounded-full bg-brand-deep/20" />
              <div className="h-3 w-1/2 rounded-full bg-brand-lavender/50" />
            </div>
          </div>
          <div className="space-y-4">
            {['Network', 'Video', 'Layers3'].map((iconName, index) => (
              <div key={index} className="rounded-2xl border border-white/20 bg-white/15 p-4 backdrop-blur">
                <Icon name={iconName} className="mb-4 text-brand-lavender" size={24} />
                <div className="h-2 rounded-full bg-white/70" />
                <div className="mt-2 h-2 w-2/3 rounded-full bg-white/35" />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 rounded-3xl border border-white/15 bg-white/10 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Icon name="Clapperboard" size={18} /> 콘텐츠 타임라인
          </div>
          <div className="grid grid-cols-4 gap-2" aria-hidden="true">
            <span className="h-12 rounded-xl bg-white/70" />
            <span className="h-12 rounded-xl bg-brand-lavender/80" />
            <span className="h-12 rounded-xl bg-white/35" />
            <span className="h-12 rounded-xl bg-white/55" />
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(167,139,250,0.22),_transparent_34%),linear-gradient(180deg,#FFFFFF_0%,#F7F7FB_100%)] py-20 sm:py-24 lg:py-32">
      <div className="section-container grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <p className="inline-flex rounded-full border border-brand-lavender/40 bg-white px-4 py-2 text-sm font-bold text-brand-purple shadow-sm">생각을 영상으로, 브랜드를 콘텐츠로</p>
          <h1 className="mt-7 text-5xl font-black leading-tight tracking-[-0.04em] text-brand-dark sm:text-6xl lg:text-7xl">
            AI와 감성 사이의 <span className="text-brand-deep">콘텐츠</span>
          </h1>
          <p className="mt-6 text-xl font-semibold text-brand-dark sm:text-2xl">기업의 이야기를 영상으로, 제품의 가치를 콘텐츠로 만듭니다.</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-brand-gray sm:text-lg">
            Nextcontents는 회사홍보 영상, 제품홍보 영상, AI 활용 교육과 기업 컨설팅을 통해 기업의 콘텐츠 경쟁력을 높이는 B2B 콘텐츠 파트너입니다.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-deep px-7 py-4 font-bold text-white shadow-soft transition-all hover:-translate-y-1 hover:bg-brand-purple focus:outline-none focus:ring-4 focus:ring-brand-lavender/35">
              회사홍보 영상 문의하기 <Icon name="ArrowRight" size={18} />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-deep/15 bg-white px-7 py-4 font-bold text-brand-deep shadow-sm transition-all hover:-translate-y-1 hover:border-brand-purple hover:text-brand-purple focus:outline-none focus:ring-4 focus:ring-brand-lavender/35">
              AI 교육 상담하기
            </a>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="section-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="section-eyebrow">About</p>
          <h2 className="section-title">기술과 감성을 연결하는 콘텐츠 파트너</h2>
        </div>
        <div className="rounded-[2rem] border border-brand-deep/10 bg-white p-8 shadow-card sm:p-10">
          <p className="text-lg leading-9 text-brand-gray">
            넥스트컨텐츠는 기업이 전하고 싶은 메시지를 정리하고, 고객이 이해하기 쉬운 영상과 콘텐츠로 바꾸는 일을 합니다.
            단순히 영상을 만드는 것이 아니라, 브랜드의 방향, 제품의 장점, 고객에게 전달할 핵심 메시지를 함께 설계합니다.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {aboutPoints.map((point) => (
              <div key={point} className="rounded-2xl bg-brand-light p-5 text-sm font-bold text-brand-deep">
                <Icon name="CheckCircle2" className="mb-3 text-brand-purple" size={22} />
                {point}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bg-brand-light py-24 sm:py-28">
      <div className="section-container">
        <div className="max-w-3xl">
          <p className="section-eyebrow">Services</p>
          <h2 className="section-title">기업 콘텐츠 성장을 위한 실행형 서비스</h2>
          <p className="section-description">기획, 제작, 교육, 컨설팅을 분리하지 않고 기업의 목표에 맞춰 연결합니다.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map(({ title, description, icon }) => (
            <article key={title} className="group rounded-[1.75rem] border border-white bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-brand-lavender/60 hover:shadow-soft">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-deep text-white transition-colors group-hover:bg-brand-purple">
                <Icon name={icon} size={26} />
              </div>
              <h3 className="text-xl font-black text-brand-dark">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-brand-gray">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="section-container grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="section-eyebrow">Why Nextcontents</p>
          <h2 className="section-title">왜 Nextcontents인가?</h2>
          <p className="section-description">콘텐츠 결과물만이 아니라, 기업 내부의 실행 역량까지 함께 키우는 파트너입니다.</p>
        </div>
        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <div key={reason} className="flex gap-5 rounded-3xl border border-brand-deep/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-sm font-black text-brand-purple">{String(index + 1).padStart(2, '0')}</span>
              <p className="font-bold leading-7 text-brand-dark">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-brand-deep py-24 text-white sm:py-28">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-lavender">Portfolio</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">콘텐츠는 말보다 결과로 보여줍니다</h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-white/70">현재 카드는 샘플 영역입니다. 실제 영상 썸네일, 임베드 링크, 상세 페이지 주소를 데이터 배열에 추가해 쉽게 교체할 수 있습니다.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {portfolioItems.map((item) => (
            <article key={item.title} className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 shadow-2xl shadow-black/10 transition-all hover:-translate-y-2 hover:bg-white/15">
              <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-white/20 via-brand-lavender/30 to-white/5">
                <Icon name="Video" className="text-white/85 transition-transform group-hover:scale-110" size={40} />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-lavender">{item.category}</p>
                <h3 className="mt-3 text-xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{item.description}</p>
                <a href={item.videoUrl || '#contact'} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-brand-lavender" aria-label={`${item.title} 영상 링크 영역`}>
                  영상 링크 연결하기 <Icon name="ArrowRight" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="process" className="bg-white py-24 sm:py-28">
      <div className="section-container">
        <div className="max-w-4xl">
          <p className="section-eyebrow">Process</p>
          <h2 className="section-title">처음 상담부터 최종 납품까지 체계적으로 진행합니다</h2>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-7">
          {processSteps.map((step, index) => (
            <article key={step} className="relative rounded-3xl border border-brand-deep/10 bg-brand-light p-6 shadow-sm transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card">
              <span className="text-sm font-black text-brand-purple">STEP {index + 1}</span>
              <h3 className="mt-4 min-h-14 text-base font-black leading-7 text-brand-dark">{step}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-[linear-gradient(180deg,#F7F7FB_0%,#FFFFFF_100%)] py-24 sm:py-28">
      <div className="section-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">우리 회사에 맞는 콘텐츠가 필요하신가요?</h2>
          <p className="section-description">
            브랜드, 제품, 교육 목적에 맞는 콘텐츠 방향을 제안해드립니다. 회사홍보 영상, 제품홍보 영상, AI 교육과 컨설팅이 필요하다면 문의해주세요.
          </p>
          <a href="mailto:hello@nextcontents.co.kr" className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand-deep px-7 py-4 font-bold text-white shadow-soft transition-all hover:-translate-y-1 hover:bg-brand-purple focus:outline-none focus:ring-4 focus:ring-brand-lavender/35">
            <Icon name="Mail" size={18} /> 상담 신청하기
          </a>
        </div>
        <form className="rounded-[2rem] border border-brand-deep/10 bg-white p-6 shadow-soft sm:p-8" aria-label="상담 문의 폼">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="company" label="기업명" placeholder="기업명을 입력해주세요" />
            <FormField id="name" label="담당자명" placeholder="담당자명을 입력해주세요" />
            <FormField id="email" label="이메일" type="email" placeholder="example@company.com" />
            <FormField id="phone" label="연락처" type="tel" placeholder="010-0000-0000" />
          </div>
          <div className="mt-5">
            <label htmlFor="service" className="mb-2 block text-sm font-bold text-brand-dark">관심 서비스 선택</label>
            <select id="service" name="service" className="w-full rounded-2xl border border-brand-deep/10 bg-white px-4 py-3 text-brand-dark outline-none transition focus:border-brand-purple focus:ring-4 focus:ring-brand-lavender/25" defaultValue="">
              <option value="" disabled>관심 서비스를 선택해주세요</option>
              {interestOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="mt-5">
            <label htmlFor="message" className="mb-2 block text-sm font-bold text-brand-dark">문의 내용</label>
            <textarea id="message" name="message" rows="5" placeholder="필요한 콘텐츠, 일정, 예산, 교육 대상 등을 자유롭게 적어주세요" className="w-full resize-y rounded-2xl border border-brand-deep/10 bg-white px-4 py-3 text-brand-dark outline-none transition focus:border-brand-purple focus:ring-4 focus:ring-brand-lavender/25" />
          </div>
          <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-deep px-7 py-4 font-bold text-white shadow-soft transition-all hover:-translate-y-1 hover:bg-brand-purple focus:outline-none focus:ring-4 focus:ring-brand-lavender/35">
            문의 내용 확인하기 <Icon name="MessageSquareText" size={18} />
          </button>
          <p className="mt-4 text-center text-xs leading-6 text-brand-gray">현재 문의 폼은 UI 예시이며 실제 전송 기능은 연결되어 있지 않습니다.</p>
        </form>
      </div>
    </section>
  );
}

function FormField({ id, label, type = 'text', placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-brand-dark">{label}</label>
      <input id={id} name={id} type={type} placeholder={placeholder} className="w-full rounded-2xl border border-brand-deep/10 bg-white px-4 py-3 text-brand-dark outline-none transition focus:border-brand-purple focus:ring-4 focus:ring-brand-lavender/25" />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-brand-deep/10 bg-white py-10">
      <div className="section-container flex flex-col gap-4 text-sm text-brand-gray sm:flex-row sm:items-center sm:justify-between">
        <p className="font-black text-brand-deep">Nextcontents · 넥스트컨텐츠</p>
        <p>AI와 감성 사이의 콘텐츠</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhySection />
        <PortfolioSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
