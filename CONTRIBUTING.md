# Contributing

Thank you for helping. Bug reports, translations and code are all welcome.

## Guidelines

- `firefox/` and `chrome/` are separate on purpose. Please do not merge them into shared source. If a change applies to both, make it in both.
- Keep the extension small. Discuss new permissions in an issue first.
- Write code, comments and commit messages in English.
- Add or update a test in `tests/` when behavior changes.

## Before opening a pull request

```bash
node --test tests/*.test.js
npx web-ext@8 lint --source-dir firefox
```

Also load the extension in the browser you changed and try a selection such as `C# & .NET`.

## Adding a language

1. Copy `_locales/en` to `_locales/<language code>` in `firefox/` and `chrome/`.
2. Translate each `message` value and keep the keys. Keep `extDescription` under 132 characters.
3. Run the tests. They check that every locale has the same keys.

## Releasing (maintainer)

1. Update `version` in the manifest of the browser being released.
2. Run `./scripts/package.sh`.
3. Upload the zip from `dist/`. Do not zip the repository folder, because it contains `.git`.
