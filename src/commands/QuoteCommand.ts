import axios from 'axios';
import { BaseCommand } from '../Command';
import { printSuccess, printError, printDim } from '../utils/logger';

export class QuoteCommand extends BaseCommand {
  readonly name = 'quote';
  readonly description = 'Fetch a random quote from Quotable API';
  readonly usage = 'mycli quote';

  async run(args: string[], options?: Record<string, unknown>): Promise<void> {
    try {
      const { data } = await axios.get('https://api.quotable.io/random');
      printSuccess(`"${data.content}"`);
      printDim(`— ${data.author}`);
    } catch (err: unknown) {
      printError(err instanceof Error ? err.message : 'Request failed');
      process.exit(1);
    }
  }
}
