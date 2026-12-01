import PillGroup from '../components/PillGroup.jsx';
import ResultBand from '../components/ResultBand.jsx';
import {
  MODES,
  bitGrid,
  divideByTwoSteps,
  flipBit,
  paddedBinary,
  parseValue,
  placeValueSum,
  textForMode,
  wordBreakdown,
} from '../lib/convert.js';
import { isPrintable, withCommas } from '../lib/format.js';

/**
 * 01 · Base converter.
 * `state` = { mode: 'dec'|'bin'|'hex'|'ascii', text } is owned by App (shared with the ASCII lookup).
 */
export default function BaseConverter({ state, onChange }) {
  const { mode, text } = state;
  const parsed = parseValue(text, mode);
  const value = parsed.error ? null : parsed.value;
  const valid = value !== null;
  const modeInfo = MODES.find((m) => m.id === mode);

  // Switching mode re-writes the current value in the new base.
  const changeMode = (nextMode) => onChange({ mode: nextMode, text: textForMode(value, nextMode) });

  const steps = divideByTwoSteps(value);
  const word = mode === 'ascii' && text.length > 1 ? wordBreakdown(text) : [];

  return (
    <section className="tool stack" aria-label="Base converter">
      <div className="row-wrap converter-input">
        <PillGroup
          label="Input type"
          options={MODES.map((m) => ({ value: m.id, label: m.label }))}
          value={mode}
          onChange={changeMode}
        />
        <div className="grow field">
          <label className="lbl" htmlFor="conv-in">
            {modeInfo.inputLabel}
          </label>
          <input
            id="conv-in"
            className="inp"
            value={text}
            onChange={(e) => onChange({ mode, text: e.target.value })}
            placeholder={modeInfo.placeholder}
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </div>

      {!valid && <p className="error">{parsed.error}</p>}

      {valid && (
        <ResultBand
          cells={[
            { value: withCommas(value), caption: 'Decimal' },
            { value: paddedBinary(value), caption: 'Binary', span: 2 },
            {
              value: '0x' + value.toString(16).toUpperCase(),
              caption: `Hex · ASCII ${isPrintable(value) ? `'${String.fromCharCode(value)}'` : '—'}`,
            },
          ]}
        />
      )}

      {valid && value <= 65535 && (
        <div className="bit-grid">
          {bitGrid(value).map(({ place, on }) => (
            <button
              key={place}
              type="button"
              className={`bit${on ? ' on' : ''}`}
              onClick={() => onChange(flipBit(value, place, on, mode))}
              aria-label={`Bit worth ${place}, currently ${on ? 1 : 0}`}
            >
              <span className="b">{on ? '1' : '0'}</span>
              <span className="p">{withCommas(place)}</span>
            </button>
          ))}
        </div>
      )}

      {valid && (
        <div className="row-wrap working-row">
          <div className="work work--wide">
            <div className="lbl">Place-value sum</div>
            <div className="mono sum-line">{placeValueSum(value)}</div>
          </div>

          {mode === 'dec' && steps.length > 0 && (
            <div className="work work--narrow">
              <div className="lbl">Divide by 2</div>
              {steps.map((st) => (
                <div className="mono step" key={st.line}>
                  <span>{st.line}</span>
                  <span className="accent">r {st.remainder}</span>
                </div>
              ))}
              <div className="steps-answer">
                Read remainders bottom → top: <span className="mono accent strong">{value.toString(2)}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {word.length > 0 && (
        <div className="word-breakdown">
          {word.map((w, i) => (
            <div className="word-char" key={i}>
              <div className="lbl">'{w.ch}'</div>
              <div className="mono strong">
                {w.dec} <span className="accent">{w.bin}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
