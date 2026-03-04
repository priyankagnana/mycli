export interface CliOptions {
  color?: boolean;
  verbose?: boolean;
}

let options: CliOptions = { color: true, verbose: false };

export function setCliOptions(opts: CliOptions): void {
  options = { ...options, ...opts };
}

export function getCliOptions(): CliOptions {
  return { ...options };
}
