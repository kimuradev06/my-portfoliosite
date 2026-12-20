import type { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card" id={`project-${project.id}`}>
      <div className="project-header">
        <div className="project-meta">
          <span className="project-number">{project.number}</span>
          <span className="project-category">{project.category}</span>
          <span
            className={`visibility-badge ${
              project.visibility === 'private' ? 'is-private' : 'is-public'
            }`}
          >
            {project.visibilityNote}
          </span>
        </div>

        <h3 className="project-title">
          <span className="project-code-name">{project.name}</span>
          <span className="project-subtitle">{project.subtitle}</span>
        </h3>

        <p className="project-summary">{project.summary}</p>
      </div>

      <div className="project-section">
        <h4 className="project-section-label">
          {project.highlightsLabel ?? '設計の工夫・ポイント'}
        </h4>
        <div
          className={`project-highlights ${
            project.highlights.length === 3 ? 'is-three' : ''
          }`}
        >
          {project.highlights.map((item) => (
            <div key={item.title} className="project-highlight-item">
              <div className="project-highlight-title">{item.title}</div>
              <p className="project-highlight-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="project-footer">
        <div className="project-stack" aria-label="使用技術">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.links.length > 0 ? (
            project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`btn ${link.primary ? 'btn-primary' : 'btn-secondary'}`}
              >
                {link.label} ↗
              </a>
            ))
          ) : (
            <span className="private-note">
              Repository: Private（面接時にコード・デモ共有可能）
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
