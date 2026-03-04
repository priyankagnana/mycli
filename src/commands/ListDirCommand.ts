import * as fs from 'fs';
import * as path from 'path';
import { z } from 'zod';
import { BaseCommand, CommandOptions } from '../Command';
import { printSuccess, printError, printDim } from '../utils/logger';
import { validateOrThrow } from '../utils/validator';

const optionsSchema = z.object({ all: z.boolean().optional() });

export class ListDirCommand extends BaseCommand {
  readonly name = 'listdir';
  readonly description = 'List directory contents for the given path';
  readonly usage = 'mycli listdir [path] [--all]';

  async run(args: string[], options?: CommandOptions): Promise<void> {
    const dirPath = args[0] ?? '.';
    const opts = options ? validateOrThrow(optionsSchema, options) : {};
    const resolved = path.resolve(dirPath);
    if (!fs.existsSync(resolved)) {
      printError(`Directory not found: ${resolved}`);
      process.exit(1);
    }
    const stat = fs.statSync(resolved);
    if (!stat.isDirectory()) {
      printError(`Not a directory: ${resolved}`);
      process.exit(1);
    }
    const entries = fs.readdirSync(resolved, { withFileTypes: true });
    const toShow = opts.all ? entries : entries.filter((e) => !e.name.startsWith('.'));
    for (const e of toShow) {
      const suffix = e.isDirectory() ? '/' : '';
      printDim(e.name + suffix);
    }
  }
}
