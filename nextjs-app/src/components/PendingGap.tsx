import React from 'react';

export interface PendingLike {
  id: string;
  ref: string;
  ask: string;
}

/**
 * Renders a fact still owed by GPL as a visible, deliberate gap.
 *
 * The point is that an unanswered question looks like an unanswered question,
 * both to the reviewer reading the draft and to anyone who accidentally gets
 * the page early. Never replace one of these with an estimate: on these
 * transparency pages an invented figure is the failure mode, not a blank.
 *
 * `title` carries the full ask so a reviewer can hover rather than cross-refer
 * to the data request workbook.
 */
export default function PendingGap({
  id,
  pending,
}: {
  id: string;
  pending: PendingLike[];
}) {
  const p = pending.find((x) => x.id === id);
  if (!p) return null;
  return (
    <span
      title={p.ask}
      style={{
        background: '#fbeeea',
        border: '1px dashed #b4472f',
        borderRadius: '4px',
        color: '#b4472f',
        padding: '2px 8px',
        fontSize: '0.85em',
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}
    >
      {p.ref}
    </span>
  );
}
