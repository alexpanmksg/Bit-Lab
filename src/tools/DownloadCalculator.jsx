import { useState } from 'react';
import PillGroup from '../components/PillGroup.jsx';
import { FIELDS, SOLVE_FOR, solveDownload } from '../lib/download.js';
import { raw } from '../lib/format.js';

/** 05 · Download calculator: solve for time, size or speed from the other two. */
export default function DownloadCalculator() {
  const [solveFor, setSolveFor] = useState('time');
  const [values, setValues] = useState({ size: '', speed: '', time: '' });
  const { result, unit, sub, work } = solveDownload(solveFor, values);

  return (
    <section className="tool columns columns--wide-gap" aria-label="Download calculator">
      <div className="column column--360 stack">
        <div>
          <span className="lbl">Solve for</span>
          <PillGroup
            label="Solve for"
            options={SOLVE_FOR.map((s) => ({ value: s.id, label: s.label }))}
            value={solveFor}
            onChange={setSolveFor}
            stretch
          />
        </div>

        {FIELDS.map((f) => {
          const solved = f.key === solveFor;
          return (
            <div key={f.key}>
              <label className="lbl" htmlFor={f.id}>
                {solved ? `${f.label} — solved` : f.label}
              </label>
              <input
                id={f.id}
                className={`inp${solved ? ' solved' : ''}`}
                value={solved ? (result === null ? '' : raw(result)) : values[f.key]}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                readOnly={solved}
                placeholder={solved ? '—' : f.placeholder}
                inputMode="decimal"
                autoComplete="off"
              />
            </div>
          );
        })}
      </div>

      <div className="column column--360 stack">
        <div className="result-card">
          <div className="result-card-top">
            <span className="lbl">Result</span>
            <span className="hatch result-card-hatch" aria-hidden="true" />
          </div>
          <div>
            <div className="result-value">{result === null ? '—' : raw(result)}</div>
            <div className="result-meta">
              <span>{result === null ? 'Fill in two values' : unit}</span>
              <span>{sub}</span>
            </div>
          </div>
        </div>
        <div className="work">
          <div className="lbl">Working</div>
          <div className="mono working-text">{work}</div>
        </div>
      </div>
    </section>
  );
}
