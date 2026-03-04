import axios from 'axios';
import { z } from 'zod';
import { BaseCommand, CommandOptions } from '../Command';
import { printSuccess, printError } from '../utils/logger';
import { validateOrThrow } from '../utils/validator';

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

const argsSchema = z.object({ city: z.string().min(1) });
const optionsSchema = z.object({
  units: z.enum(['celsius', 'fahrenheit']).optional(),
});

export class WeatherCommand extends BaseCommand {
  readonly name = 'weather';
  readonly description = 'Get current weather for a city (uses Open-Meteo)';
  readonly usage = 'mycli weather <city...> [--units celsius|fahrenheit]';

  async run(args: string[], options?: CommandOptions): Promise<void> {
    const city = args.join(' ').trim();
    validateOrThrow(argsSchema, { city: city || ' ' });
    const unitsRaw = (options?.units as string) ?? 'celsius';
    const opts = options ? validateOrThrow(optionsSchema, { units: unitsRaw }) : { units: 'celsius' as const };
    try {
      const geoRes = await axios.get(GEO_URL, {
        params: { name: city, count: 1 },
      });
      const results = geoRes.data?.results;
      if (!results?.length) {
        printError(`City not found: ${city}`);
        process.exit(1);
      }
      const { latitude, longitude, name } = results[0];
      const weatherRes = await axios.get(WEATHER_URL, {
        params: {
          latitude,
          longitude,
          current_weather: true,
          temperature_unit: opts.units === 'fahrenheit' ? 'fahrenheit' : 'celsius',
        },
      });
      const c = weatherRes.data?.current_weather;
      if (!c) {
        printError('Weather data unavailable');
        process.exit(1);
      }
      const unit = opts.units === 'fahrenheit' ? '°F' : '°C';
      printSuccess(`${name}: ${c.temperature}${unit}, wind ${c.windspeed} km/h`);
    } catch (err: unknown) {
      if (err instanceof z.ZodError) {
        printError('Invalid --units. Use celsius or fahrenheit.');
      } else {
        printError(err instanceof Error ? err.message : 'Request failed');
      }
      process.exit(1);
    }
  }
}
