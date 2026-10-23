/** Session event window fixtures shaped like the shipped contract (§4.1 I-1). */

export function presentedEntry(seq, files, extra = {}) {
  return {
    type: 'event',
    event: {
      type: 'deliverables/presented',
      seq,
      data: { turn: 1, callId: `call-${seq}`, files, ...extra },
    },
  };
}

export function transientEntry(seq, event = undefined) {
  return {
    type: 'transient',
    event: event ?? {
      type: 'assistant/live-chunk',
      seq,
      time: 0,
      data: { attemptId: 'attempt-1', turn: 1, step: 1, chunk: { kind: 'text', text: '…' } },
    },
  };
}

export function otherEventEntry(seq, type = 'assistant/message', data = {}) {
  return { type: 'event', event: { type, seq, data } };
}

export function eventWindow(entries, hasMore = false, revision = 1) {
  return { entries, hasMore, revision, change: { kind: 'replace', entries } };
}
