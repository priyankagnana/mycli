import { z } from 'zod';
import { BaseCommand, CommandOptions } from '../Command';
import { printSuccess, printError } from '../utils/logger';
import { validateOrThrow } from '../utils/validator';

const argsSchema = z.object({
  text: z.string().min(1, 'At least one character required'),
});

export class ReverseCommand extends BaseCommand {
  readonly name = 'reverse';
  readonly description = 'Reverse the given text string';
  readonly usage = 'mycli reverse <text...>';

  async run(args: string[], options?: CommandOptions): Promise<void> {
    const text = args.join(' ').trim();
    try {
      validateOrThrow(argsSchema, { text });
    } catch {
      printError('Usage: mycli reverse <text...>');
      process.exit(1);
    }
    printSuccess(text.split('').reverse().join(''));
  }
}
