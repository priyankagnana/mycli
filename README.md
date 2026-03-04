# mycli

A CLI tool with an OOP structure (SESD Workshop 2). Run commands for greetings, file info, time, math, directory listing, GitHub user lookup, weather, quotes, and jokes.

## Requirements

- **Node.js** >= 18

## Setup

1. **Clone or open the project** and go to the project directory:

   ```bash
   cd CLIX
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Build the project:**

   ```bash
   npm run build
   ```

4. **Run the CLI:**

   - From project root (after build):
     ```bash
     node dist/index.js <command> [options]
     ```
   - Or use the `mycli` binary (if linked):
     ```bash
     npm link
     mycli <command> [options]
     ```

**Development (no build step):**

```bash
npm run dev -- <command> [options]
```

## Available commands

| Command | Description |
|--------|-------------|
| `greet [name]` | Print a greeting (prompts for name if not provided) |
| `fileinfo <path>` | Show file stats and size for the given path |
| `time` | Show current date and time |
| `reverse <text...>` | Reverse the given text string |
| `calc <expression>` | Evaluate a simple math expression (e.g. `2+3`, `10*5`) |
| `listdir [path]` | List directory contents for the given path |
| `github <username>` | Fetch GitHub user info for the given username |
| `weather <city...>` | Get current weather for a city (Open-Meteo) |
| `quote` | Fetch a random quote from Quotable API |
| `joke` | Fetch a random joke from the Joke API |

### Global options

- `--no-color` — disable colored output  
- `-v, --verbose` — verbose output  
- `-V, --version` — show version

### Command options

- **greet**  
  - `--formal` — use formal greeting (e.g. "Good day, ...")

- **fileinfo**  
  - `-j, --json` — output as JSON

- **time**  
  - `-i, --iso` — output in ISO format only

- **listdir**  
  - `-a, --all` — include hidden entries (names starting with `.`)

- **github**  
  - `-j, --json` — output as JSON

- **weather**  
  - `-u, --units <unit>` — `celsius` or `fahrenheit` (default: `celsius`)

## Example usage

```bash
# Greet (will prompt for name if omitted)
node dist/index.js greet
node dist/index.js greet Alice
node dist/index.js greet Alice --formal

# File info
node dist/index.js fileinfo ./package.json
node dist/index.js fileinfo ./src --json

# Current time
node dist/index.js time
node dist/index.js time --iso

# Reverse text
node dist/index.js reverse "Hello world"

# Math
node dist/index.js calc "2+3*4"
node dist/index.js calc "100/5"

# List directory
node dist/index.js listdir
node dist/index.js listdir ./src --all

# GitHub user
node dist/index.js github octocat
node dist/index.js github octocat --json

# Weather (city name can be multiple words)
node dist/index.js weather London
node dist/index.js weather New York --units fahrenheit

# Random quote and joke
node dist/index.js quote
node dist/index.js joke
```

With global options:

```bash
node dist/index.js --no-color greet Bob
node dist/index.js -v weather Tokyo
```

Help:

```bash
node dist/index.js --help
node dist/index.js weather --help
```

## Scripts

- `npm run build` — compile TypeScript to `dist/`
- `npm run start` — run compiled `dist/index.js`
- `npm run dev` — run with `ts-node` (no build)

## License

ISC
