import { BaseCommand, CommandOptions } from './Command';

export class CommandRegistry {
  private commands = new Map<string, BaseCommand>();

  register(command: BaseCommand): void {
    this.commands.set(command.name, command);
  }

  get(name: string): BaseCommand | undefined {
    return this.commands.get(name);
  }

  has(name: string): boolean {
    return this.commands.has(name);
  }

  async run(commandName: string, args: string[], options?: CommandOptions): Promise<void> {
    const command = this.commands.get(commandName);
    if (!command) {
      throw new Error(`Unknown command: ${commandName}. Use --help to see available commands.`);
    }
    await command.run(args, options);
  }

  getAll(): BaseCommand[] {
    return Array.from(this.commands.values());
  }
}
