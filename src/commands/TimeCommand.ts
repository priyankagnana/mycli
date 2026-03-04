import { BaseCommand, CommandOptions } from '../Command';
import { printSuccess, printDim } from '../utils/logger';
import { validateOrThrow } from '../utils/validator';
import { z } from 'zod';

const optionsSchema = z.object({ iso: z.boolean().optional() });

export class TimeCommand extends BaseCommand {
  readonly name = 'time';
  readonly description = 'Show current date and time';
  readonly usage = 'mycli time [--iso]';

  async run(args: string[], options?: CommandOptions): Promise<void> {
    const opts = options ? validateOrThrow(optionsSchema, options) : {};
    const now = new Date();
    if (opts.iso) {
      printSuccess(now.toISOString());
    } else {
      printSuccess(now.toISOString());
      printDim(now.toString());
    }
  }
}
