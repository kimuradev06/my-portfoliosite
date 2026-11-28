import { useEffect, useState } from 'react';
import { NAV_ITEMS, Sidebar } from './components/Sidebar';
import { PORTFOLIO, type LearningStatus } from './data/portfolio';

function statusBadgeClass(status: LearningStatus): string {
  if (status === '制作で使用') return 'status-pill used';
  if (status === '学習中') return 'status-pill learning';
  return 'status-pill next';
}

export function App() {
  const [activeId, setActiveId] = useState<string>('overview');
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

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
        rootMargin: '-12% 0px -70% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      window.setTimeout(() => setCopiedValue(null), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const githubLink = PORTFOLIO.contacts.find((c) => c.label === 'GitHub');
  const emailContact = PORTFOLIO.contacts.find((c) => c.copyable);

  return (
    <div className="doc-shell">
      <Sidebar activeId={activeId} />

      <main className="doc-main">
        {/* 01 / OVERVIEW */}
        <section id="overview" className="doc-section">
          <div className="status-row">
            <span className="status-badge">
              <span className="status-dot" />
              {PORTFOLIO.meta.status}
            </span>
            <span className="location-tag">{PORTFOLIO.meta.location}</span>
          </div>

          <h1 className="hero-name">{PORTFOLIO.profile.name}</h1>
          <p className="hero-role">{PORTFOLIO.profile.role}</p>
          <p className="hero-headline">{PORTFOLIO.profile.headline}</p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              お問い合わせ
            </a>
            {githubLink?.href && (
              <a href={githubLink.href} target="_blank" rel="noreferrer" className="btn">
                GitHub ↗
              </a>
            )}
            {emailContact && (
              <button
                type="button"
                className="btn"
                onClick={() => void handleCopy(emailContact.value)}
              >
                {copiedValue === emailContact.value
                  ? 'メールアドレスをコピーしました'
                  : `Email: ${emailContact.value}`}
              </button>
            )}
          </div>

          <div className="highlights-grid">
            {PORTFOLIO.profile.highlights.map((h) => (
              <div key={h.label} className="highlight-card">
                <div className="highlight-label">{h.label}</div>
                <div className="highlight-value">{h.value}</div>
                <div className="highlight-note">{h.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 / ABOUT & STRENGTHS */}
        <section id="about" className="doc-section">
          <div className="section-kicker">02 / About &amp; Strengths</div>
          <h2 className="section-title">エンジニアを目指す理由・前職で培った強み</h2>

          <div className="prose">
            {PORTFOLIO.profile.story.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <h3 className="subsection-title">銀行員時代の経験をエンジニア業務にどう活かすか</h3>
          <div className="principles-grid">
            {PORTFOLIO.profile.strengths.map((item) => (
              <div key={item.title} className="principle-card">
                <div className="principle-title">{item.title}</div>
                <p className="strength-line">
                  <span className="strength-tag">前職</span>
                  {item.fromBank}
                </p>
                <p className="strength-line">
                  <span className="strength-tag accent">今後</span>
                  {item.toInfra}
                </p>
              </div>
            ))}
          </div>

          <h3 className="subsection-title">資格・学習中の検定</h3>
          <ul className="cert-list">
            {PORTFOLIO.profile.certifications.map((cert) => (
              <li key={cert.name} className="cert-row">
                <span>{cert.name}</span>
                <span className="cert-right">
                  {cert.year && <span className="cert-year">{cert.year}</span>}
                  <span
                    className={`status-pill ${cert.status === '取得済' ? 'used' : 'learning'}`}
                  >
                    {cert.status}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 03 / LEARNING STACK */}
        <section id="learning" className="doc-section">
          <div className="section-kicker">03 / Learning Stack</div>
          <h2 className="section-title">学習中の技術・現在地</h2>
          <p className="section-lead">
            実務経験はまだありませんが、基礎を大切にしながら手を動かして検証・制作に取り組んでいます。
          </p>

          <div className="skill-groups">
            {PORTFOLIO.learning.map((group) => (
              <div key={group.category}>
                <h3 className="skill-group-title">{group.category}</h3>
                <div className="doc-table-wrap">
                  <table className="doc-table">
                    <thead>
                      <tr>
                        <th style={{ width: '30%' }}>Technology</th>
                        <th style={{ width: '16%' }}>Status</th>
                        <th>取り組んでいること</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.items.map((item) => (
                        <tr key={item.name}>
                          <td className="skill-tech-name">{item.name}</td>
                          <td>
                            <span className={statusBadgeClass(item.status)}>{item.status}</span>
                          </td>
                          <td className="skill-scope">{item.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / WORKS & PRACTICE */}
        <section id="works" className="doc-section">
          <div className="section-kicker">04 / Works &amp; Practice</div>
          <h2 className="section-title">制作物・学習アウトプット</h2>

          <div className="project-list">
            {PORTFOLIO.works.map((work) => (
              <article key={work.id} className="project-card">
                <div className="project-top-meta">
                  <span className="project-code">{work.code}</span>
                  <span>{work.period}</span>
                  <span>·</span>
                  <span>{work.type}</span>
                </div>

                <h3 className="project-title">{work.title}</h3>
                <p className="project-summary">{work.summary}</p>

                <div className="case-callout">
                  <strong>制作の目的：</strong>
                  {work.motivation}
                </div>

                <div className="subsection-mini">学んだこと・工夫した点</div>
                <ul className="doc-bullets">
                  {work.learnings.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>

                <div className="project-footer">
                  <div className="tag-list">
                    {work.stack.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {work.links && work.links.length > 0 && (
                    <div className="link-row">
                      {work.links.map((link) => (
                        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 05 / CAREER */}
        <section id="career" className="doc-section">
          <div className="section-kicker">05 / Career</div>
          <h2 className="section-title">これまでの経歴</h2>

          <div className="career-list">
            {PORTFOLIO.career.map((entry) => (
              <div key={entry.period + entry.organization} className="career-item">
                <div className="career-period">{entry.period}</div>
                <div>
                  <h3 className="career-company">{entry.organization}</h3>
                  <div className="career-role">{entry.role}</div>
                  <p className="career-summary">{entry.summary}</p>
                  <ul className="doc-bullets" style={{ marginBottom: 0 }}>
                    {entry.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06 / STUDY NOTES */}
        <section id="output" className="doc-section">
          <div className="section-kicker">06 / Study Notes</div>
          <h2 className="section-title">学習メモ・発信</h2>

          <ul className="writing-list">
            {PORTFOLIO.outputs.map((article) => (
              <li key={article.title} className="writing-row">
                <div className="writing-left">
                  <span className="writing-date">{article.date}</span>
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noreferrer"
                    className="writing-title"
                  >
                    {article.title} ↗
                  </a>
                </div>
                <span className="writing-platform">{article.platform}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 07 / CONTACT */}
        <section id="contact" className="doc-section">
          <div className="section-kicker">07 / Contact</div>
          <h2 className="section-title">連絡先・リンク</h2>
          <p className="contact-intro">
            採用のご連絡やカジュアル面談、学習に関するアドバイスなど、メールまたは各種SNSよりお気軽にご連絡ください。
          </p>

          <div className="contact-table">
            {PORTFOLIO.contacts.map((c) => (
              <div key={c.label} className="contact-row">
                <span className="contact-label">{c.label}</span>
                <span className="contact-value">{c.value}</span>
                <div className="contact-actions">
                  {c.copyable && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => void handleCopy(c.value)}
                    >
                      {copiedValue === c.value ? 'コピー済' : 'コピー'}
                    </button>
                  )}
                  {c.href && (
                    <a
                      href={c.href}
                      target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noreferrer"
                      className="btn btn-sm"
                    >
                      開く ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <footer className="doc-footer">
            <span>© {new Date().getFullYear()} {PORTFOLIO.profile.name}</span>
            <span>Built with Vite + React · Deployed on Cloudflare</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
