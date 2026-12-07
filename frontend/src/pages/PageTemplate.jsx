/** Starter layout for lower priority admin sections. Copy, rename, then replace the sample rows and fields. */
export default function PageTemplate({
  title = "New section",
  eyebrow = "Management",
  description = "Add a short explanation of what people can manage here.",
  columns = ["Name", "Details", "Status"],
  rows = [],
}) {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-subtitle">{description}</p>
        </div>
        <button className="primary-btn">
          ＋ Add {title.toLowerCase().replace(/s$/, "")}
        </button>
      </header>
      <div className="toolbar">
        <label className="search-box">
          <span>⌕</span>
          <input placeholder={`Search ${title.toLowerCase()}…`} />
        </label>
        <button className="secondary-btn">Filters</button>
      </div>
      <div className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.length ? (
                rows.map((row, index) => (
                  <tr key={row.id ?? index}>
                    {columns.map((column) => (
                      <td key={column}>{row[column.toLowerCase()] ?? "—"}</td>
                    ))}
                    <td>
                      <button className="text-btn">Edit</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length + 1} className="template-hint">
                    Your rows will appear here. Connect this page to an API or
                    pass sample rows as props.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
