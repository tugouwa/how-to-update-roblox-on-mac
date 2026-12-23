"use client";

// The home board's symptom finder: pick what the Mac shows, press once, and
// the matched fix appears under the build table. The lookup runs the site's
// reference-query capability entirely in the browser (no network call) — the
// runner re-checks the published rows the table shows, and the note it returns
// lands in the result panel beside the fix. A new choice clears the old
// answer, so the panel always answers the symptom it names.

import { useState } from "react";
import { capabilityById, capabilityRunners } from "@/lib/capabilities";
import { inline } from "../Layout";
import { SiteEvents } from "../SiteEvents";
import { StatusTable } from "./StatusTable";
import type { UiStrings } from "@/lib/ui-strings";
import type { Dataset } from "@/lib/capability-runtime";

type SymptomKey = "loop" | "no-open" | "fails" | "today";

type Fix = { title: string; body: string };

export function SymptomFinder({
  t,
  caption,
  dataset,
}: {
  t: UiStrings;
  caption?: string;
  dataset: Dataset;
}) {
  const fixes: Record<SymptomKey, { label: string; fix: Fix }> = {
    loop: { label: t.symptomLoop, fix: { title: t.fixLoopTitle, body: t.fixLoopBody } },
    "no-open": { label: t.symptomNoOpen, fix: { title: t.fixNoOpenTitle, body: t.fixNoOpenBody } },
    fails: { label: t.symptomFails, fix: { title: t.fixFailsTitle, body: t.fixFailsBody } },
    today: { label: t.symptomToday, fix: { title: t.fixTodayTitle, body: t.fixTodayBody } },
  };
  const keys = Object.keys(fixes) as SymptomKey[];
  const [selected, setSelected] = useState<SymptomKey>("loop");
  const [state, setState] = useState<"idle" | "working" | "success" | "error">("idle");
  const [fix, setFix] = useState<Fix | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  async function run() {
    if (running) return;
    setRunning(true);
    setState("working");
    try {
      const contract = capabilityById("reference-query");
      const runner = capabilityRunners["reference-query"];
      const choice = fixes[selected];
      if (!runner || !choice) {
        setFix(null);
        setNote(null);
        setState("error");
        return;
      }
      const result = await runner(
        { query: choice.label },
        { params: contract?.params ?? {}, dataset },
      );
      setFix(choice.fix);
      setNote(
        result.status === "success" && result.table
          ? `${result.table.total} of ${dataset.rows.length} records serve`
          : result.detail ?? result.message ?? null,
      );
      setState("success");
    } catch {
      setFix(null);
      setNote(null);
      setState("error");
    } finally {
      setRunning(false);
    }
  }

  function change(value: string) {
    setSelected(value as SymptomKey);
    setFix(null);
    setNote(null);
    setState("idle");
  }

  return (
    <section
      id="build-board"
      className="ss-tool board"
      data-capability="reference-query"
      data-operation="dataset-query"
      data-state={state}
      data-error={state === "error" ? "no_match" : undefined}
      aria-label={t.boardLabel}
    >
      <SiteEvents />
      <p className="ss-hint board-hint">{inline(t.toolHint)}</p>
      <div className="ss-tool-body" data-split="">
        <div className="ss-tool-part board-answer">
          <StatusTable caption={caption} dataset={dataset} />
          {fix ? (
            <div className="ss-fix" role="status" aria-live="polite" data-tool-output="" data-state="success">
              <h3>{fix.title}</h3>
              <p>{fix.body}</p>
              {note ? <p className="ss-fix-note">{note}</p> : null}
            </div>
          ) : null}
          {state === "error" ? (
            <div className="ss-fix ss-fix-error" role="alert">
              <h3>{t.fixHeading}</h3>
              <p>{t.fixNoMatch}</p>
            </div>
          ) : null}
        </div>
        <div className="ss-tool-part board-controls">
          <label className="board-label" htmlFor="symptom-select">{t.symptomLabel}</label>
          <select
            id="symptom-select"
            className="ss-select"
            value={selected}
            data-empty="false"
            onChange={(event) => change(event.target.value)}
          >
            {keys.map((key) => (
              <option key={key} value={key}>{fixes[key].label}</option>
            ))}
          </select>
          <p className="ss-hint">{t.boardHint}</p>
          <button type="button" className="ss-primary board-run" data-jtbd-action="run" onClick={run}>
            {t.findFix}
          </button>
        </div>
      </div>
    </section>
  );
}
