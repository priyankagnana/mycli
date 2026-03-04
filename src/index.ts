#!/usr/bin/env node

import { Command } from 'commander';
import { setCliOptions } from './utils/cliOptions';
import { CommandRegistry } from './CommandRegistry';
import { GreetCommand } from './commands/GreetCommand';
import { FileInfoCommand } from './commands/FileInfoCommand';
import { TimeCommand } from './commands/TimeCommand';
import { ReverseCommand } from './commands/ReverseCommand';
import { CalcCommand } from './commands/CalcCommand';
import { ListDirCommand } from './commands/ListDirCommand';
import { GitHubUserCommand } from './commands/GitHubUserCommand';
import { WeatherCommand } from './commands/WeatherCommand';
import { QuoteCommand } from './commands/QuoteCommand';
import { JokeCommand } from './commands/JokeCommand';

const pkg = require('../package.json') as { version: string };

const program = new Command();
const registry = new CommandRegistry();

registry.register(new GreetCommand());
registry.register(new FileInfoCommand());
registry.register(new TimeCommand());
registry.register(new ReverseCommand());
registry.register(new CalcCommand());
registry.register(new ListDirCommand());
registry.register(new GitHubUserCommand());
registry.register(new WeatherCommand());
registry.register(new QuoteCommand());
registry.register(new JokeCommand());

program
  .name('mycli')
  .description('SESD Workshop 2 - CLI tool with OOP structure')
  .version(pkg.version, '-V, --version', 'output the version number')
  .option('--no-color', 'disable colored output')
  .option('-v, --verbose', 'verbose output');

function run(
  name: string,
  args: string[],
  cmdOpts: Record<string, unknown>
): Promise<void> {
  const globalOpts = program.opts();
  setCliOptions({
    color: globalOpts.color,
    verbose: globalOpts.verbose,
  });
  return registry.run(name, args, { ...globalOpts, ...cmdOpts });
}

program
  .command('greet [name]')
  .description('Print a greeting (prompts for name if not provided)')
  .option('--formal', 'use formal greeting (e.g. "Good day, ...")')
  .action(async (name: string | undefined, opts: { formal?: boolean }) => {
    await run('greet', name ? [name] : [], opts);
  });

program
  .command('fileinfo <path>')
  .description('Show file stats and size for the given path')
  .option('-j, --json', 'output as JSON')
  .action(async (path: string, opts: { json?: boolean }) => {
    await run('fileinfo', [path], opts);
  });

program
  .command('time')
  .description('Show current date and time')
  .option('-i, --iso', 'ISO format only')
  .action(async (opts: { iso?: boolean }) => {
    await run('time', [], opts);
  });

program
  .command('reverse <text...>')
  .description('Reverse the given text string')
  .action(async (text: string[]) => {
    await run('reverse', text, {});
  });

program
  .command('calc <expression>')
  .description('Evaluate a simple math expression (e.g. 2+3, 10*5)')
  .action(async (expression: string) => {
    await run('calc', [expression], {});
  });

program
  .command('listdir [path]')
  .description('List directory contents for the given path')
  .option('-a, --all', 'include hidden entries (names starting with .)')
  .action(async (path: string | undefined, opts: { all?: boolean }) => {
    await run('listdir', path ? [path] : [], opts);
  });

program
  .command('github <username>')
  .description('Fetch GitHub user info for the given username')
  .option('-j, --json', 'output as JSON')
  .action(async (username: string, opts: { json?: boolean }) => {
    await run('github', [username], opts);
  });

program
  .command('weather <city...>')
  .description('Get current weather for a city (uses Open-Meteo)')
  .option('-u, --units <unit>', 'celsius or fahrenheit', 'celsius')
  .action(async (city: string[], opts: { units?: string }) => {
    await run('weather', city, opts);
  });

program
  .command('quote')
  .description('Fetch a random quote from Quotable API')
  .action(async () => {
    await run('quote', [], {});
  });

program
  .command('joke')
  .description('Fetch a random joke from the Joke API')
  .action(async () => {
    await run('joke', [], {});
  });

program.parse();