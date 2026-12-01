import { useState } from 'react';
import PillGroup from '../components/PillGroup.jsx';
import { BASES, UNITS, convertAmount, storageFacts } from '../lib/storage.js';

/** 04 · Storage units. */
export default function StorageUnits() {
  const [amount, setAmount] = useState('1');
  const [unit, setUnit] = useState('MB');
  const [base, setBase] = useState(1024);

  return (
    <section className="tool columns columns--wide-gap" aria-label="Storage units">
      <div className="column column--380 stack">
        <div className="tile-grid">
          {storageFacts(base).map((f) => (
            <div className={`tile${f.accent ? ' o' : ''}`} key={f.q}>
              <div className="tile-top">
                <span className="hatch tile-hatch" aria-hidden="true" />
                <span className="t">{f.q}</span>
              </div>
              <span className="num">{f.a}</span>
            </div>
          ))}
        </div>
        <PillGroup label="Multiplier" options={BASES} value={base} onChange={setBase} stretch />
      </div>

      <div className="column column--380 stack stack--18">
        <div>
          <label className="lbl" htmlFor="u-amt">
            Convert an amount
          </label>
          <input
            id="u-amt"
            className="inp"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            inputMode="decimal"
            autoComplete="off"
          />
        </div>
        <PillGroup label="From unit" options={UNITS.map((u) => ({ value: u.id, label: u.label }))} value={unit} onChange={setUnit} />
        <div className="unit-rows">
          {convertAmount(amount, unit, base).map((row) => (
            <div className={`urow${row.id === unit ? ' on' : ''}`} key={row.id}>
              <span className="cap muted">{row.label}</span>
              <span className="mono urow-value">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
