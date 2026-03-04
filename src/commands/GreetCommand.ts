import * as readline from 'readline';
import { z } from 'zod';
import { BaseCommand, CommandOptions } from '../Command';
import { printSuccess, log } from '../utils/logger';
import { validateOrThrow } from '../utils/validator';

const optionsSchema = z.object({
  formal: z.boolean().optional(),
});

function ask(question: string): Promise<string> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve((answer || '').trim() || 'there');
    });
  });
}

export class GreetCommand extends BaseCommand {
  readonly name = 'greet';
  readonly description = 'Print a greeting (prompts for name if not provided)';
  readonly usage = 'mycli greet [name] [--formal]';

  async run(args: string[], options?: CommandOptions): Promise<void> {
    const opts = options ? validateOrThrow(optionsSchema, options) : {};
    let name = args[0]?.trim();
    if (!name) {
      name = await ask(log.dim("What's your name? "));
    }
    if (opts.formal) {
      printSuccess(`Good day, ${name}.`);
    } else {
      printSuccess(`Hello, ${name}!`);
    }
  }
}
