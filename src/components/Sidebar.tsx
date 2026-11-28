import { PORTFOLIO } from '../data/portfolio';

export interface NavItem {
  id: string;
  num: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', num: '01', label: 'Overview' },
  { id: 'about', num: '02', label: 'About & Strengths' },
  { id: 'learning', num: '03', label: 'Learning Stack' },
  { id: 'works', num: '04', label: 'Works & Practice' },
  { id: 'career', num: '05', label: 'Career' },
  { id: 'output', num: '06', label: 'Study Notes' },
  { id: 'contact', num: '07', label: 'Contact' },
];

interface SidebarProps {
  activeId: string;
}

export function Sidebar({ activeId }: SidebarProps) {
  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="doc-sidebar" aria-label="目次ナビゲーション">
        <div>
          <div className="sidebar-brand">
            <a href="#overview" className="brand-id">
              <span className="brand-mark">&gt;_</span>
              <span>{PORTFOLIO.meta.docTitle}</span>
            </a>
            <p className="brand-role">{PORTFOLIO.profile.role}</p>
          </div>

          <nav style={{ marginTop: 28 }} aria-label="セクション一覧">
            <div className="sidebar-nav-label">Contents</div>
            <ul className="sidebar-nav">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`sidebar-link ${activeId === item.id ? 'active' : ''}`}
                    aria-current={activeId === item.id ? 'location' : undefined}
                  >
                    <span className="sidebar-link-num">{item.num}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-meta">
            <div>{PORTFOLIO.meta.location}</div>
            <div>{PORTFOLIO.meta.version}</div>
          </div>
        </div>
      </aside>

      {/* Mobile Sticky Header */}
      <header className="mobile-header">
        <div className="mobile-header-top">
          <a href="#overview" className="brand-id">
            <span className="brand-mark">&gt;_</span>
            <span>{PORTFOLIO.meta.docTitle}</span>
          </a>
          <span className="location-tag">{PORTFOLIO.meta.version}</span>
        </div>
        <nav className="mobile-nav" aria-label="セクション一覧">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link ${activeId === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
