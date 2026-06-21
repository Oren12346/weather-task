import { useEffect, useMemo, useState } from "react";
import "./History.css";

type HistoryRow = {
  dateTime: string;
  city: string;
  country: string;
};

const HISTORY_KEY = "weatherHistory";

function readHistorySafe(): HistoryRow[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY) || "[]";
    const parsed = JSON.parse(raw) as HistoryRow[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function clearHistorySafe() {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}

export default function History() {
  const [rows, setRows] = useState<HistoryRow[]>([]);

  useEffect(() => {
    setRows(readHistorySafe());
  }, []);

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const ta = Date.parse(a.dateTime);
      const tb = Date.parse(b.dateTime);
      if (!Number.isFinite(ta) || !Number.isFinite(tb)) return 0;
      return tb - ta;
    });
    return copy;
  }, [rows]);

  function handleClear() {
    clearHistorySafe();
    setRows([]);
  }

  return (
    <div className="history">
      <div className="pageHero">
        <div>
          <h1 className="pageHero__title">Search History</h1>
          <p className="pageHero__sub">
            A list of searches performed from the Home page.
          </p>
        </div>

        <button
          className="btn btn--ghost"
          onClick={handleClear}
          disabled={rows.length === 0}
          type="button"
        >
          Clear
        </button>
      </div>

      {sortedRows.length === 0 ? (
        <div className="panelLite">
          <div className="empty">
            <div className="empty__icon">🕘</div>
            <div className="empty__title">No searches yet</div>
            <div className="empty__sub">Go to Home and select a city.</div>
          </div>
        </div>
      ) : (
        <div className="panelLite">
          <table className="table">
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>City</th>
                <th>Country</th>
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((r, i) => (
                <tr key={`${r.dateTime}-${r.city}-${i}`}>
                  <td>{r.dateTime}</td>
                  <td>{r.city}</td>
                  <td>{r.country}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
