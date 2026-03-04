import axios from 'axios';
import { BaseCommand } from '../Command';
import { printSuccess, printError } from '../utils/logger';

export class JokeCommand extends BaseCommand {
  readonly name = 'joke';
  readonly description = 'Fetch a random joke from the Joke API';
  readonly usage = 'mycli joke';

  async run(args: string[], options?: Record<string, unknown>): Promise<void> {
    try {
      const { data } = await axios.get('https://v2.jokeapi.dev/joke/Any?safe-mode');
      if (data.type === 'single') {
        printSuccess(data.joke);
      } else {
        printSuccess(data.setup);
        printSuccess(data.delivery);
      }
    } catch (err: unknown) {
      printError(err instanceof Error ? err.message : 'Request failed');
      process.exit(1);
    }
  }
}
