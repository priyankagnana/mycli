import * as fs from 'fs';
import * as path from 'path';
import { z } from 'zod';
import { BaseCommand, CommandOptions } from '../Command';
import { printSuccess, printError, printInfo, printDim } from '../utils/logger';
import { validateOrThrow } from '../utils/validator';

const argsSchema = z.object({ path: z.string().min(1) });
const optionsSchema = z.object({ json: z.boolean().optional() });

export class FileInfoCommand extends BaseCommand {
  readonly name = 'fileinfo';
  readonly description = 'Show file stats and size for the given path';
  readonly usage = 'mycli fileinfo <path> [--json]';

  async run(args: string[], options?: CommandOptions): Promise<void> {
    const parsed = validateOrThrow(argsSchema, { path: args[0] });
    const opts = options ? validateOrThrow(optionsSchema, options) : {};
    const filePath = parsed.path;
    const resolved = path.resolve(filePath);
    if (!fs.existsSync(resolved)) {
      printError(`File not found: ${resolved}`);
      process.exit(1);
    }
    const stat = fs.statSync(resolved);
    const isFile = stat.isFile();
    if (opts.json) {
      console.log(
        JSON.stringify(
          {
            path: resolved,
            type: isFile ? 'file' : 'directory',
            size: stat.size,
            modified: stat.mtime.toISOString(),
          },
          null,
          2
        )
      );
      return;
    }
    printDim(`Path: ${resolved}`);
    printInfo(`Type: ${isFile ? 'File' : 'Directory'}`);
    printSuccess(`Size: ${stat.size} bytes`);
    printDim(`Modified: ${stat.mtime.toISOString()}`);
  }
}
