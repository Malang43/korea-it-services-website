// Compatibility entrypoint. The daily launch calendar supersedes the former fifteen-week plan.
if(process.argv[2]&&!['--release','--activation'].includes(process.argv[2]))throw Error('Use node scripts/prepare-daily-launch-calendar.mjs [--release <actual-ISO-instant>] [--activation <approved-ISO-instant>]. Legacy positional/--planning-after arguments are no longer supported.');
await import('./prepare-daily-launch-calendar.mjs');
