import { useState } from 'react';
import {
  Activity, ArrowLeft, ArrowUpLeft, Award, CalendarDays, Check,
  ChevronDown, Clock3, HeartHandshake, Menu, MessageCircle,
  Microscope, ShieldCheck, Smile, Sparkles, Star, Stethoscope,
  Users, X
} from 'lucide-react';

const services = [
  { icon: Sparkles, title: 'تجميل الأسنان', desc: 'ابتسامة أكثر إشراقاً مع حلول التبييض والتجميل المصممة لك.' },
  { icon: ShieldCheck, title: 'علاج وحشو الأسنان', desc: 'عناية دقيقة وعلاج مريح للحفاظ على صحة أسنانك.' },
  { icon: Smile, title: 'تقويم الأسنان', desc: 'خطط علاجية تساعدك في الوصول إلى ابتسامة متناسقة.' },
  { icon: Microscope, title: 'زراعة الأسنان', desc: 'حلول متقدمة لتعويض الأسنان واستعادة وظيفة الابتسامة.' },
  { icon: HeartHandshake, title: 'طب أسنان الأطفال', desc: 'تجربة لطيفة وهادئة تجعل زيارة الطبيب أسهل للصغار.' },
  { icon: Activity, title: 'تنظيف وعناية دورية', desc: 'جلسات وقائية للحفاظ على صحة اللثة والأسنان.' },
];

const reasons = [
  ['رعاية تضعك أولاً', 'نستمع لاحتياجاتك ونشرح لك الخيارات قبل بدء أي علاج.'],
  ['تقنيات حديثة', 'نعتمد على أدوات وتقنيات حديثة لدقة أكبر وراحة أفضل.'],
  ['اهتمام بكل التفاصيل', 'من الاستقبال وحتى المتابعة، راحتك جزء من العلاج.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const nav = [
    ['الرئيسية', '#home'], ['الخدمات', '#services'], ['عن العيادة', '#about'],
    ['لماذا نحن', '#why-us'], ['آراء المرضى', '#reviews'], ['تواصل معنا', '#contact']
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" dir="rtl">
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span><Clock3 size={14} /> السبت – الخميس: 9:00 صباحاً – 8:00 مساءً</span>
          <span className="top-note">ابتسامتك تستحق أفضل عناية</span>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="عيادة ابتسامة - الرئيسية">
            <span className="brand-mark"><Smile size={25} strokeWidth={2.2} /></span>
            <span className="brand-copy"><strong>ابتسامة</strong><small>عيادة طب الأسنان</small></span>
          </a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="فتح القائمة">
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          </nav>
          <a className="header-cta" href="#booking">احجز موعدك <ArrowLeft size={16} /></a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow"><span className="eyebrow-dot" /> رعاية متكاملة لابتسامتك</div>
              <h1>ابتسامتك الجميلة<br />تبدأ من <span>هنا.</span></h1>
              <p className="hero-desc">نمنحك تجربة مريحة ورعاية طبية تهتم بأدق التفاصيل، لتبتسم بثقة في كل يوم.</p>
              <div className="hero-actions">
                <a href="#booking" className="btn btn-primary">احجز استشارتك <ArrowLeft size={18} /></a>
                <a href="#services" className="btn btn-light">اكتشف خدماتنا <ArrowUpLeft size={17} /></a>
              </div>
              <div className="hero-proof">
                <div className="avatar-stack">
                  <span>م</span><span>س</span><span>ر</span><span className="avatar-plus">+</span>
                </div>
                <div><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><small>اهتمام يبدأ بابتسامتك</small></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-wrap">
                <img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85" alt="طبيب أسنان يقدم الرعاية داخل العيادة" />
                <div className="image-badge"><span className="badge-icon"><ShieldCheck size={21} /></span><span><strong>رعاية تثق بها</strong><small>اهتمام في كل زيارة</small></span></div>
              </div>
              <div className="floating-note"><span className="note-icon"><CalendarDays size={19} /></span><span><strong>موعدك على راحتك</strong><small>تجربة حجز سهلة وسريعة</small></span></div>
              <div className="decor-dots" />
            </div>
          </div>
          <div className="container hero-bottom">
            <span>رعاية طبية بلمسة إنسانية</span><span className="line" /><span>ابتسامة صحية تدوم</span>
          </div>
        </section>

        <section className="stats-section">
          <div className="container stats-grid">
            <div className="stat"><span className="stat-icon"><Users /></span><div><strong>اهتمام شخصي</strong><small>لكل مراجع على حدة</small></div></div>
            <div className="stat"><span className="stat-icon"><Award /></span><div><strong>جودة واحترافية</strong><small>في كل خطوة علاجية</small></div></div>
            <div className="stat"><span className="stat-icon"><Stethoscope /></span><div><strong>خدمات متكاملة</strong><small>لك ولعائلتك</small></div></div>
            <div className="stat"><span className="stat-icon"><HeartHandshake /></span><div><strong>راحة واهتمام</strong><small>من أول زيارة</small></div></div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div><span className="section-kicker">خدماتنا</span><h2>كل ما تحتاجه <span>ابتسامتك</span></h2></div>
              <p>نقدم مجموعة من خدمات طب الأسنان ضمن تجربة تجمع بين العناية الدقيقة والراحة.</p>
            </div>
            <div className="services-grid">
              {services.map(({ icon: Icon, title, desc }, i) => (
                <article className="service-card" key={title}>
                  <div className="service-top"><span className="service-icon"><Icon size={24} /></span><span className="service-number">0{i + 1}</span></div>
                  <h3>{title}</h3><p>{desc}</p>
                  <a href="#booking" aria-label={'احجز خدمة ' + title}>اعرف المزيد <ArrowLeft size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85" alt="مساحة عيادة أسنان حديثة" />
              <div className="about-stamp"><span>+</span><strong>صحتك<br />أولويتنا</strong></div>
            </div>
            <div className="about-copy">
              <span className="section-kicker">عن العيادة</span>
              <h2>لأن راحتك جزء<br />من <span>العلاج.</span></h2>
              <p>نؤمن أن زيارة طبيب الأسنان يجب أن تكون تجربة مطمئنة. لذلك نحرص على توفير بيئة هادئة، وشرح واضح، وخطة عناية تناسب احتياجات كل مراجع.</p>
              <div className="about-points"><span><Check /> شرح واضح لكل خطوة</span><span><Check /> اهتمام بالتعقيم والسلامة</span><span><Check /> متابعة واهتمام مستمر</span></div>
              <a href="#contact" className="text-link">تعرّف علينا أكثر <ArrowLeft size={17} /></a>
            </div>
          </div>
        </section>

        <section className="why-section section" id="why-us">
          <div className="container">
            <div className="center-heading"><span className="section-kicker">لماذا تختارنا؟</span><h2>تفاصيل صغيرة تصنع <span>فرقاً كبيراً</span></h2><p>نضع الإنسان في قلب الرعاية، ونعتني بتجربتك كما نعتني بصحة ابتسامتك.</p></div>
            <div className="reasons-grid">
              {reasons.map(([title, desc], i) => <div className="reason-card" key={title}><span className="reason-num">0{i + 1}</span><span className="reason-icon">{i === 0 ? <HeartHandshake /> : i === 1 ? <Microscope /> : <ShieldCheck />}</span><h3>{title}</h3><p>{desc}</p></div>)}
            </div>
          </div>
        </section>

        <section className="quote-section" id="reviews">
          <div className="container quote-inner">
            <span className="quote-mark">“</span>
            <div><span className="section-kicker">تجربة المراجع</span><h2>هدفنا أن تغادر العيادة<br />وأنت <span>تبتسم.</span></h2><p>نحن هنا لنسمعك، نطمئنك، ونرافقك نحو صحة فم أفضل.</p></div>
            <div className="quote-decoration"><Smile size={110} strokeWidth={1} /></div>
          </div>
        </section>

        <section className="faq-section section">
          <div className="container faq-grid">
            <div><span className="section-kicker">أسئلة شائعة</span><h2>هل لديك <span>استفسار؟</span></h2><p>إليك إجابات مختصرة عن بعض الأسئلة التي قد تدور في بالك.</p><a href="#contact" className="text-link">تواصل معنا <ArrowLeft size={17} /></a></div>
            <div className="faq-list">
              {[
                ['كيف يمكنني حجز موعد؟', 'يمكنك التواصل معنا أو استخدام زر حجز الموعد، وسنساعدك في اختيار الوقت المناسب.'],
                ['هل يجب أن أحضر قبل الموعد؟', 'يفضل الوصول قبل الموعد ببضع دقائق لإتمام إجراءات الاستقبال براحة.'],
                ['هل تقدمون استشارة قبل العلاج؟', 'نعم، تبدأ الرعاية بفهم احتياجك وتقييم الحالة ثم شرح الخيارات المناسبة لك.']
              ].map(([q, a], i) => <div className={faqOpen === i ? 'faq-item active' : 'faq-item'} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}><span>{q}</span><ChevronDown size={19} /></button>{faqOpen === i && <p>{a}</p>}</div>)}
            </div>
          </div>
        </section>

        <section className="booking-section" id="booking">
          <div className="container booking-card">
            <div><span className="booking-kicker">خطوتك الأولى نحو ابتسامة صحية</span><h2>جاهز تعتني بابتسامتك؟</h2><p>احجز موعدك ودعنا نهتم بالباقي.</p></div>
            <a href="#contact" className="btn btn-white">ابدأ بحجز موعدك <ArrowLeft size={18} /></a>
            <div className="booking-spark">✳</div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="container footer-main">
          <div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><Smile size={25} /></span><span className="brand-copy"><strong>ابتسامة</strong><small>عيادة طب الأسنان</small></span></a><p>رعاية أسنان متكاملة، واهتمام يجعل ابتسامتك أكثر ثقة.</p></div>
          <div className="footer-col"><h4>روابط سريعة</h4><a href="#home">الرئيسية</a><a href="#services">الخدمات</a><a href="#about">عن العيادة</a><a href="#why-us">لماذا نحن</a></div>
          <div className="footer-col"><h4>ساعات العمل</h4><p>السبت – الخميس</p><p>9:00 صباحاً – 8:00 مساءً</p><p>الجمعة: عطلة</p></div>
          <div className="footer-col"><h4>تواصل معنا</h4><p>يسعدنا استقبال استفساراتك</p><a href="tel:+00000000000" className="contact-link"><MessageCircle size={17} /> أضف رقم العيادة</a><p className="placeholder-note">سيتم إضافة العنوان ووسائل التواصل لاحقاً</p></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} عيادة ابتسامة. جميع الحقوق محفوظة.</span><span>صُمم بعناية لابتسامتك <span className="heart">♥</span></span></div>
      </footer>
    </div>
  );
}

export default App;