const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('en-IN') : v);

// One spec table. Long tables scroll sideways on phones; the first column stays put.
export function SpecTable({ table, caption }) {
  const n = table.cols.length;
  return (
    <div className="e-table-wrap" tabIndex={0} role="region" aria-label={caption || table.label}>
      <table className="e-table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            <th scope="col">Parameter</th>
            {table.cols.map((c) => <th scope="col" key={c}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([label, ...vals], r) => (
            // A row whose values are all empty is a group heading (e.g. "Battery port").
            vals.every((v) => v === '') ? (
              <tr key={label + r} className="grp"><th scope="colgroup" colSpan={n + 1}>{label}</th></tr>
            ) : (
              <tr key={label + r}>
                <th scope="row">{label}</th>
                {vals.map((v, i) => <td key={i}>{fmt(v)}</td>)}
              </tr>
            )
          ))}
          {(table.span || []).map(([label, v]) => (
            <tr key={label} className="span">
              <th scope="row">{label}</th>
              <td colSpan={n}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
