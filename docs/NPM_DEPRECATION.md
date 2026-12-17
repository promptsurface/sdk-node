# Deprecating `@doclight/node` (prepared, not run)

Run this only after `@promptsurface/node` is published and installs cleanly. Requires an npm
account with publish rights on the `@doclight` scope and 2FA.

```bash
npm deprecate "@doclight/node@*" "Renamed to @promptsurface/node. Install @promptsurface/node instead: https://www.npmjs.com/package/@promptsurface/node"
```

Check afterwards:

```bash
npm view @doclight/node deprecated
```

Do not unpublish `@doclight/node`: existing lockfiles still resolve it.
