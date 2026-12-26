export type CompareTableData = { name: string; columns: string[]; rows: Array<{ label: string; values: string[] }> };

export function CompareTable({ table }: { table: CompareTableData }) {
  return <div className="compare-scroll" role="region" aria-label={table.name} tabIndex={0}><table className="compare-table">
    <thead><tr><td />{table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
    <tbody>{table.rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, index) => <td key={table.columns[index]}>{value}</td>)}</tr>)}</tbody>
  </table></div>;
}
