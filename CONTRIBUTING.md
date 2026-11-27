# Contributing to HexOS

Thank you for wanting to help. HexOS is a web-based operating system experience, live at [os.hexos.rf.gd](https://os.hexos.rf.gd/). This repository holds its documentation, community files, issue tracker and a small dependency-free starter browser shell.

Everyone taking part must follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to help

- **Report a bug** using the [bug report form](https://github.com/kkaixzz/HexOS/issues/new?template=bug_report.yml)
- **Suggest a feature** using the [feature request form](https://github.com/kkaixzz/HexOS/issues/new?template=feature_request.yml)
- **Improve the docs**, see the [documentation label](https://github.com/kkaixzz/HexOS/labels/documentation)
- **Pick up an issue**, start with [good first issue](https://github.com/kkaixzz/HexOS/labels/good%20first%20issue) or [help wanted](https://github.com/kkaixzz/HexOS/labels/help%20wanted)
- **Ask a question** in [Discussions](https://github.com/kkaixzz/HexOS/discussions)

Found a security problem? Do not open a public issue. Follow [SECURITY.md](SECURITY.md).

## Before you start

1. Search the [open issues](https://github.com/kkaixzz/HexOS/issues) to avoid duplicates.
2. For anything bigger than a small fix, comment on the issue (or open one) so we can agree on the approach before you spend time on it.
3. Never include passwords, keys, tokens, email addresses or other personal information in issues, pull requests, screenshots or commits.

## Development setup

You need [Node.js](https://nodejs.org/) with npm (version 20 is recommended) and Git.

```bash
git clone https://github.com/<your-username>/HexOS.git
cd HexOS
npm start
```

`npm start` runs `npx serve .` and prints a local address. There is no build step, and you can also open `index.html` directly.

Run the check before every commit:

```bash
npm run lint
```

This runs `node --check src/app.js` and catches JavaScript syntax errors.

## Making a change

1. Fork the repository and create a branch from `main`:
   `git checkout -b fix/localhost-input` (use `fix/`, `feat/`, `docs/` or `chore/` prefixes).
2. Make your change. Keep it focused: one topic per pull request.
3. Test it in a browser. Try a normal URL, a search phrase, several tabs and bookmarks.
4. Run `npm run lint`.
5. Update the docs and [CHANGELOG.md](CHANGELOG.md) (under **Unreleased**) when behaviour changes.
6. Open a pull request using the template and link the issue it closes, for example `Closes #10`.

## Code style

The starter shell follows the style already in `src/app.js`:

- Plain JavaScript with `'use strict'`, no frameworks and no runtime dependencies
- Two-space indentation, semicolons and single quotes
- Small functions with clear names, and `const` or `let` instead of `var`
- Build page content with `textContent` and DOM APIs, not `innerHTML`, so page data can never inject markup
- Keep CSS in `src/styles.css` and reuse the existing CSS variables
- Keep controls keyboard accessible and give icon buttons an `aria-label`

## Commit messages

Write a short summary in the imperative mood, with an optional prefix:

```text
fix: open localhost addresses instead of searching
docs: explain bookmark storage
chore: update dependabot schedule
```

## Documentation rules

- Describe only features that exist. No placeholder text and no invented claims.
- Say whether a section is about the live app or about the starter shell.
- Only add screenshots you have checked for personal information.

## Pull request review

The maintainer ([@kkaixzz](https://github.com/kkaixzz)) reviews every pull request, as set in [CODEOWNERS](.github/CODEOWNERS). Expect questions and small change requests. Reviews are done as time allows.

## License

By contributing you agree that your contribution is released under the [MIT License](LICENSE).
