// The build-status table the board and the version history share: one row per
// dated read of Roblox's version service, the Status cell carrying its stamp.
// The caption reads as a note above the table so it never scrolls away, and
// narrow screens scroll the columns inside their own box instead of squashing
// the build hash.

import type { Dataset } from "@/lib/capability-runtime";

const columnSlug = (column: string) =>
  column.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export function StatusTable({ caption, dataset }: { caption?: string; dataset: Dataset }) {
  return (
    <div className="ss-status-table">
      {caption ? <p className="ss-table-note">{caption}</p> : null}
      <div className="ss-table-wrap">
        <table className="ss-table">
          <thead>
            <tr>
              {dataset.columns.map((column) => (
                <th key={column} scope="col" className={`ss-col-${columnSlug(column)}`}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataset.rows.map((row, index) => (
              <tr key={index}>
                {row.cells.map((cell, cellIndex) => {
                  const column = dataset.columns[cellIndex] ?? "";
                  const isStatus = column.toLowerCase() === "status";
                  const isChecked = column.toLowerCase() === "checked";
                  return (
                    <td key={cellIndex} data-label={column} className={`ss-col-${columnSlug(column)}`}>
                      {isStatus ? (
                        <span className="ss-stamp" data-status={row.status ?? "working"}>{cell}</span>
                      ) : isChecked && row.sourceUrl ? (
                        <a href={row.sourceUrl} rel="noopener noreferrer">{cell}</a>
                      ) : (
                        cell
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
