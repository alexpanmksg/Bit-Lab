import ResultBand from '../components/ResultBand.jsx';
import { groupNibbles } from '../lib/format.js';

const CHARACTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');

/**
 * 03 · ASCII lookup.
 * The selected character is the converter's input when it's in ASCII mode with one character,
 * so picking here also sets up the Base converter.
 */
export default function AsciiLookup({ converter, onPick, onOpenConverter }) {
  const selected = converter.mode === 'ascii' && converter.text.length === 1 ? converter.text : null;
  const code = selected ? selected.charCodeAt(0) : null;

  return (
    <section className="tool stack" aria-label="ASCII lookup">
      {selected && (
        <>
          <ResultBand
            cells={[
              { value: `'${selected}'`, caption: 'Character' },
              { value: String(code), caption: 'Decimal' },
              { value: groupNibbles(code.toString(2).padStart(8, '0')), caption: 'Binary', span: 2 },
              { value: '0x' + code.toString(16).toUpperCase(), caption: 'Hex' },
            ]}
          />
          <div className="align-end">
            <button type="button" className="pill" onClick={onOpenConverter}>
              Open in converter →
            </button>
          </div>
        </>
      )}

      <div className="ascii-grid">
        {CHARACTERS.map((ch) => (
          <button
            key={ch}
            type="button"
            className={`ascii${selected === ch ? ' on' : ''}`}
            onClick={() => onPick(ch)}
            aria-label={`${ch} is ${ch.charCodeAt(0)}`}
          >
            <span className="c">{ch}</span>
            <span className="d">{ch.charCodeAt(0)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
