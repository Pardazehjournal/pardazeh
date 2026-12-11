import { useState, useEffect } from "react";
import {
  ArrowUpLeft, ArrowLeft, Sun, Moon, Menu, X, Send, Users
} from "lucide-react";

const issues = [
  {
    number: "10",
    date: "اسفند ۱۴۰۴",
    title: "شماره دهم",
    cover: "covers/issue-10.jpg",
    href: "https://pardazehjournal.github.io/Pardazeh-10/",
  },  
  {
    number: "11",
    date: "شهریور ۱۴۰۵",
    title: "شماره یازدهم",
    cover: "covers/issue-11.jpg",
    href: "https://pardazehjournal.github.io/Pardazeh-11/",
  },
];

function Brand({ onClick }) {
  return (
    <a className="brand" href="#home" onClick={onClick} aria-label="پردازه">
      <img className="brand-logo" src={`${import.meta.env.BASE_URL}images/logo.png`} alt="لوگوی پردازه"
        onError={(event) => { event.currentTarget.style.display = "none"; }} />
      <span className="brand-type">
        <strong>پردازه</strong>
      </span>
    </a>
  );
}

function ArchiveSection() {
  const publishedIssues = issues.filter((issue) =>
    ["11", "10"].includes(String(issue.number))
  );

  const toEnglishDigits = (value) =>
    String(value).replace(/[۰-۹]/g, (digit) =>
      "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)
    );

  const handleBookMove = (event) => {
    const book = event.currentTarget;
    const rect = book.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    book.style.setProperty("--rotate-x", `${(0.5 - y) * 20}deg`);
    book.style.setProperty("--rotate-y", `${(x - 0.5) * 24}deg`);
    book.style.setProperty("--mouse-x", `${x * 100}%`);
    book.style.setProperty("--mouse-y", `${y * 100}%`);
  };

  const resetBook = (event) => {
    const book = event.currentTarget;
    book.style.setProperty("--rotate-x", "0deg");
    book.style.setProperty("--rotate-y", "0deg");
    book.style.setProperty("--mouse-x", "50%");
    book.style.setProperty("--mouse-y", "50%");
  };

  return (
    <section className="cinema-archive" id="archive" dir="rtl">
      <div className="cinema-archive__top">
        <div className="cinema-archive__heading">
          <h2>آرشیو شماره‌ها</h2>
          <p>هر شماره، پنجره‌ای تازه به دنیای اندیشه و فناوری.</p>
        </div>

        <div className="cinema-archive__counter">
          <strong>2</strong>
          <span>منتشرشده</span>
        </div>
      </div>

      <div className="cinema-gallery">
        <div className="cinema-gallery__ambient" />
        <div className="cinema-gallery__grid" />
        <div className="cinema-gallery__scanline" />

        <div className="cinema-gallery__orbit cinema-gallery__orbit--one" />
        <div className="cinema-gallery__orbit cinema-gallery__orbit--two" />
        <div className="cinema-gallery__orbit cinema-gallery__orbit--three" />

        <div className="cinema-gallery__stage">
          {publishedIssues.map((issue, index) => (
            <a
              className={`cinema-book cinema-book--${index === 0 ? "latest" : "older"}`}
              href={issue.href}
              key={issue.number}
              onMouseMove={handleBookMove}
              onMouseLeave={resetBook}
              aria-label={`مشاهده ${issue.title}`}
            >
              <div className="cinema-book__depth">
                <div className="cinema-book__cover">
                  <img
                    src={`${import.meta.env.BASE_URL}${issue.cover}`}
                    alt={`جلد ${issue.title}`}
                    loading="lazy"
                  />
                  <div className="cinema-book__reflection" />
                  <div className="cinema-book__light" />
                  <div className="cinema-book__glass" />
                  <span className="cinema-book__number">
                    {toEnglishDigits(issue.number)}
                  </span>
                </div>
              </div>

              <div className="cinema-book__shadow" />

              <div className="cinema-book__caption">
                <span className="cinema-book__caption-title">
                  {issue.title}
                </span>
                <span className="cinema-book__caption-date">
                  {toEnglishDigits(issue.date)}
                </span>
                <span className="cinema-book__caption-link">
                  مشاهده شماره <span>↙</span>
                </span>
              </div>
            </a>
          ))}

          <div className="cinema-book cinema-book--soon">
            <div className="cinema-book__depth">
              <div className="cinema-book__cover cinema-book__cover--soon">
                <div className="cinema-soon__mesh" />
                <div className="cinema-soon__glow" />

                <div className="cinema-soon__art">
                  <span className="cinema-soon__ring cinema-soon__ring--one" />
                  <span className="cinema-soon__ring cinema-soon__ring--two" />
                  <span className="cinema-soon__ring cinema-soon__ring--three" />

                  <div className="cinema-soon__symbol">
                    <span className="cinema-soon__symbol-line" />
                    <span className="cinema-soon__symbol-dot" />
                    <span className="cinema-soon__symbol-line cinema-soon__symbol-line--second" />
                  </div>
                </div>

                <div className="cinema-soon__title">
                  <strong>COMING<br />SOON</strong>
                  <i />
                </div>
              </div>
            </div>

            <div className="cinema-book__shadow" />

            <div className="cinema-book__caption">
              <span className="cinema-book__caption-link cinema-book__caption-link--soon">
                به‌زودی...
              </span>
            </div>
          </div>
        </div>

        <div className="cinema-gallery__platform">
          <div className="cinema-gallery__platform-top" />
          <div className="cinema-gallery__platform-edge" />
          <div className="cinema-gallery__platform-glow" />
        </div>
      </div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("pardazeh-theme") || "dark"; }
    catch { return "dark"; }
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("pardazeh-theme", theme); } catch {}
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");

  return (
    <div className="site-shell" id="home">
      <header className="topbar">
        <Brand onClick={closeMenu} />
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#archive" onClick={closeMenu}>شماره‌ها</a>
          <a href="#podcasts" onClick={closeMenu}>پادکست</a>
          <a href="#collaborations" onClick={closeMenu}>همکاری‌ها</a>
          <a href="#contact" onClick={closeMenu}>ارتباط</a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? "فعال‌کردن حالت روشن" : "فعال‌کردن حالت تیره"} title={theme === "dark" ? "حالت روشن" : "حالت تیره"}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="باز کردن منو">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main>
        <section className="hero hero-photo" aria-label="معرفی نشریه پردازه">
          <img className="hero-background-image" src={`${import.meta.env.BASE_URL}images/faculty-building-illustration.webp`} alt="تصویرسازی هنری ساختمان دانشکده" />
          <div className="hero-photo-layer" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-overline"><span /> دانشگاه صنعتی شاهرود</div>
            <h1>پردازه</h1>
            <span className="hero-accent-line" />
            <h2>نشریه دانشکده مهندسی کامپیوتر</h2>
            <p>روایت اندیشه‌ها و تجربه‌های دانشجویی؛ از دل دانشکده تا دنیای فناوری.</p>
            <img
              className="mobile-hero-image"
              src={`${import.meta.env.BASE_URL}images/faculty-building-illustration.webp`}
              alt="تصویرسازی هنری ساختمان دانشکده"
            />
            <a className="primary-link" href="#archive">رفتن به آرشیو <ArrowUpLeft size={18} /></a>
            <div className="hero-issue-links" aria-label="آخرین شماره‌های نشریه">
              {issues.map((issue) => (
                <a className={`hero-issue ${issue.number === "11" ? "hero-issue-latest" : ""}`} href={issue.href} target="_blank" rel="noreferrer" key={issue.number}>
                  <span className="hero-issue-no" aria-hidden="true">{issue.number}</span>
                  <span className="hero-issue-cover"><img src={`${import.meta.env.BASE_URL}${issue.cover}`} alt={`جلد ${issue.title}`} /></span>
                  <span className="hero-issue-info">
                    <small className="hero-issue-label">{issue.number === "11" ? "آخرین شماره منتشرشده" : "آرشیو نشریه"}</small>
                    <strong>{issue.title}</strong>
                    <small className="hero-issue-date">{issue.date}</small>
                    <span className="hero-issue-open">مشاهده شماره <ArrowUpLeft size={14} /></span>
                  </span>
                  <span className="hero-issue-arrow"><ArrowLeft size={17} /></span>
                </a>
              ))}
            </div>
          </div>
          <div className="hero-foot"><span>PARDAZEH JOURNAL</span><span>دانشکده مهندسی کامپیوتر</span></div>
        </section>

        <ArchiveSection />

        <section className="upcoming section-wrap">
          <div className="upcoming-item" id="podcasts">
            <span className="upcoming-number">2</span>
            <div className="upcoming-main">
              <span className="section-kicker">PODCAST</span>
              <h2>پادکست</h2>
            </div>
            <span className="coming-soon">به‌زودی</span>
          </div>
          <div className="upcoming-item" id="collaborations">
            <span className="upcoming-number">3</span>
            <div className="upcoming-main">
              <span className="section-kicker">COLLABORATIONS</span>
              <h2>همکاری‌ها</h2>
            </div>
            <span className="coming-soon">به‌زودی</span>
          </div>
        </section>
      </main>

<section className="telegram-invite" id="telegram-invite" dir="rtl">
  <div className="telegram-invite__content">
    <span className="telegram-invite__eyebrow">
      <span className="telegram-invite__dot" />
      همراه پردازه باش
    </span>

    <h2>پردازه فقط به نشریه محدود نمی‌شه!</h2>

    <p className="telegram-invite__description">
      از دنیای تکنولوژی عقب نمون؛ از اخبار و اتفاقات تازه
      گرفته تا میم‌های کامپیوتری و تصاویر جذاب دنیای فناوری،
      همه رو توی کانال تلگرام پردازه دنبال کن.
    </p>

    <div className="telegram-invite__bottom">
      <div className="telegram-invite__community">
        <span className="telegram-invite__community-title">
          بیشتر در ارتباط باشیم؟
        </span>
        <span className="telegram-invite__handle">
          @pardazehJournal
        </span>
      </div>

      <a
        className="telegram-invite__button"
        href="https://t.me/pardazehJournal"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.8 3.2 18.5 20c-.25 1.18-.9 1.47-1.82.91l-5.03-3.71-2.43 2.34c-.27.27-.5.5-1.02.5l.36-5.12 9.32-8.42c.4-.36-.09-.56-.62-.2L5.73 13.42.78 11.87c-1.08-.34-1.1-1.08.23-1.58L20.37 2.7c.9-.33 1.69.22 1.43.5Z" />
        </svg>
        عضویت در کانال پردازه
      </a>
    </div>
  </div>

  <div className="telegram-invite__visual" aria-hidden="true">
    <div className="telegram-invite__orbit telegram-invite__orbit--outer" />
    <div className="telegram-invite__orbit telegram-invite__orbit--inner" />
    <div className="telegram-invite__icon">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.8 3.2 18.5 20c-.25 1.18-.9 1.47-1.82.91l-5.03-3.71-2.43 2.34c-.27.27-.5.5-1.02.5l.36-5.12 9.32-8.42c.4-.36-.09-.56-.62-.2L5.73 13.42.78 11.87c-1.08-.34-1.1-1.08.23-1.58L20.37 2.7c.9-.33 1.69.22 1.43.5Z" />
      </svg>
    </div>
    <span className="telegram-invite__spark telegram-invite__spark--one">✳</span>
    <span className="telegram-invite__spark telegram-invite__spark--two">✦</span>
    <span className="telegram-invite__visual-label">STAY CONNECTED</span>
  </div>
</section>

      <footer className="footer" id="contact">
        <div className="footer-main section-wrap">
          <div className="footer-brand">
            <Brand />
            <p>دانشگاه صنعتی شاهرود</p>
          </div>
          <div className="footer-links">
            <span className="section-kicker">راه‌های ارتباطی</span>
            <a href="https://t.me/pardazehJournal" target="_blank" rel="noreferrer"><Send size={17} /> کانال نشریه پردازه <ArrowUpLeft size={14} /></a>
            <a href="https://t.me/CITSUT" target="_blank" rel="noreferrer"><Users size={17} /> انجمن علمی کامپیوتر <ArrowUpLeft size={14} /></a>
          </div>
        </div>
        <div className="footer-bottom section-wrap">
          <span>PARDAZEH JOURNAL</span>
          <a href="#home">بازگشت به بالا ↑</a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
