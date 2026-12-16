# vault Pad

Turn a title and optional body into a small Markdown note. Node.js 18+, no dependencies.

## Usage

```sh
node index.js "Daily plan" "Finish the first draft."
mkdir -p notes
node index.js "Daily plan" "Finish the first draft." > notes/plan.md
node index.js --help
```

Output:

```markdown
# Daily plan

Finish the first draft.
```

Quote arguments containing spaces. Output goes to stdout; errors go to stderr with exit code 1. Shell redirection overwrites an existing file.

## Module

```js
const { formatNote } = require('./index.js');
const markdown = formatNote('Ideas', 'Keep it small.');
```

Titles must contain one non-empty line. Surrounding whitespace is trimmed, and body line endings become LF. Markdown content is preserved, not escaped.

## Tests

```sh
node test.js
```

Tests use only in-memory values and do not depend on timezone or the clock.

## Privacy

This is a formatter, not an encrypted vault. Generated notes are plaintext. The local `notes/` directory is ignored by Git; other output paths are not automatically ignored.

By Cakra Brooks, Sukabumi.
