import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface AppInfo {
  name: string;
  version: string;
  startedAt: number;
}

export const APP_INFO = 'APP_INFO';

export function appInfoFactory(): AppInfo {
  const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8')) as {
    name: string;
    version: string;
  };
  return { name: pkg.name, version: pkg.version, startedAt: Date.now() };
}
