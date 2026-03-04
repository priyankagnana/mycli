import { z } from 'zod';
import { BaseCommand, CommandOptions } from '../Command';
import { printSuccess, printError } from '../utils/logger';
import { validateOrThrow } from '../utils/validator';

const argsSchema = z.object({
  expression: z.string().min(1, 'Expression required'),
});

export class CalcCommand extends BaseCommand {
  readonly name = 'calc';
  readonly description = 'Evaluate a simple math expression (e.g. 2+3, 10*5)';
  readonly usage = 'mycli calc <expression>';

  async run(args: string[], options?: CommandOptions): Promise<void> {
    const expr = args.join(' ').trim();
    try {
      validateOrThrow(argsSchema, { expression: expr || ' ' });
    } catch {
      printError('Usage: mycli calc <expression>');
      process.exit(1);
    }
    if (!expr) {
      printError('Usage: mycli calc <expression>');
      process.exit(1);
    }
    try {
      const sanitized = expr.replace(/[^0-9+\-*/().%\s]/g, '');
      const result = Function(`"use strict"; return (${sanitized})`)();
      if (typeof result !== 'number' || !Number.isFinite(result)) {
        throw new Error('Invalid result');
      }
      printSuccess(String(result));
    } catch {
      printError('Invalid expression. Use numbers and + - * / ( ) only.');
      process.exit(1);
    }
  }
}
