import { useState } from 'react';
import { PRESETS, solvePattern } from '../lib/missingBits.js';

const HOW_TO = [
  <>
    Type the byte with letters for the unknown bits, e.g. <span className="mono accent">1010YYY0</span>.
  </>,
  <>Add the decimal it should equal, if the question gives one.</>,
  <>Every combination is listed here, and the one that fits is highlighted.</>,
];

/** 02 · Missing-bit solver. */
export default function MissingBitSolver() {
  const [pattern, setPattern] = useState('');
  const [target, setTarget] = useState('');
  const r = solvePattern(pattern, target);

  return (
    <section className="tool columns" aria-label="Missing-bit solver">
      <div className="column column--380 stack">
        <div>
          <span className="lbl">Load a pattern</span>
          <div className="row-wrap tight">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className="chip chip--mono"
                onClick={() => {
                  setPattern(p.pattern);
                  setTarget(p.target);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="row-wrap">
          <div className="field field--pattern">
            <label className="lbl" htmlFor="pat-in">
              Binary pattern
            </label>
            <input
              id="pat-in"
              className="inp"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="e.g. 101X0010"
              autoComplete="off"
              spellCheck="false"
            />
          </div>
          <div className="field field--target">
            <label className="lbl" htmlFor="pat-target">
              Target (optional)
            </label>
            <input
              id="pat-target"
              className="inp"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="e.g. 25"
              inputMode="numeric"
              autoComplete="off"
            />
          </div>
        </div>

        {r.error && <p className="error">{r.error}</p>}

        {r.valid && (
          <>
            <div className="answer">
              <div className={`answer-card${r.answerOk ? ' ok' : ''}`}>
                <span className="lbl">Answer</span>
                <span className="answer-value">{r.answer}</span>
              </div>
              <div className="answer-hatch hatch" aria-hidden="true" />
            </div>
            <div className="hint">{r.hint}</div>
          </>
        )}
      </div>

      {r.pattern.length === 0 && (
        <ol className="column column--420 how-to">
          {HOW_TO.map((step, i) => (
            <li key={i}>
              <span className="mono accent how-to-num">{String(i + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}

      {r.valid && (
        <div className="column column--420">
          <div className="prow prow--head">
            <span className="lbl">{r.unknowns || 'Unknowns'}</span>
            <span className="lbl">Full byte</span>
            <span className="lbl">Dec</span>
            <span />
          </div>
          {r.rows.map((row) => (
            <div className={`prow${row.match ? ' match' : ''}`} key={row.wild + row.dec}>
              <span className="mono prow-wild">{row.wild}</span>
              <span className="prow-chars">
                {row.chars.map((c, i) => (
                  <span key={i} className={`ch${c.wild ? ' wild' : ''}`}>
                    {c.c}
                  </span>
                ))}
              </span>
              <span className="prow-dec">{row.dec}</span>
              <span className="tag">{row.match ? 'MATCH' : ''}</span>
            </div>
          ))}
          {r.moreText && <p className="more">{r.moreText}</p>}
        </div>
      )}
    </section>
  );
}
