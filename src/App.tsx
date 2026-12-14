import { useEffect, useState } from 'react';
import { Header, NAV_ITEMS } from './components/Header';
import { ProjectCard } from './components/ProjectCard';
import { PORTFOLIO } from './data/portfolio';

export function App() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="page-shell">
      <Header activeId={activeId} />

      <main>
        {/* 01 / HERO */}
        <section className="section hero-section" aria-label="プロフィール概要">
          <div className="container">
            <div className="hero-meta">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {PORTFOLIO.meta.status}
              </span>
              <span className="meta-location">{PORTFOLIO.meta.location}</span>
            </div>

            <h1 className="hero-name">{PORTFOLIO.hero.name}</h1>
            <p className="hero-role">{PORTFOLIO.hero.role}</p>
            <p className="hero-headline">{PORTFOLIO.hero.headline}</p>

            <div className="hero-actions">
              <a href={PORTFOLIO.hero.primaryCta.href} className="btn btn-primary btn-lg">
                {PORTFOLIO.hero.primaryCta.label}
              </a>
              <a
                href={PORTFOLIO.hero.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-lg"
              >
                {PORTFOLIO.hero.secondaryCta.label} ↗
              </a>
            </div>

            <div className="facts-grid">
              {PORTFOLIO.hero.facts.map((fact) => (
                <div key={fact.label} className="fact-card">
                  <div className="fact-label">{fact.label}</div>
                  <div className="fact-value">{fact.value}</div>
                  <div className="fact-detail">{fact.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / ABOUT & STRENGTHS */}
        <section id="about" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">01 / About &amp; Strengths</span>
              <h2 className="section-title">銀行員の経験 × AI / Web 開発の強み</h2>
              <p className="section-lead">{PORTFOLIO.about.lead}</p>
            </div>

            <div className="about-prose">
              {PORTFOLIO.about.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="strengths-grid">
              {PORTFOLIO.about.strengths.map((item) => (
                <article key={item.title} className="strength-card">
                  <span className="strength-tag">{item.tag}</span>
                  <h3 className="strength-title">{item.title}</h3>
                  <p className="strength-desc">{item.description}</p>
                </article>
              ))}
            </div>

            <div className="background-grid">
              <div className="info-panel">
                <h3 className="panel-title">経歴</h3>
                <div className="timeline-list">
                  {PORTFOLIO.about.timeline.map((entry) => (
                    <div key={entry.title} className="timeline-item">
                      <span className="timeline-period">{entry.period}</span>
                      <div className="timeline-body">
                        <div className="timeline-title">{entry.title}</div>
                        <div className="timeline-subtitle">{entry.subtitle}</div>
                        <p className="timeline-summary">{entry.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="info-panel">
                <h3 className="panel-title">資格</h3>
                <ul className="cert-list">
                  {PORTFOLIO.about.certifications.map((cert) => (
                    <li key={cert.name} className="cert-item">
                      <span className="cert-name">{cert.name}</span>
                      <span className="cert-meta">
                        {cert.date && <span className="cert-date">{cert.date}</span>}
                        <span
                          className={`cert-badge ${
                            cert.status === '取得済' ? 'is-acquired' : 'is-studying'
                          }`}
                        >
                          {cert.status}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 03 / PROJECTS */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">02 / Projects</span>
              <h2 className="section-title">制作物</h2>
              <p className="section-lead">
                課題設定・データ分離・精度検証・使いやすさを意識して設計・実装した個人開発プロダクトです。
              </p>
            </div>

            <div className="projects-list">
              {PORTFOLIO.projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* 04 / SKILLS */}
        <section id="skills" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">03 / Skills</span>
              <h2 className="section-title">技術スタック</h2>
              <p className="section-lead">
                個人開発および検証を通じて実践している技術領域をカテゴリ別に整理しています。
              </p>
            </div>

            <div className="skills-grid">
              {PORTFOLIO.skills.map((group) => (
                <article key={group.category} className="skill-card">
                  <div className="skill-card-head">
                    <h3 className="skill-category">{group.category}</h3>
                    <p className="skill-summary">{group.summary}</p>
                  </div>
                  <div className="skill-tags">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / CONTACT & LINKS */}
        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">04 / Contact &amp; Links</span>
              <h2 className="section-title">リンク・お問い合わせ</h2>
              <p className="contact-lead">{PORTFOLIO.contact.lead}</p>
            </div>

            <div className="contact-list">
              {PORTFOLIO.contact.links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-row"
                >
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-main">
                    <span className="contact-value">{item.value}</span>
                    <span className="contact-note">{item.note}</span>
                  </span>
                  <span className="contact-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {PORTFOLIO.hero.name}
          </span>
          <span>Updated {PORTFOLIO.meta.updatedAt}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
