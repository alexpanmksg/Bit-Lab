import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

const ENTER_ICON = 'M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6';
const EXIT_ICON = 'M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6';

/**
 * Toggles browser fullscreen for the whole page.
 * Some browsers (iPhone Safari) and embedded frames block it — then a short message is shown.
 */
export default function FullscreenButton() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  function toggle() {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
        return;
      }
      if (!document.fullscreenEnabled || !document.documentElement.requestFullscreen) {
        setBlocked(true);
        return;
      }
      document.documentElement
        .requestFullscreen()
        .then(() => setBlocked(false))
        .catch(() => setBlocked(true));
    } catch {
      setBlocked(true);
    }
  }

  return (
    <div className="fullscreen">
      {blocked && (
        <span className="fullscreen-error">Fullscreen is blocked here. Open the full-window view, then try again.</span>
      )}
      <button type="button" className={`fsbtn${isFullscreen ? ' on' : ''}`} onClick={toggle} aria-pressed={isFullscreen}>
        <Icon path={isFullscreen ? EXIT_ICON : ENTER_ICON} size={16} />
        <span>{isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}</span>
      </button>
    </div>
  );
}
