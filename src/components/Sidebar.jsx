import { TOOLS, TOOL_GROUPS } from '../tools.js';
import Icon from './Icon.jsx';

/** The 3×3 pixel logo. Filled squares = 1, outlined = 0, orange centre. */
function Logo() {
  const outline = { fill: 'none', stroke: 'var(--sage)', strokeWidth: 2 };
  const cells = [
    [2, 2, 'fill'], [21, 2, 'line'], [40, 2, 'fill'],
    [2, 21, 'line'], [21, 21, 'accent'], [40, 21, 'line'],
    [2, 40, 'fill'], [21, 40, 'line'], [40, 40, 'fill'],
  ];
  return (
    <svg className="brand-logo" width="40" height="40" viewBox="0 0 56 56" aria-hidden="true">
      {cells.map(([x, y, kind]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="14"
          height="14"
          {...(kind === 'line' ? outline : { fill: kind === 'accent' ? 'var(--orange)' : 'var(--sage)' })}
        />
      ))}
    </svg>
  );
}

export default function Sidebar({ activeId, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <Logo />
        <div>
          <div className="brand-name">Bit Lab</div>
          <div className="brand-tagline">Conversions &amp; Calculations</div>
        </div>
      </div>

      <nav className="tool-nav" aria-label="Tools">
        {TOOL_GROUPS.map((group) => {
          const tools = TOOLS.filter((t) => t.group === group.id);
          const tone = group.id === 'conversion' ? 'o' : 'm';
          return (
            // --tab-count lets the phone layout put the group's tabs in one row.
            <div key={group.id} className={`tool-group tool-group--${group.id}`} style={{ '--tab-count': tools.length }}>
              <span className="tool-group-title">{group.title}</span>
              <span className="tool-group-bar" />
              {tools.map((t) => {
                const on = t.id === activeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`tab ${tone}${on ? ' on' : ''}`}
                    aria-current={on ? 'page' : undefined}
                    onClick={() => onSelect(t.id)}
                  >
                    <span className="n">{t.num}</span>
                    <Icon path={t.icon} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="cheat-sheet">
        <span className="cap muted">1 Byte = 8 bits</span>
        <span className="cap muted">1 KB = 1,024 Bytes</span>
      </div>

      <footer className="credits">
        <span className="credits-text">
          Built by <strong>Alex Pan</strong>
        </span>
        <a className="credits-link" href="https://www.linkedin.com/in/alexpanmk/" target="_blank" rel="noopener noreferrer">
          <Icon path="M4 9v11M4 4v.01M9 20v-6a4 4 0 0 1 8 0v6M9 9v11" size={14} />
          LinkedIn ↗
        </a>
      </footer>
    </aside>
  );
}
