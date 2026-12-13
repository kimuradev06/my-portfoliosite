import { PORTFOLIO } from '../data/portfolio';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface HeaderProps {
  activeId: string;
}

export function Header({ activeId }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-link" aria-label="ページ上部へ戻る">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">{PORTFOLIO.meta.siteName}</span>
        </a>

        <nav className="header-nav" aria-label="メインナビゲーション">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
              aria-current={activeId === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={PORTFOLIO.hero.secondaryCta.href}
          target="_blank"
          rel="noreferrer"
          className="header-github"
        >
          GitHub ↗
        </a>
      </div>
    </header>
  );
}
