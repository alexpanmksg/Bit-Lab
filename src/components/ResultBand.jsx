/**
 * The orange results band: one cell per value with a small caption under it.
 * Each cell takes `span` columns (default 1), so a wide value like binary can get 2.
 *
 * @param {{ cells: Array<{ value: string, caption: string, span?: number }> }} props
 */
export default function ResultBand({ cells }) {
  const columns = cells.map((c) => `minmax(0, ${c.span || 1}fr)`).join(' ');
  return (
    <div className="band" style={{ '--band-columns': columns }}>
      {cells.map((c) => (
        <div className="cell" key={c.caption}>
          <span className="v">{c.value}</span>
          <span className="k">{c.caption}</span>
        </div>
      ))}
    </div>
  );
}
