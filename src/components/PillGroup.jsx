/**
 * A row of toggle buttons where exactly one is selected.
 *
 * @param {{ options: Array<{ value: any, label: string }>, value: any, onChange: (v) => void,
 *           label: string, stretch?: boolean }} props
 *   label   accessible name for the group
 *   stretch make every pill the same width and fill the row
 */
export default function PillGroup({ options, value, onChange, label, stretch = false }) {
  return (
    <div className={`pill-group${stretch ? ' pill-group--stretch' : ''}`} role="group" aria-label={label}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button key={String(o.value)} type="button" className={`pill${on ? ' on' : ''}`} aria-pressed={on} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
