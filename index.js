'use strict';

const USAGE = 'Usage: node index.js <title> [body]\n';

function formatNote(title, body = '') {
  if (typeof title !== 'string' || typeof body !== 'string') {
    throw new TypeError('Title and body must be strings.');
  }
  const heading = title.trim();
  if (!heading || /[\r\n]/.test(heading)) {
    throw new Error('Title must be one non-empty line.');
  }
  const text = body.replace(/\r\n?/g, '\n').trim();
  return `# ${heading}\n${text ? `\n${text}\n` : ''}`;
}

function run(args, out = process.stdout, err = process.stderr) {
  if (args.length === 1 && args[0] === '--help') {
    out.write(USAGE);
    return 0;
  }
  if (args.length < 1 || args.length > 2) {
    err.write(USAGE);
    return 1;
  }
  let note;
  try {
    note = formatNote(args[0], args[1]);
  } catch (error) {
    err.write(`${error.message}\n`);
    return 1;
  }
  out.write(note);
  return 0;
}

module.exports = { formatNote, run };

if (require.main === module) {
  process.exitCode = run(process.argv.slice(2));
}
