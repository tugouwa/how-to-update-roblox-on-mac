import type { ReactNode } from "react";
import { inline } from "../Layout";

/**
 * A copy string is prose: a paragraph per blank-line block, its links live —
 * the same rule the kit's Layout applies to lead/copy props, kept here because
 * Layout keeps its own helper private. Frozen copy from content/*.json is
 * always rendered through this (or inline directly), never as a bare
 * expression, so markdown links become real anchors.
 */
export function paragraph(node: ReactNode): ReactNode {
  return typeof node === "string" || typeof node === "number"
    ? <>{String(node).split(/\n{2,}/).filter((text) => text.trim()).map((text, index) => <p key={index}>{inline(text)}</p>)}</>
    : node;
}
