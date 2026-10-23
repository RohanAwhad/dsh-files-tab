/**
 * Files tab — lists the files presented in the viewed session and opens them in
 * the shipped right-sidebar viewer. Hand-written classic client module: no ESM
 * syntax, no build step, `react` from the browser module table only.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-files-tab',
  factory(require) {
    const React = require('react');

    const PLUGIN_ID = '@local/dsh-files-tab';
    const SLOT = 'conversation.view';
    const NS = 'filesTab';
    const PRESENTED = 'deliverables/presented';
    const FILE_ADDRESS_PREFIX = 'dsh-resource://file/';

    const en = {
      'empty.title': 'No files presented in this session yet.',
      'empty.hint': 'Files declared with the present tool appear here.',
      'backfill.running': 'Loading older files…',
      'backfill.incomplete': 'Some older files may be missing.',
      'status.previewError': 'Could not open this file.',
    };
    const zh = {
      'empty.title': '本会话尚未展示任何文件。',
      'empty.hint': '通过 present 工具声明的文件会显示在这里。',
      'backfill.running': '正在加载较早的文件…',
      'backfill.incomplete': '部分较早的文件可能缺失。',
      'status.previewError': '无法打开此文件。',
    };

    const CSS = `
.dsh-files-tab{display:flex;flex-direction:column;gap:6px;padding:8px 12px;color:var(--dsw-alias-label-primary);font-size:13px}
.dsh-files-tab-status{margin:0;color:var(--dsw-alias-label-secondary);font-size:12px}
.dsh-files-tab-empty{display:flex;flex-direction:column;gap:4px;padding:12px 4px}
.dsh-files-tab-empty-title{margin:0;color:var(--dsw-alias-label-primary);font-size:13px}
.dsh-files-tab-empty-hint{margin:0;color:var(--dsw-alias-label-secondary);font-size:12px}
.dsh-files-tab-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}
.dsh-files-tab-row{display:flex;flex-direction:column;gap:2px}
.dsh-files-tab-open{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;padding:6px 8px;border:0;border-radius:var(--dsw-radius-sm,4px);background:0 0;color:inherit;font:inherit;text-align:left;cursor:pointer}
.dsh-files-tab-open:hover{background:var(--dsw-alias-bg-layer-2)}
.dsh-files-tab-open:focus-visible{outline:1px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
.dsh-files-tab-name{color:var(--dsw-alias-label-primary);font-size:13px}
.dsh-files-tab-desc{color:var(--dsw-alias-label-secondary);font-size:12px}
.dsh-files-tab-error{padding:0 8px 2px;color:var(--dsw-alias-label-secondary);font-size:12px}
`;

    /** Stable empty event window used when the session has no binding yet. */
    const EMPTY_WINDOW = Object.freeze({
      entries: Object.freeze([]),
      hasMore: false,
      revision: 0,
      change: Object.freeze({ kind: 'replace', entries: Object.freeze([]) }),
    });
    const EMPTY_EVENT_SOURCE = Object.freeze({
      getSnapshot: () => EMPTY_WINDOW,
      subscribe: () => () => {},
    });

    /**
     * Validate one file declaration read from a Session log; copied from the
     * shipped deliverables predicates so both surfaces accept the same data.
     * @param value - decoded durable file entry.
     * @returns whether the entry carries a usable path and optional description.
     */
    function isPresentedFile(value) {
      if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
      const path = value.path;
      const description = value.description;
      return typeof path === 'string' && path.trim().length > 0 && (description === undefined || typeof description === 'string');
    }

    /**
     * Validate one delivery event before reading its file declarations.
     * @param value - decoded durable event data.
     * @returns whether the event identifies a turn, call, and file list.
     */
    function isPresentedData(value) {
      if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
      const turn = value.turn;
      const callId = value.callId;
      return typeof turn === 'number' && Number.isSafeInteger(turn) && turn >= 1 && typeof callId === 'string' && callId.length > 0 && Array.isArray(value.files);
    }

    /**
     * Fold the viewed session's event window into one row per exact declared
     * path: newest `(seq, index)` first, and the newest declaration's
     * description including its absence.
     * @param window - the viewed session's session event window.
     * @returns rows sorted by `(seq, index)` descending.
     */
    function foldRows(window) {
      const byPath = new Map();
      for (const entry of window.entries) {
        if (entry.type !== 'event') continue;
        const event = entry.event;
        if (event.type !== PRESENTED || !isPresentedData(event.data)) continue;
        const seq = event.seq;
        event.data.files.forEach((file, index) => {
          if (!isPresentedFile(file)) return;
          const previous = byPath.get(file.path);
          if (previous !== undefined && (seq < previous.seq || (seq === previous.seq && index <= previous.index))) return;
          byPath.set(file.path, { path: file.path, description: file.description, seq, index });
        });
      }
      const rows = [...byPath.values()];
      rows.sort((a, b) => (b.seq - a.seq) || (b.index - a.index));
      return rows;
    }

    /** Stable selector: the fold over one event window. */
    function selectRows(window) {
      return foldRows(window);
    }

    /** Stable selectors for the session snapshot fields the gate needs. */
    function selectOpenState(snapshot) {
      return snapshot.openState;
    }

    function selectHasMore(snapshot) {
      return snapshot.hasMore;
    }

    /**
     * Build the render model: the folded rows in order, each tagged with the
     * preview status of its path, plus `empty` for the fold.
     * @param rows - folded rows.
     * @param previewErrorPath - path whose preview failed, or null.
     * @returns the row models with an `empty` flag.
     */
    function rowModels(rows, previewErrorPath) {
      const models = rows.map((row) => ({
        path: row.path,
        description: row.description,
        seq: row.seq,
        index: row.index,
        status: row.path === previewErrorPath ? 'error' : 'ok',
      }));
      models.empty = rows.length === 0;
      return models;
    }

    /** Component-encode one id or path segment, keeping `:` literal for drive letters. */
    function encodeSegment(segment) {
      return encodeURIComponent(segment).replace(/%3A/gi, ':');
    }

    /** Encode a `/`-separated path segment by segment. */
    function encodePath(path) {
      return path.split('/').map(encodeSegment).join('/');
    }

    /** Whether a path uses a Windows drive or UNC prefix. */
    function isWindowsStylePath(value) {
      return /^[A-Za-z]:[/\\]/.test(value) || value.startsWith('\\\\');
    }

    /** Whether a path is absolute in either spelling the Host accepts. */
    function isAbsoluteWorkspacePath(path) {
      return path.startsWith('/') || isWindowsStylePath(path);
    }

    /**
     * Build the address of a file read through one Session.
     * @param sessionId - the Session whose workspace resolves the path.
     * @param path - absolute or workspace-relative path.
     * @returns the session-scoped `dsh-resource://file/…` address.
     */
    function sessionFileAddress(sessionId, path) {
      const normalized = path.replace(/\\/g, '/').replace(/^(?:\.\/)+/, '');
      return `${FILE_ADDRESS_PREFIX}session/${encodeSegment(sessionId)}/${encodePath(normalized)}`;
    }

    /**
     * Build the address for a path as a caller holds it: a relative path, or an
     * absolute path inside the Session's workspace, becomes a session-scoped
     * address; an absolute path outside it, or one whose workspace root is
     * unknown, keeps its absolute path in that Session's address.
     * @param sessionId - the Session the path is read in.
     * @param cwd - that Session's workspace root, when known.
     * @param path - absolute or workspace-relative path, in either spelling.
     * @returns the `dsh-resource://file/…` address.
     */
    function fileAddressFor(sessionId, cwd, path) {
      const normalized = path.replace(/\\/g, '/');
      if (!isAbsoluteWorkspacePath(normalized)) return sessionFileAddress(sessionId, normalized);
      const root = cwd === undefined ? '' : cwd.replace(/\\/g, '/').replace(/\/+$/, '');
      if (root !== '' && normalized === root) return sessionFileAddress(sessionId, '');
      if (root !== '' && normalized.startsWith(`${root}/`)) return sessionFileAddress(sessionId, normalized.slice(root.length + 1));
      return sessionFileAddress(sessionId, normalized);
    }

    /**
     * Trailing path segment, the part that identifies the file at a glance.
     * @param path - slash- or backslash-separated path.
     * @returns the final segment, or the whole string when separator-free.
     */
    function basename(path) {
      const at = Math.max(path.lastIndexOf('/'), path.lastIndexOf('\\'));
      return at === -1 ? path : path.slice(at + 1);
    }

    /**
     * Decide how this activation starts its backfill.
     * @param input - live session gate, window `hasMore`, and the started flag.
     * @returns `wait`, `page`, `complete`, or `incomplete`.
     */
    function startBackfill({ openState, hasMore, started }) {
      if (started === true) return 'wait';
      if (openState === 'open') return hasMore ? 'page' : 'complete';
      if (openState === 'error') return 'incomplete';
      return 'wait';
    }

    /** Whether the window grew: more entries, or an older first entry. */
    function grew(after, before) {
      if (after.count > before.count) return true;
      return typeof after.firstSeq === 'number' && typeof before.firstSeq === 'number' && after.firstSeq < before.firstSeq;
    }

    /**
     * Decide what one completed paging step means for the running loop.
     * @param input - window measurements before/after the page and the page result.
     * @returns `continue`, `complete`, or `incomplete`.
     */
    function nextBackfill({ before, after, pageResult }) {
      if (after.openState !== 'open') return 'incomplete';
      if (pageResult === 'error') return 'incomplete';
      if (!after.hasMore) return 'complete';
      if (!grew(after, before)) return 'incomplete';
      return 'continue';
    }

    /** Read the live session/window measurements used by one paging decision. */
    function measureWindow(snapshot, window) {
      return {
        openState: snapshot.openState,
        hasMore: window.hasMore,
        count: window.entries.length,
        firstSeq: window.entries.length === 0 ? undefined : window.entries[0].event.seq,
      };
    }

    /** The single authorized preview command boundary (INS-001). */
    function attemptPreview(openResource, address) {
      try {
        openResource(address);
        return 'ok';
      } catch (error) {
        console.error(`[${PLUGIN_ID}] could not open ${address}`, error);
        return 'error';
      }
    }

    /** The single authorized paging command boundary (INS-001). */
    async function attemptPage(loadOlder) {
      try {
        await loadOlder();
        return 'ok';
      } catch (error) {
        console.error(`[${PLUGIN_ID}] could not load older files`, error);
        return 'error';
      }
    }

    /**
     * Build the injected backfill command for one session binding. Every call
     * returns a fresh loop closure; the caller owns the `started` flag and the
     * cancel function.
     * @param binding - the viewed session binding.
     * @returns a `backfill({ started, onState })` function.
     */
    function makeBackfill(binding) {
      return ({ started, onState }) => {
        if (started.current) return () => {};
        started.current = true;
        let cancelled = false;
        const driver = async () => {
          while (!cancelled) {
            const before = measureWindow(binding.session.getSnapshot(), binding.eventSource.getSnapshot());
            const pageResult = await attemptPage(() => binding.session.loadOlder());
            if (cancelled) return;
            const after = measureWindow(binding.session.getSnapshot(), binding.eventSource.getSnapshot());
            const decision = nextBackfill({ before, after, pageResult });
            if (decision === 'continue') continue;
            onState(decision);
            return;
          }
        };
        void driver();
        return () => {
          cancelled = true;
        };
      };
    }

    /** The pure presentational half: emits the Files view DOM from a row model. */
    function FilesViewBody(props) {
      const { models, empty, backfill, onActivate, t } = props;
      const status = backfill === 'complete'
        ? null
        : React.createElement(
          'p',
          { className: 'dsh-files-tab-status', 'data-dsh-files-backfill-label': '' },
          t(backfill === 'running' ? 'backfill.running' : 'backfill.incomplete'),
        );
      const emptyState = empty
        ? React.createElement(
          'div',
          { className: 'dsh-files-tab-empty', 'data-dsh-files-empty': '' },
          React.createElement('p', { className: 'dsh-files-tab-empty-title' }, t('empty.title')),
          React.createElement('p', { className: 'dsh-files-tab-empty-hint' }, t('empty.hint')),
        )
        : null;
      const list = empty
        ? null
        : React.createElement(
          'ul',
          { className: 'dsh-files-tab-list' },
          ...models.map((row) => React.createElement(
            'li',
            {
              key: `${row.seq}:${row.index}:${row.path}`,
              className: 'dsh-files-tab-row',
              title: row.path,
              'data-dsh-files-row': '',
              'data-dsh-files-path': row.path,
              'data-dsh-files-seq': String(row.seq),
              'data-dsh-files-index': String(row.index),
            },
            React.createElement(
              'button',
              {
                type: 'button',
                className: 'dsh-files-tab-open',
                'aria-label': row.description === undefined ? basename(row.path) : `${basename(row.path)} — ${row.description}`,
                onClick: () => onActivate(row),
              },
              React.createElement('span', { className: 'dsh-files-tab-name' }, basename(row.path)),
              row.description === undefined
                ? null
                : React.createElement('span', { className: 'dsh-files-tab-desc' }, row.description),
              row.status === 'error'
                ? React.createElement(
                  'span',
                  { className: 'dsh-files-tab-error', 'data-dsh-files-status': 'error' },
                  t('status.previewError'),
                )
                : null,
            ),
          )),
        );
      return React.createElement(
        'div',
        {
          className: 'dsh-files-tab',
          'data-dsh-files-tab': '',
          'data-dsh-files-backfill': backfill,
          'aria-label': 'Files',
        },
        status,
        emptyState,
        list,
      );
    }

    /**
     * The stateful half: subscribes to the viewed session's window and snapshot,
     * owns the per-activation started flag and the single backfill loop, and
     * reduces them to FilesViewBody props.
     */
    function FilesView(props) {
      const { useEventWindow, useSession, t, backfill, preview } = props;
      const rows = useEventWindow(selectRows);
      const openState = useSession(selectOpenState);
      const hasMore = useSession(selectHasMore);
      const [backfillState, setBackfillState] = React.useState('running');
      const [previewErrorPath, setPreviewErrorPath] = React.useState(null);
      const started = React.useRef(false);
      const cancelRef = React.useRef(null);

      React.useEffect(() => {
        if (backfillState === 'complete' || backfillState === 'incomplete') return;
        const decision = startBackfill({ openState, hasMore, started: started.current });
        if (decision === 'wait') {
          setBackfillState('running');
          return;
        }
        if (decision === 'incomplete') {
          setBackfillState('incomplete');
          return;
        }
        if (decision === 'complete') {
          setBackfillState('complete');
          return;
        }
        cancelRef.current = backfill({ started, onState: setBackfillState });
      }, [openState, hasMore]);

      React.useEffect(() => () => {
        const cancel = cancelRef.current;
        cancelRef.current = null;
        if (cancel !== null) cancel();
      }, []);

      const models = rowModels(rows, previewErrorPath);
      return React.createElement(FilesViewBody, {
        models,
        empty: models.empty,
        backfill: backfillState,
        onActivate: (row) => {
          setPreviewErrorPath(preview(row.path) === 'error' ? row.path : null);
        },
        t,
      });
    }

    /** The injected face for one session binding. */
    function filesFace(ctx, sessionId) {
      const binding = ctx.sessions.binding(sessionId);
      return {
        hooks: { eventWindow: binding === undefined ? EMPTY_EVENT_SOURCE : binding.eventSource },
        backfill: binding === undefined ? () => () => {} : makeBackfill(binding),
        preview: (path) => {
          const cwd = ctx.sessions.list.getSnapshot().byId[sessionId]?.cwd;
          return attemptPreview(
            (address) => ctx.sidebarRight.openResource(address),
            fileAddressFor(sessionId, cwd, path),
          );
        },
      };
    }

    /** Register the style, dictionaries, and the one conversation view entry. */
    function apply(ctx) {
      ctx.effect(() => {
        const tag = document.createElement('style');
        tag.dataset.plugin = PLUGIN_ID;
        tag.textContent = CSS;
        document.head.appendChild(tag);
        return () => {
          tag.remove();
        };
      }, 'files-tab: styles');
      ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'files-tab: dictionaries');
      ctx.slots.inject(SLOT, () =>
        ctx.slots.register(
          {
            name: SLOT,
            id: 'files',
            order: 5,
            label: 'Files',
            locale: NS,
            inject: (sessionId) => filesFace(ctx, sessionId),
          },
          FilesView,
        ),
      );
    }

    return {
      inject: ['slots', 'sessions', 'sidebarRight', 'locale'],
      apply,
      testing: {
        foldRows,
        isPresentedData,
        isPresentedFile,
        fileAddressFor,
        basename,
        startBackfill,
        nextBackfill,
        attemptPreview,
        attemptPage,
        rowModels,
        FilesView,
        FilesViewBody,
      },
    };
  },
});
