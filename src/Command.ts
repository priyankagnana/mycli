export type CommandOptions = Record<string, unknown>;

export abstract class BaseCommand {
  abstract readonly name: string;
  abstract readonly description: string;
  readonly usage?: string;

  abstract run(args: string[], options?: CommandOptions): Promise<void>;
}
