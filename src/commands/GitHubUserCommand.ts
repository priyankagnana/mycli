import axios from 'axios';
import { z } from 'zod';
import { BaseCommand, CommandOptions } from '../Command';
import { printSuccess, printError, printInfo, printDim } from '../utils/logger';
import { validateOrThrow } from '../utils/validator';

const argsSchema = z.object({ username: z.string().min(1) });
const optionsSchema = z.object({ json: z.boolean().optional() });

export class GitHubUserCommand extends BaseCommand {
  readonly name = 'github';
  readonly description = 'Fetch GitHub user info for the given username';
  readonly usage = 'mycli github <username> [--json]';

  async run(args: string[], options?: CommandOptions): Promise<void> {
    const parsed = validateOrThrow(argsSchema, { username: args[0] });
    const opts = options ? validateOrThrow(optionsSchema, options) : {};
    const username = parsed.username;
    try {
      const { data } = await axios.get(`https://api.github.com/users/${username}`, {
        headers: { Accept: 'application/json' },
      });
      if (opts.json) {
        console.log(JSON.stringify(data, null, 2));
        return;
      }
      printInfo(`Login: ${data.login}`);
      printDim(`Name: ${data.name ?? '—'}`);
      printDim(`Bio: ${data.bio ?? '—'}`);
      printSuccess(`Public repos: ${data.public_repos}`);
      printDim(`Followers: ${data.followers}  Following: ${data.following}`);
    } catch (err: unknown) {
      const msg = axios.isAxiosError(err) && err.response?.status === 404
        ? `User not found: ${username}`
        : (err instanceof Error ? err.message : 'Request failed');
      printError(msg);
      process.exit(1);
    }
  }
}
