# DSH Files Tab

A standalone DeepSeek Harness Web UI plugin that adds a **Files** view to the session header. It lists the files declared with the `present` tool in the viewed session and opens them in the right-sidebar preview. Rows and the preview header also offer a download control.

## Usage

1. Open a session that contains presented files.
2. Select the **Files** tab beside the conversation view.
3. Click a row, or focus it and press **Enter** or **Space**, to open that file in the right-sidebar preview.
4. Use the download control on a row or in the preview header to download the file. Downloads use the host's existing `api/file` route; no new routes are added.

Files are session-scoped. The view reads the session's `deliverables/presented` projection and can load older history through the session's normal backfill. Very large downloads are still limited by the host's existing file limit.

## Install

Targets **DSH `^0.3.0-rc.5`**, Web UI.

```sh
dsh plugin --profile <profile> add @rohanawhad/dsh-files-tab
```

You can also install it from the **Plugins** page or from a profile whose plugin market index lists it.

The plugin has no runtime dependencies and ships its built client module. It adds one inert Host row and registers its UI from the browser bundle.

## Development

```sh
npm test
```

The unit tests cover the presented-file fold, row models, address/download helpers, selected-session scope, and registration contracts. The `integration/` harness contains the larger browser checks and is not part of the default test command.

## License

MIT © Rohan Awhad
