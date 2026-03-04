import chalk from 'chalk';
import { getCliOptions } from './cliOptions';

function useColor(): boolean {
  const opts = getCliOptions();
  if (opts.color === false) return false;
  if (process.env.NO_COLOR) return false;
  return true;
}

function wrap(fn: (s: string) => string): (s: string) => string {
  return (s: string) => (useColor() ? fn(s) : s);
}

export const log = {
  out: (msg: string) => console.log(msg),
  success: wrap(chalk.green),
  error: wrap(chalk.red),
  info: wrap(chalk.cyan),
  dim: wrap(chalk.gray),
  warn: wrap(chalk.yellow),
};

export function printSuccess(msg: string): void {
  console.log(log.success(msg));
}

export function printError(msg: string): void {
  console.error(log.error(msg));
}

export function printInfo(msg: string): void {
  console.log(log.info(msg));
}

export function printDim(msg: string): void {
  console.log(log.dim(msg));
}
