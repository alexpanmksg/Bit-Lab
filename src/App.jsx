import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import FullscreenButton from './components/FullscreenButton.jsx';
import { TOOLS } from './tools.js';
import BaseConverter from './tools/BaseConverter.jsx';
import MissingBitSolver from './tools/MissingBitSolver.jsx';
import AsciiLookup from './tools/AsciiLookup.jsx';
import StorageUnits from './tools/StorageUnits.jsx';
import DownloadCalculator from './tools/DownloadCalculator.jsx';

export default function App() {
  const [activeId, setActiveId] = useState('s01');

  // The converter's input lives here (not inside BaseConverter) because the
  // ASCII lookup reads and sets it too: picking a character there loads it
  // into the converter, and "Open in converter" switches tabs.
  const [converter, setConverter] = useState({ mode: 'dec', text: '46' });

  const tool = TOOLS.find((t) => t.id === activeId);

  return (
    <div className="app">
      <Sidebar activeId={activeId} onSelect={setActiveId} />

      <main className="panel">
        <header className="panel-header">
          <div className="panel-header-title">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="7" fill="var(--sage)" />
              <path d="M5 10.5 8 5l3 5.5" stroke="var(--bg)" strokeWidth="1.6" fill="none" />
            </svg>
            <span className="cap">Numeral systems control panel</span>
          </div>
          <FullscreenButton />
        </header>

        <div className="section-intro">
          <div className="section-intro-heading">
            <span className="cap muted">{tool.cap}</span>
            <h2 className="h2">{tool.title}</h2>
          </div>
          <p className="lead">{tool.lead}</p>
        </div>

        {/* Every tool stays mounted and inactive ones are hidden, so each keeps
            what you typed when you switch tabs and come back. */}
        <div className="tool-slot" hidden={activeId !== 's01'}>
          <BaseConverter state={converter} onChange={setConverter} />
        </div>
        <div className="tool-slot" hidden={activeId !== 's02'}>
          <MissingBitSolver />
        </div>
        <div className="tool-slot" hidden={activeId !== 's03'}>
          <AsciiLookup
            converter={converter}
            onPick={(ch) => setConverter({ mode: 'ascii', text: ch })}
            onOpenConverter={() => setActiveId('s01')}
          />
        </div>
        <div className="tool-slot" hidden={activeId !== 's04'}>
          <StorageUnits />
        </div>
        <div className="tool-slot" hidden={activeId !== 's05'}>
          <DownloadCalculator />
        </div>
      </main>
    </div>
  );
}
